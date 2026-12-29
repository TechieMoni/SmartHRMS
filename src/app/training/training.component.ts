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

interface Course { id: string; title: string; desc: string; category: string; minutes: number; link: string; mandatory: boolean; due: string; dept: string; started: Record<string, string>; done: Record<string, string>; }
interface Person { id: string; name: string; done: string; state: string; }

const RED = 'bg-rose/15 text-[#b3174f] [html.dark_&]:text-[#FF93B2]', GREEN = 'bg-mint/20 text-[#0b6b50] [html.dark_&]:text-[#6fe3c0]', AMBER = 'bg-sun/25 text-[#7a5200] [html.dark_&]:text-[#ffd97a]', PURPLE = 'bg-brand-soft text-brand', GREY = 'bg-ink/5 text-ink/70', BLUE = 'bg-[#dbeafe] text-[#1d4ed8] [html.dark_&]:bg-[#1e3a6b] [html.dark_&]:text-[#a9c8ff]';
const CATEGORY_TONES: Record<string, string> = { Compliance: PURPLE, Safety: RED, Skills: BLUE, Onboarding: GREEN, Leadership: AMBER };

@Component({ standalone: true, imports: [CommonModule, FormsModule], templateUrl: './training.component.html' })
export class TrainingComponent {
  private store = inject(CompanyStore); auth = inject(AuthService); private tenant = inject(TenantService); private toast = inject(ToastService); private notes = inject(NotificationService); private audit = inject(AuditService); private feed = inject(ActivityService);
  manage = this.auth.can('employees.manage'); me = this.auth.currentUser!.id; today = new Date().toLocaleDateString('en-CA');
  /** Super Admin is not on the company's staff list, so has no courses of their own. */
  tabs = this.auth.isSuper ? ['Manage'] : this.manage ? ['To do', 'Completed', 'Manage'] : ['To do', 'Completed']; tab = this.tabs[0];
  q = ''; category = ''; deleting: Course | null = null; editing: Course | null = null;
  categories = ['Compliance', 'Safety', 'Skills', 'Onboarding', 'Leadership', 'Other'];
  courses: Course[] = this.load();
  private load() { return this.store.read<Partial<Course>[]>('courses', []).map(c => ({ desc: '', category: 'Other', minutes: 30, link: '', mandatory: false, due: '', dept: '', started: {}, done: {}, ...c }) as Course); }
  @HostListener('window:storage', ['$event']) onStorage(e: StorageEvent) { if (e.key === `smart_hrms_${this.auth.companyId}_courses`) this.courses = this.load(); }
  @HostListener('document:keydown.escape') onEscape() { if (this.deleting) this.deleting = null; else if (this.open) this.closeForm(); }
  depts = [...new Set(this.tenant.users(this.auth.companyId).map(u => u.dept).filter(Boolean))] as string[];
  open = false; error = ''; fe: Record<string, string> = {}; f = this.blank(); openId = '';
  private blank() { return { title: '', desc: '', category: 'Skills', minutes: 30 as number | null, link: '', due: '', dept: '', mandatory: true }; }
  private audience(c: Course) { return this.tenant.users(this.auth.companyId).filter(u => u.active && (!c.dept || u.dept === c.dept)); }
  private save() { this.store.write('courses', this.courses); }
  /** Changes one course on the latest saved copy, so progress saved by someone else in the meantime is kept. */
  private change(id: string, fn: (c: Course) => void) {
    this.courses = this.load(); const c = this.courses.find(x => x.id === id);
    if (!c) { this.toast.err('This course was deleted.'); return undefined; }
    fn(c); this.save(); return c;
  }
  private shown(l: Course[]) { const q = this.q.trim().toLowerCase(); return l.filter(c => (!this.category || c.category === this.category) && (!q || `${c.title} ${c.desc} ${c.category}`.toLowerCase().includes(q))); }
  get todoShown() { return this.shown(this.todo); }
  get completedShown() { return this.shown(this.completed).sort((a, b) => b.done[this.me].localeCompare(a.done[this.me])); }
  get coursesShown() { return this.shown(this.courses); }
  get filtered() { return !!this.q.trim() || !!this.category; }
  get inProgress() { return this.todo.filter(c => c.started[this.me]).length; }
  get timeLeft() { const m = this.todo.reduce((n, c) => n + (+c.minutes || 0), 0), h = Math.floor(m / 60); return h ? `${h} h${m % 60 ? ` ${m % 60} min` : ''}` : `${m} min`; }
  count(t: string) { return t === 'To do' ? this.todo.length : t === 'Completed' ? this.completed.length : this.courses.length; }
  categoryTone(c: string) { return CATEGORY_TONES[c] ?? GREY; }
  byId = (_: number, x: { id: string }) => x.id;
  /** "Due tomorrow", "3 days late" and so on. */
  dueText(c: Course) {
    return dueText(c.due, this.today);
  }
  dueSoon(c: Course) { return !!c.due && Date.parse(c.due) - Date.parse(this.today) <= 3 * 864e5; }
  get mine() { if (this.auth.isSuper) return []; const d = this.tenant.user(this.me)?.dept; return this.courses.filter(c => !c.dept || c.dept === d); }
  get todo() { return this.mine.filter(c => !c.done[this.me]).sort((a, b) => +this.overdue(b) - +this.overdue(a) || (a.due || '9').localeCompare(b.due || '9')); }
  get completed() { return this.mine.filter(c => c.done[this.me]); }
  get pct() { return this.mine.length ? Math.round(this.completed.length / this.mine.length * 100) : 0; }
  get overdueCount() { return this.todo.filter(c => this.overdue(c)).length; }
  get requiredLeft() { return this.todo.filter(c => c.mandatory).length; }
  overdue(c: Course) { return !!c.due && c.due < this.today && !c.done[this.me]; }
  status(c: Course) { return c.done[this.me] ? 'Completed' : this.overdue(c) ? 'Overdue' : c.started[this.me] ? 'In progress' : 'Not started'; }
  tone(s: string) { return s === 'Completed' ? GREEN : s === 'Overdue' ? RED : s === 'In progress' ? PURPLE : GREY; }
  people(c: Course): Person[] { return this.audience(c).map(u => ({ id: u.id, name: u.name, done: c.done[u.id] ?? '', state: c.done[u.id] ? 'Completed' : c.due && c.due < this.today ? 'Overdue' : c.started[u.id] ? 'In progress' : 'Not started' })); }
  finished(c: Course) { return this.people(c).filter(p => p.done).length; }
  /** People a reminder would go to: everyone still to finish, except the sender. */
  pending(c: Course) { return this.audience(c).filter(u => !c.done[u.id] && u.id !== this.me); }
  rate(c: Course) { const p = this.people(c); return p.length ? Math.round(p.filter(x => x.done).length / p.length * 100) : 0; }
  start(c: Course) {
    if (!c.started[this.me] && !this.change(c.id, x => x.started = { ...x.started, [this.me]: this.today })) return;
    this.openLink(c); this.toast.ok(c.link ? 'Course opened in a new tab. Come back and press "Mark complete" when you finish.' : 'Marked as started. Press "Mark complete" when you finish.');
  }
  openLink(c: Course) { if (c.link) window.open(c.link, '_blank', 'noopener'); }
  complete(c: Course) { if (!this.change(c.id, x => x.done = { ...x.done, [this.me]: this.today })) return; this.feed.log(this.me, 'time', 'Course completed', c.title); this.toast.ok(`Completed "${c.title}". Well done.`); }
  reopen(c: Course) { if (this.change(c.id, x => { const { [this.me]: _, ...rest } = x.done; x.done = rest; })) this.toast.ok(`"${c.title}" is back in To do.`); }
  newCourse() { this.editing = null; this.f = this.blank(); this.fe = {}; this.error = ''; this.open = true; }
  edit(c: Course) { this.editing = c; this.f = { title: c.title, desc: c.desc, category: c.category, minutes: c.minutes, link: c.link, due: c.due, dept: c.dept, mandatory: c.mandatory }; this.fe = {}; this.error = ''; this.open = true; }
  closeForm() { this.open = false; this.editing = null; this.error = ''; this.fe = {}; }
  create() {
    this.fe = {}; this.error = ''; const f = this.f;
    if (f.title.trim().length < 3) this.fe['title'] = 'Enter a course title (3+ characters).';
    if (!(f.minutes && f.minutes >= 5 && f.minutes <= 600)) this.fe['minutes'] = 'Enter the length in minutes (5 to 600).';
    if (f.link.trim() && !/^https?:\/\/\S+\.\S+/.test(f.link.trim())) this.fe['link'] = 'Enter a full web address starting with http:// or https://.';
    if (f.due && f.due < this.today && f.due !== this.editing?.due) this.fe['due'] = 'The due date cannot be in the past.';
    if (Object.keys(this.fe).length) { this.error = 'Please fix the highlighted fields.'; return; }
    const data = { title: f.title.trim(), desc: f.desc.trim(), category: f.category, minutes: f.minutes!, link: f.link.trim(), mandatory: f.mandatory, due: f.due, dept: f.dept };
    if (this.editing) {
      const had = new Set(this.audience(this.editing).map(u => u.id)), saved = this.change(this.editing.id, x => Object.assign(x, data));
      if (saved) { this.assign(this.audience(saved).filter(u => !had.has(u.id)), saved); this.audit.log('Course updated', saved.title); this.toast.ok('Course updated.'); }
      this.closeForm(); return;
    }
    const c: Course = { id: this.store.id(), ...data, started: {}, done: {} };
    this.courses = [c, ...this.load()]; this.save(); this.assign(this.audience(c), c);
    this.audit.log('Course created', c.title); this.closeForm(); this.f = this.blank(); this.tab = 'Manage'; this.q = this.category = ''; this.toast.ok('Course created and assigned. People have been notified.');
  }
  private assign(l: { id: string }[], c: Course) { l.filter(u => u.id !== this.me).forEach(u => this.notes.push(u.id, `New training assigned: ${c.title}${c.due ? ` (due ${c.due})` : ''}.`, '/training')); }
  remind(c: Course) { const l = this.pending(c); if (!l.length) return; l.forEach(u => this.notes.push(u.id, `Reminder: please complete "${c.title}".`, '/training')); this.toast.ok(`Reminder sent to ${l.length} ${l.length === 1 ? 'person' : 'people'}.`); }
  remove(c: Course) { this.deleting = null; this.courses = this.load().filter(x => x.id !== c.id); this.save(); this.audit.log('Course deleted', c.title); this.toast.ok('Course deleted.'); }
  toggle(id: string) { this.openId = this.openId === id ? '' : id; }
}
