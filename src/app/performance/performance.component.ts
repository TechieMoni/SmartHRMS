import { Component, inject } from '@angular/core';
import { AuthService } from '../core/auth.service';
import { Goal, PerformanceService, RStatus, Review } from '../core/performance.service';
import { TenantService } from '../core/tenant.service';
import { ToastService } from '../core/toast.service';

@Component({ selector: 'app-performance', templateUrl: './performance.component.html' })
export class PerformanceComponent {
  private svc = inject(PerformanceService); private tenant = inject(TenantService); private auth = inject(AuthService); private toast = inject(ToastService);
  me = this.auth.currentUser!.id; steps = ['Set goals', 'Update progress', 'Self review', 'Manager review', 'Final result'];
  offset = 0; cycle = this.svc.cycle(0); today = new Date().toLocaleDateString('en-CA');
  tab = 'My performance'; isTeam = this.tenant.scope().length > 0; tabs = this.isTeam ? ['My performance', 'Team'] : ['My performance'];
  goals: Goal[] = []; mine!: Review; rows: ReturnType<PerformanceService['rows']> = []; filter = 'All'; q = '';
  open = false; error = ''; fe: Record<string, string> = {}; gf = { title: '', desc: '', weight: 25 as number | null, due: '' };
  sr = { rating: 0, comment: '' }; srError = '';
  pid = ''; pGoals: Goal[] = []; pRev!: Review; mr = { rating: 0, comment: '' }; mError = '';
  constructor() { this.load(); }
  get current() { return this.cycle.current; }
  get used() { return this.goals.reduce((n, g) => n + g.weight, 0); }
  get pct() { return this.svc.progress(this.goals); }
  get locked() { return this.mine.status === 'Final'; }
  get step() { return this.mine.status === 'Final' ? 4 : this.mine.status === 'Reviewed' || this.mine.status === 'Self submitted' ? (this.mine.status === 'Reviewed' ? 3 : 3) : this.goals.length ? (this.pct > 0 ? 2 : 1) : 0; }
  get list() { const q = this.q.toLowerCase(); return this.rows.filter(r => (this.filter === 'All' || r.status === this.filter) && r.user.name.toLowerCase().includes(q)); }
  n(s: string) { return this.rows.filter(r => r.status === s).length; }
  load() {
    this.cycle = this.svc.cycle(this.offset); this.goals = this.svc.goals(this.me, this.cycle.id); this.mine = this.svc.review(this.me, this.cycle.id);
    this.rows = this.isTeam ? this.svc.rows(this.cycle.id) : []; this.sr = { rating: this.mine.selfRating ?? 0, comment: this.mine.selfComment ?? '' };
    if (this.pid) this.openPerson(this.pid);
  }
  move(n: number) { this.offset = n === 0 ? 0 : this.offset + n; this.pid = ''; this.load(); }
  gstate(g: Goal) {
    if (g.progress >= 100) return 'Done'; if (g.due < this.today) return 'Overdue';
    const s = Date.parse(this.cycle.start), e = Date.parse(this.cycle.end), el = Math.min(1, Math.max(0, (Date.now() - s) / (e - s))) * 100;
    return g.progress < el - 25 ? 'At risk' : 'On track';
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
