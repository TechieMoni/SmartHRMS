import { Injectable, inject } from '@angular/core';
import { ActivityService } from './activity.service';
import { AuditService } from './audit.service';
import { AuthService } from './auth.service';
import { CompanyStore } from './company-store';
import { NotificationService } from './notification.service';
import { TenantService } from './tenant.service';

export interface Goal { id: string; userId: string; title: string; desc: string; weight: number; due: string; progress: number; cycle: string; }
export type RStatus = 'Draft' | 'Self submitted' | 'Reviewed' | 'Final';
export interface Review { userId: string; cycle: string; selfRating?: number; selfComment?: string; rating?: number; comment?: string; by?: string; status: RStatus; at: number; }
export interface Cycle { id: string; label: string; start: string; end: string; current: boolean; }
const iso = (d: Date) => d.toLocaleDateString('en-CA');

/**
 * One review cycle is half a year. Flow: set weighted goals -> update progress -> self review ->
 * manager review -> manager finalises -> the employee sees the final rating.
 */
@Injectable({ providedIn: 'root' })
export class PerformanceService {
  private store = inject(CompanyStore); private auth = inject(AuthService); private tenant = inject(TenantService); private notes = inject(NotificationService); private audit = inject(AuditService); private activity = inject(ActivityService);
  private get me() { return this.auth.currentUser!.id; }
  cycle(offset = 0): Cycle {
    const t = new Date(), half = (t.getMonth() < 6 ? 0 : 1) + offset, y = t.getFullYear() + Math.floor(half / 2), h = ((half % 2) + 2) % 2;
    return { id: `${y}-H${h + 1}`, label: h ? `Jul to Dec ${y}` : `Jan to Jun ${y}`, start: `${y}-${h ? '07' : '01'}-01`, end: h ? `${y}-12-31` : `${y}-06-30`, current: offset === 0 };
  }
  private goalsAll(): Goal[] { return this.store.read<Partial<Goal>[]>('goals', []).map(g => ({ desc: '', weight: 0, cycle: this.cycle().id, ...g }) as Goal); }
  private reviewsAll(): Review[] { return this.store.read<Partial<Review>[]>('reviews', []).map(r => ({ cycle: this.cycle().id, status: 'Final', at: 0, ...r }) as Review); }
  private team() { return this.tenant.scope().map(u => u.id); }
  canView(uid: string) { return uid === this.me || this.team().includes(uid) || this.auth.can('employees.all'); }
  goals(uid: string, cycle: string) { if (!this.canView(uid)) throw new Error('You cannot see these goals.'); return this.goalsAll().filter(g => g.userId === uid && g.cycle === cycle); }
  review(uid: string, cycle: string): Review {
    if (!this.canView(uid)) throw new Error('You cannot see this review.');
    const r = this.reviewsAll().find(x => x.userId === uid && x.cycle === cycle) ?? { userId: uid, cycle, status: 'Draft' as RStatus, at: 0 };
    return uid === this.me && r.status !== 'Final' ? { ...r, rating: undefined, comment: undefined, by: undefined } : r;   // staff see the manager's result only once it is final
  }
  progress(goals: Goal[]) { if (!goals.length) return 0; const w = goals.reduce((n, g) => n + g.weight, 0); return Math.round(w > 0 ? goals.reduce((n, g) => n + g.progress * g.weight, 0) / w : goals.reduce((n, g) => n + g.progress, 0) / goals.length); }
  private saveGoals(l: Goal[]) { this.store.write('goals', l); }
  private setReview(r: Review) { this.store.write('reviews', [...this.reviewsAll().filter(x => !(x.userId === r.userId && x.cycle === r.cycle)), { ...r, at: Date.now() }]); }
  private locked(uid: string, cycle: string) { const s = this.reviewsAll().find(x => x.userId === uid && x.cycle === cycle)?.status; return s === 'Final'; }

  addGoal(title: string, desc: string, weight: number, due: string) {
    if (this.auth.isSuper) throw new Error('Super Admin does not set goals.');
    const c = this.cycle(), mine = this.goalsAll().filter(g => g.userId === this.me && g.cycle === c.id);
    if (this.locked(this.me, c.id)) throw new Error('Your review is final, so goals are locked.');
    if (title.trim().length < 3) throw new Error('Give the goal a title (3+ characters).');
    if (!Number.isInteger(+weight) || +weight < 1 || +weight > 100) throw new Error('Weight must be a whole number from 1 to 100.');
    const used = mine.reduce((n, g) => n + g.weight, 0); if (used + +weight > 100) throw new Error(`Weights add up to more than 100. You have ${100 - used}% left.`);
    if (!due || due < iso(new Date())) throw new Error('Choose a due date that is today or later.'); if (due > c.end) throw new Error(`The due date must be within this cycle (by ${c.end}).`);
    this.saveGoals([...this.goalsAll(), { id: this.store.id(), userId: this.me, title: title.trim(), desc: desc.trim(), weight: +weight, due, progress: 0, cycle: c.id }]);
  }
  setProgress(id: string, v: number) {
    const g = this.goalsAll().find(x => x.id === id && x.userId === this.me); if (!g) throw new Error('You can only update your own goals.');
    if (this.locked(this.me, g.cycle)) throw new Error('Your review is final, so goals are locked.'); if (!(v >= 0 && v <= 100)) throw new Error('Progress is 0 to 100.');
    this.saveGoals(this.goalsAll().map(x => x.id === id ? { ...x, progress: Math.round(v) } : x));
  }
  removeGoal(id: string) {
    const g = this.goalsAll().find(x => x.id === id && x.userId === this.me); if (!g) throw new Error('You can only remove your own goals.');
    if (this.reviewsAll().some(r => r.userId === this.me && r.cycle === g.cycle && r.status !== 'Draft')) throw new Error('Goals are locked once you submit your self review.');
    this.saveGoals(this.goalsAll().filter(x => x.id !== id));
  }
  selfReview(rating: number, comment: string) {
    const c = this.cycle().id, cur = this.reviewsAll().find(r => r.userId === this.me && r.cycle === c);
    if (cur && cur.status !== 'Draft') throw new Error('You have already submitted your self review.');
    if (!this.goalsAll().some(g => g.userId === this.me && g.cycle === c)) throw new Error('Set at least one goal before your self review.');
    if (!(rating >= 1 && rating <= 5)) throw new Error('Choose a rating from 1 to 5.'); if (comment.trim().length < 10) throw new Error('Write at least 10 characters about how the cycle went.');
    this.setReview({ ...(cur ?? { userId: this.me, cycle: c, at: 0 }), selfRating: rating, selfComment: comment.trim(), status: 'Self submitted' });
    const boss = this.tenant.user(this.me)?.managerId; (boss ? [boss] : this.tenant.users(this.auth.companyId).filter(u => u.active && ['admin', 'hr'].includes(u.roleId) && u.id !== this.me).map(u => u.id)).forEach(id => this.notes.push(id, `${this.auth.currentUser?.name} submitted a self review.`, '/performance'));
    this.activity.log(this.me, 'time', 'Self review submitted', this.cycle().label);
  }
  managerReview(uid: string, rating: number, comment: string) {
    if (uid === this.me || !this.team().includes(uid)) throw new Error('You can only review your own team, and never yourself.');
    const c = this.cycle().id, cur = this.reviewsAll().find(r => r.userId === uid && r.cycle === c);
    if (cur?.status === 'Final') throw new Error('This review is final.'); if (!(rating >= 1 && rating <= 5)) throw new Error('Choose a rating from 1 to 5.'); if (comment.trim().length < 10) throw new Error('Write at least 10 characters of feedback.');
    this.setReview({ ...(cur ?? { userId: uid, cycle: c, at: 0 }), rating, comment: comment.trim(), by: this.auth.currentUser!.name, status: 'Reviewed', selfRating: cur?.selfRating, selfComment: cur?.selfComment });
  }
  finalise(uid: string) {
    if (!this.team().includes(uid)) throw new Error('You can only finalise your own team’s reviews.');
    const c = this.cycle().id, cur = this.reviewsAll().find(r => r.userId === uid && r.cycle === c); if (cur?.status !== 'Reviewed') throw new Error('Save your review before finalising.');
    this.setReview({ ...cur, status: 'Final' }); this.notes.push(uid, 'Your performance review is final. Open Performance to read it.', '/performance');
    this.activity.log(uid, 'time', 'Performance review finalised', this.cycle().label); this.audit.log('Review finalised', this.tenant.user(uid)?.name ?? uid);
  }
  nudge(uid: string) { if (!this.team().includes(uid)) throw new Error('You can only remind your own team.'); this.notes.push(uid, 'Reminder: please update your goals and submit your self review.', '/performance'); }
  /** One summary row per person in my team (or everyone for HR and admins). */
  rows(cycle: string) {
    return this.tenant.scope().map(u => { const g = this.goalsAll().filter(x => x.userId === u.id && x.cycle === cycle), r = this.reviewsAll().find(x => x.userId === u.id && x.cycle === cycle);
      return { user: u, goals: g.length, weight: g.reduce((n, x) => n + x.weight, 0), progress: this.progress(g), status: (r?.status ?? 'Draft') as RStatus, selfRating: r?.selfRating, rating: r?.rating }; });
  }
}
