import { Component, HostListener, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivityService } from '../core/activity.service';
import { AuditService } from '../core/audit.service';
import { AuthService } from '../core/auth.service';
import { CompanyStore } from '../core/company-store';
import { NotificationService } from '../core/notification.service';
import { TenantService } from '../core/tenant.service';
import { ToastService } from '../core/toast.service';
import { dueText } from '../core/due';

interface Q { id: string; text: string; type: 'rating' | 'text'; }
interface Survey { id: string; title: string; desc: string; anon: boolean; status: 'Draft' | 'Open' | 'Closed'; due: string; qs: Q[]; by: string[]; answers: { uid?: string; a: Record<string, string | number> }[]; created: number; }
interface Dist { q: Q; avg: string; rated: number; bars: { n: number; count: number; pct: number }[]; texts: { who: string; text: string }[]; }
const MIN_ANON = 3;

@Component({ standalone: true, imports: [CommonModule, FormsModule], templateUrl: './surveys.component.html' })
export class SurveysComponent {
  private store = inject(CompanyStore); auth = inject(AuthService); private tenant = inject(TenantService); private toast = inject(ToastService); private notes = inject(NotificationService); private audit = inject(AuditService); private feed = inject(ActivityService);
  manage = this.auth.can('employees.manage'); me = this.auth.currentUser!.id; today = new Date().toLocaleDateString('en-CA');
  /** Super Admin is not on the company's staff list, so has no surveys to answer. */
  tabs = this.auth.isSuper ? ['Manage'] : this.manage ? ['To do', 'Completed', 'Manage'] : ['To do', 'Completed']; tab = this.tabs[0];
  q = ''; editing: Survey | null = null; deleting: Survey | null = null;
  @HostListener('window:storage', ['$event']) onStorage(e: StorageEvent) { if (e.key === `smart_hrms_${this.auth.companyId}_surveys`) this.list = this.load(); }
  @HostListener('document:keydown.escape') onEscape() { this.deleting = null; }
  list: Survey[] = this.load(); modal = ''; error = ''; fe: Record<string, string> = {};
  f = this.blank(); taking: Survey | null = null; ans: Record<string, string | number> = {}; viewId = ''; minAnon = MIN_ANON;
  private blank() { return { title: '', desc: '', anon: true, due: '', qs: [{ id: 'q1', text: '', type: 'rating' as 'rating' | 'text' }] }; }
  private load(): Survey[] { return this.store.read<Partial<Survey & { open: boolean }>[]>('surveys', []).map(r => ({ desc: '', due: '', created: 0, ...r, status: r.status ?? (r.open === false ? 'Closed' : 'Open') }) as Survey); }
  private save() { this.store.write('surveys', this.list); }
  /** Changes one survey on the latest saved copy, so answers sent by others in the meantime are kept. */
  private change(id: string, fn: (s: Survey) => void) {
    this.list = this.load(); const s = this.list.find(x => x.id === id);
    if (!s) { this.toast.err('This survey was deleted.'); return undefined; }
    fn(s); this.save(); return s;
  }
  byId = (_: number, x: { id: string }) => x.id;
  private shown(l: Survey[]) { const q = this.q.trim().toLowerCase(); return q ? l.filter(s => `${s.title} ${s.desc}`.toLowerCase().includes(q)) : l; }
  get todoShown() { return this.shown(this.todo); }
  get completedShown() { return this.shown(this.completed); }
  get listShown() { return this.shown(this.list); }
  count(t: string) { return t === 'To do' ? this.todo.length : t === 'Completed' ? this.completed.length : this.list.length; }
  dueText(s: Survey) { return dueText(s.due, this.today); }
  dueSoon(s: Survey) { return !!s.due && Date.parse(s.due) - Date.parse(this.today) <= 3 * 864e5; }
  get dueThisWeek() { return this.todo.filter(s => s.due && Date.parse(s.due) - Date.parse(this.today) <= 7 * 864e5).length; }
  get answered() { return this.list.filter(s => this.state(s) !== 'Draft' && this.done(s)).length; }
  get timeNeeded() { return this.todo.reduce((n, s) => n + this.minutes(s), 0); }
  /** People a reminder would go to: everyone still to answer, except the sender. */
  pending(s: Survey) { return this.tenant.users(this.auth.companyId).filter(u => u.active && !s.by.includes(u.id) && u.id !== this.me); }
  stateTone(s: string) { return s === 'Open' ? 'bg-mint/20 text-[#0b6b50] [html.dark_&]:text-[#6fe3c0]' : s === 'Draft' ? 'bg-sun/25 text-[#7a5200] [html.dark_&]:text-[#ffd97a]' : 'bg-ink/5 text-ink/70'; }
  get replied() { return this.taking ? this.taking.qs.filter(q => String(this.ans[q.id] ?? '').trim()).length : 0; }
  get headcount() { return this.tenant.users(this.auth.companyId).filter(u => u.active).length; }
  state(s: Survey) { return s.status === 'Open' && s.due && s.due < this.today ? 'Closed' : s.status; }
  done(s: Survey) { return s.by.includes(this.me); }
  get todo() { return this.auth.isSuper ? [] : this.list.filter(s => this.state(s) === 'Open' && !this.done(s)).sort((a, b) => (a.due || '9').localeCompare(b.due || '9')); }
  get completed() { return this.list.filter(s => this.state(s) !== 'Draft' && (this.done(s) || this.state(s) === 'Closed')).sort((a, b) => +this.done(b) - +this.done(a)); }
  minutes(s: Survey) { return Math.max(1, Math.ceil(s.qs.filter(q => q.type === 'rating').length * 0.2 + s.qs.filter(q => q.type === 'text').length)); }
  rate(s: Survey) { return this.headcount ? Math.min(100, Math.round(s.answers.length / this.headcount * 100)) : 0; }
  newSurvey() { this.editing = null; this.f = this.blank(); this.fe = {}; this.error = ''; this.modal = 'create'; }
  edit(s: Survey) { this.editing = s; this.f = { title: s.title, desc: s.desc, anon: s.anon, due: s.due, qs: s.qs.map(q => ({ ...q })) }; this.fe = {}; this.error = ''; this.modal = 'create'; }
  addQ() { this.f.qs = [...this.f.qs, { id: 'q' + Date.now(), text: '', type: 'rating' }]; }
  delQ(i: number) { this.f.qs = this.f.qs.filter((_, n) => n !== i); }
  create(publish: boolean) {
    this.fe = {}; this.error = ''; const f = this.f;
    if (f.title.trim().length < 3) this.fe['title'] = 'Give the survey a title (3+ characters).';
    if (f.due && f.due < this.today) this.fe['due'] = 'The deadline cannot be in the past.';
    if (f.qs.some(q => q.text.trim().length < 3)) this.fe['qs'] = 'Every question needs at least 3 characters.';
    if (Object.keys(this.fe).length) { this.error = 'Please fix the highlighted fields.'; return; }
    const data = { title: f.title.trim(), desc: f.desc.trim(), anon: f.anon, due: f.due, qs: f.qs.map(q => ({ ...q, text: q.text.trim() })) };
    if (this.editing) {
      if (this.load().find(x => x.id === this.editing!.id)?.status !== 'Draft') { this.error = 'Only a draft can be edited. This survey was published or deleted.'; return; }
      const e = this.change(this.editing.id, x => Object.assign(x, data))!; this.modal = ''; this.editing = null; this.f = this.blank(); this.audit.log('Survey updated', e.title);
      if (publish) this.publish(e); else this.toast.ok('Draft saved.');
      return;
    }
    const s: Survey = { id: this.store.id(), ...data, status: 'Draft', by: [], answers: [], created: Date.now() };
    this.list = [s, ...this.load()]; this.save(); this.modal = ''; this.q = ''; this.f = this.blank(); this.tab = 'Manage'; this.audit.log('Survey created', s.title);
    if (publish) this.publish(s); else this.toast.ok('Saved as a draft. Publish it when you are ready.');
  }
  publish(s: Survey) {
    if (s.due && s.due < this.today) { this.toast.err('The deadline has passed. Edit the draft and choose a new one.'); return; }
    if (!this.change(s.id, x => x.status = 'Open')) return; this.audit.log('Survey published', s.title);
    this.tenant.users(this.auth.companyId).filter(u => u.active && u.id !== this.me).forEach(u => this.notes.push(u.id, `New survey: ${s.title}${s.due ? ` (by ${s.due})` : ''}.`, '/surveys'));
    this.toast.ok('Survey published. Everyone has been notified.');
  }
  close(s: Survey) { if (this.change(s.id, x => x.status = 'Closed')) this.toast.ok('Survey closed. No more responses.'); }
  /** A deadline that has passed is removed, otherwise the survey would close again at once. */
  reopen(s: Survey) { if (this.change(s.id, x => { x.status = 'Open'; if (x.due && x.due < this.today) x.due = ''; })) this.toast.ok('Survey is open again.'); }
  remind(s: Survey) {
    const who = this.pending(s); if (!who.length) return;
    who.forEach(u => this.notes.push(u.id, `Reminder: please complete the survey "${s.title}".`, '/surveys')); this.toast.ok(`Reminder sent to ${who.length} ${who.length === 1 ? 'person' : 'people'}.`);
  }
  remove(s: Survey) { this.deleting = null; this.list = this.load().filter(x => x.id !== s.id); this.save(); this.toast.ok('Draft deleted.'); }
  take(s: Survey) { this.taking = s; this.ans = {}; this.error = ''; this.modal = 'take'; }
  submit() {
    this.list = this.load(); const s = this.list.find(x => x.id === this.taking!.id);
    if (!s) { this.error = 'This survey was deleted.'; return; }
    if (this.state(s) !== 'Open') { this.error = 'This survey is closed.'; return; }
    if (this.done(s)) { this.error = 'You have already responded.'; return; }
    if (s.qs.some(q => q.type === 'rating' && !this.ans[q.id])) { this.error = 'Please answer every question marked with *.'; return; }
    s.by = [...s.by, this.me]; s.answers = [...s.answers, { uid: s.anon ? undefined : this.me, a: { ...this.ans } }];
    if (s.anon) this.shuffle(s.answers); // the order must not match the list of people who answered
    this.save(); this.feed.log(this.me, 'profile', 'Survey answered', s.title); this.modal = ''; this.tab = 'Completed'; this.toast.ok('Thank you. Your response was recorded.');
  }
  private shuffle<T>(l: T[]) { for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } }
  results(s: Survey): Dist[] {
    return s.qs.map(q => {
      const rated = s.answers.map(a => +a.a[q.id]).filter(n => n > 0), counts = [1, 2, 3, 4, 5].map(n => rated.filter(r => r === n).length);
      return { q, rated: rated.length, avg: rated.length ? (rated.reduce((a, b) => a + b, 0) / rated.length).toFixed(1) : '-', bars: counts.map((count, i) => ({ n: i + 1, count, pct: rated.length ? Math.round(count / rated.length * 100) : 0 })),
        texts: s.answers.filter(a => String(a.a[q.id] ?? '').trim()).map(a => ({ who: a.uid ? this.tenant.user(a.uid)?.name ?? '' : 'Anonymous', text: String(a.a[q.id]) })) };
    });
  }
  hidden(s: Survey) { return s.anon && s.answers.length < MIN_ANON; }
}
