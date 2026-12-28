import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivityService } from '../core/activity.service';
import { AuditService } from '../core/audit.service';
import { AuthService } from '../core/auth.service';
import { CompanyStore } from '../core/company-store';
import { NotificationService } from '../core/notification.service';
import { TenantService } from '../core/tenant.service';
import { ToastService } from '../core/toast.service';

interface Q { id: string; text: string; type: 'rating' | 'text'; }
interface Survey { id: string; title: string; desc: string; anon: boolean; status: 'Draft' | 'Open' | 'Closed'; due: string; qs: Q[]; by: string[]; answers: { uid?: string; a: Record<string, string | number> }[]; created: number; }
interface Dist { q: Q; avg: string; bars: { n: number; count: number; pct: number }[]; texts: { who: string; text: string }[]; }
const MIN_ANON = 3;

@Component({ standalone: true, imports: [CommonModule, FormsModule], templateUrl: './surveys.component.html' })
export class SurveysComponent {
  private store = inject(CompanyStore); private auth = inject(AuthService); private tenant = inject(TenantService); private toast = inject(ToastService); private notes = inject(NotificationService); private audit = inject(AuditService); private feed = inject(ActivityService);
  manage = this.auth.can('employees.manage'); me = this.auth.currentUser!.id; today = new Date().toLocaleDateString('en-CA');
  tabs = this.manage ? ['To do', 'Completed', 'Manage'] : ['To do', 'Completed']; tab = 'To do';
  list: Survey[] = this.load(); modal = ''; error = ''; fe: Record<string, string> = {};
  f = this.blank(); taking: Survey | null = null; ans: Record<string, string | number> = {}; viewId = ''; minAnon = MIN_ANON;
  private blank() { return { title: '', desc: '', anon: true, due: '', qs: [{ id: 'q1', text: '', type: 'rating' as 'rating' | 'text' }] }; }
  private load(): Survey[] { return this.store.read<Partial<Survey & { open: boolean }>[]>('surveys', []).map(r => ({ desc: '', due: '', created: 0, ...r, status: r.status ?? (r.open === false ? 'Closed' : 'Open') }) as Survey); }
  private save() { this.store.write('surveys', this.list); }
  get headcount() { return this.tenant.users(this.auth.companyId).filter(u => u.active).length; }
  state(s: Survey) { return s.status === 'Open' && s.due && s.due < this.today ? 'Closed' : s.status; }
  done(s: Survey) { return s.by.includes(this.me); }
  get todo() { return this.list.filter(s => this.state(s) === 'Open' && !this.done(s)); }
  get completed() { return this.list.filter(s => this.state(s) !== 'Draft' && (this.done(s) || this.state(s) === 'Closed')); }
  minutes(s: Survey) { return Math.max(1, Math.ceil(s.qs.filter(q => q.type === 'rating').length * 0.2 + s.qs.filter(q => q.type === 'text').length)); }
  rate(s: Survey) { return this.headcount ? Math.round(s.answers.length / this.headcount * 100) : 0; }
  get viewing() { return this.list.find(s => s.id === this.viewId); }
  addQ() { this.f.qs = [...this.f.qs, { id: 'q' + Date.now(), text: '', type: 'rating' }]; }
  delQ(i: number) { this.f.qs = this.f.qs.filter((_, n) => n !== i); }
  create(publish: boolean) {
    this.fe = {}; this.error = ''; const f = this.f;
    if (f.title.trim().length < 3) this.fe['title'] = 'Give the survey a title (3+ characters).';
    if (f.due && f.due < this.today) this.fe['due'] = 'The deadline cannot be in the past.';
    if (f.qs.some(q => q.text.trim().length < 3)) this.fe['qs'] = 'Every question needs at least 3 characters.';
    if (Object.keys(this.fe).length) { this.error = 'Please fix the highlighted fields.'; return; }
    const s: Survey = { id: this.store.id(), title: f.title.trim(), desc: f.desc.trim(), anon: f.anon, status: 'Draft', due: f.due, qs: f.qs.map(q => ({ ...q, text: q.text.trim() })), by: [], answers: [], created: Date.now() };
    this.list = [s, ...this.list]; this.save(); this.modal = ''; this.f = this.blank(); this.tab = 'Manage'; this.audit.log('Survey created', s.title);
    if (publish) this.publish(s); else this.toast.ok('Saved as a draft. Publish it when you are ready.');
  }
  publish(s: Survey) {
    s.status = 'Open'; this.save(); this.audit.log('Survey published', s.title);
    this.tenant.users(this.auth.companyId).filter(u => u.active && u.id !== this.me).forEach(u => this.notes.push(u.id, `New survey: ${s.title}${s.due ? ` (by ${s.due})` : ''}.`, '/surveys'));
    this.toast.ok('Survey published. Everyone has been notified.');
  }
  close(s: Survey) { s.status = 'Closed'; this.save(); this.toast.ok('Survey closed. No more responses.'); }
  remind(s: Survey) {
    const who = this.tenant.users(this.auth.companyId).filter(u => u.active && !s.by.includes(u.id) && u.id !== this.me);
    who.forEach(u => this.notes.push(u.id, `Reminder: please complete the survey "${s.title}".`, '/surveys')); this.toast.ok(`Reminder sent to ${who.length} ${who.length === 1 ? 'person' : 'people'}.`);
  }
  remove(s: Survey) { if (!window.confirm(`Delete the draft "${s.title}"?`)) return; this.list = this.list.filter(x => x !== s); this.save(); }
  take(s: Survey) { this.taking = s; this.ans = {}; this.error = ''; this.modal = 'take'; }
  submit() {
    const s = this.taking!;
    if (this.state(s) !== 'Open') { this.error = 'This survey is closed.'; return; }
    if (this.done(s)) { this.error = 'You have already responded.'; return; }
    if (s.qs.some(q => q.type === 'rating' && !this.ans[q.id])) { this.error = 'Please answer every question marked with *.'; return; }
    s.by = [...s.by, this.me]; s.answers = [...s.answers, { uid: s.anon ? undefined : this.me, a: { ...this.ans } }]; this.save(); this.feed.log(this.me, 'profile', 'Survey answered', s.title); this.modal = ''; this.tab = 'Completed'; this.toast.ok('Thank you. Your response was recorded.');
  }
  results(s: Survey): Dist[] {
    return s.qs.map(q => {
      const rated = s.answers.map(a => +a.a[q.id]).filter(n => n > 0), counts = [1, 2, 3, 4, 5].map(n => rated.filter(r => r === n).length), max = Math.max(1, ...counts);
      return { q, avg: rated.length ? (rated.reduce((a, b) => a + b, 0) / rated.length).toFixed(1) : '-', bars: counts.map((count, i) => ({ n: i + 1, count, pct: Math.round(count / max * 100) })),
        texts: s.answers.filter(a => a.a[q.id]).map(a => ({ who: a.uid ? this.tenant.user(a.uid)?.name ?? '' : 'Anonymous', text: String(a.a[q.id]) })) };
    });
  }
  hidden(s: Survey) { return s.anon && s.answers.length < MIN_ANON; }
}
