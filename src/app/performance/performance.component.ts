import { Component, inject } from '@angular/core';
import { AuthService } from '../core/auth.service';
import { TenantService } from '../core/tenant.service';
import { TalentApi } from '../core/talent.service';

interface Goal { id: string; userId: string; title: string; due: string; progress: number; }
interface Review { userId: string; rating: number; comment: string; by: string; at: number; }

@Component({ selector: 'app-performance', templateUrl: './performance.component.html' })
export class PerformanceComponent {
  auth = inject(AuthService); tenant = inject(TenantService); private talent = inject(TalentApi);
  me = this.auth.currentUser!.id;
  get goals() { return this.talent.goals as Goal[]; }
  get reviews() { return this.talent.reviews as Review[]; }
  tab = 'My goals'; title = ''; due = ''; error = ''; saved = '';
  person = ''; rating = 3; comment = '';
  constructor() { void this.talent.loadGoals(); }
  get team() { return this.tenant.scope(); }
  get mine() { return this.goals.filter(g => g.userId === this.me); }
  of(id: string) { return this.goals.filter(g => g.userId === id); }
  avg(id: string) { const g = this.of(id); return g.length ? Math.round(g.reduce((n, x) => n + x.progress, 0) / g.length) : 0; }
  review(id: string) { return this.reviews.find(r => r.userId === id); }
  async add() {
    this.error = '';
    if (!this.title.trim() || !this.due) { this.error = 'Enter a goal and a due date.'; return; }
    try { await this.talent.addGoal(this.title.trim(), this.due); this.title = this.due = ''; }
    catch (e: any) { this.error = e.message; }
  }
  async setProgress(g: Goal, v: number) { if (g.userId === this.me) await this.talent.setProgress(g.id, +v); }
  async remove(g: Goal) { if (g.userId === this.me) await this.talent.deleteGoal(g.id); }
  pick(id: string) { this.person = id; const r = this.review(id); this.rating = r?.rating ?? 3; this.comment = r?.comment ?? ''; this.saved = this.error = ''; }
  async submit() {
    if (!this.team.some(u => u.id === this.person)) { this.error = 'You cannot review this person.'; return; }
    if (!this.comment.trim()) { this.error = 'Add a short comment.'; return; }
    try { await this.talent.review(this.person, this.rating, this.comment.trim()); this.error = ''; this.saved = 'Review saved.'; }
    catch (e: any) { this.error = e.message; }
  }
  tone(s: string) { return s === 'Done' || s === 'Final' ? 'bg-mint/30' : s === 'Overdue' ? 'bg-rose/20 text-rose' : s === 'At risk' ? 'bg-sun/40' : s === 'Reviewed' ? 'bg-brand-soft text-brand' : s === 'Self submitted' ? 'bg-sun/30' : 'bg-paper text-ink/60'; }
  label(s: RStatus) { return s === 'Draft' ? 'Not started' : s === 'Self submitted' ? 'Self review in' : s === 'Reviewed' ? 'Awaiting finalise' : 'Final'; }
  private run(fn: () => void, ok: string) { try { fn(); this.toast.ok(ok); } catch (e: any) { this.toast.err(e.message); } this.load(); }
  addGoal() {
    this.fe = {}; this.error = ''; const f = this.gf;
    if (f.title.trim().length < 3) this.fe['title'] = 'Give the goal a title (3+ characters).';
    if (!(f.weight && f.weight >= 1 && f.weight <= 100)) this.fe['weight'] = 'Enter a weight from 1 to 100.';
    if (!f.due) this.fe['due'] = 'Choose a due date.';
    if (Object.keys(this.fe).length) { this.error = 'Please fix the highlighted fields.'; return; }
    try { this.svc.addGoal(f.title, f.desc, f.weight!, f.due); this.open = false; this.gf = { title: '', desc: '', weight: Math.max(5, 100 - this.used - f.weight!), due: '' }; this.toast.ok('Goal added.'); this.load(); } catch (e: any) { this.error = e.message; }
  }
  setP(g: Goal, v: string) { this.run(() => this.svc.setProgress(g.id, +v), 'Progress saved.'); }
  remove(g: Goal) { this.run(() => this.svc.removeGoal(g.id), 'Goal removed.'); }
  submitSelf() { this.srError = ''; try { this.svc.selfReview(this.sr.rating, this.sr.comment); this.toast.ok('Self review submitted. Your manager has been told.'); this.load(); } catch (e: any) { this.srError = e.message; } }
  openPerson(uid: string) { this.pid = uid; this.pGoals = this.svc.goals(uid, this.cycle.id); this.pRev = this.svc.review(uid, this.cycle.id); this.mr = { rating: this.pRev.rating ?? 0, comment: this.pRev.comment ?? '' }; this.mError = ''; }
  saveReview() { this.mError = ''; try { this.svc.managerReview(this.pid, this.mr.rating, this.mr.comment); this.toast.ok('Review saved. Finalise it when you are ready.'); this.load(); } catch (e: any) { this.mError = e.message; } }
  finalise() { this.run(() => this.svc.finalise(this.pid), 'Review finalised. The employee can now read it.'); }
  nudge(uid: string) { this.run(() => this.svc.nudge(uid), 'Reminder sent.'); }
  who(id: string) { return this.tenant.user(id)?.name ?? ''; }
  pAvg() { return this.svc.progress(this.pGoals); }
}
