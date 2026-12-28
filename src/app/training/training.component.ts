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

interface Course { id: string; title: string; desc: string; category: string; minutes: number; link: string; mandatory: boolean; due: string; dept: string; started: Record<string, string>; done: Record<string, string>; }

@Component({ standalone: true, imports: [CommonModule, FormsModule], templateUrl: './training.component.html' })
export class TrainingComponent {
  private store = inject(CompanyStore); private auth = inject(AuthService); private tenant = inject(TenantService); private toast = inject(ToastService); private notes = inject(NotificationService); private audit = inject(AuditService); private feed = inject(ActivityService);
  manage = this.auth.can('employees.manage'); me = this.auth.currentUser!.id; today = new Date().toLocaleDateString('en-CA');
  tabs = this.manage ? ['To do', 'Completed', 'Manage'] : ['To do', 'Completed']; tab = 'To do';
  categories = ['Compliance', 'Safety', 'Skills', 'Onboarding', 'Leadership', 'Other'];
  courses: Course[] = this.store.read<Partial<Course>[]>('courses', []).map(c => ({ desc: '', category: 'Other', minutes: 30, link: '', mandatory: false, due: '', dept: '', started: {}, done: {}, ...c }) as Course);
  depts = [...new Set(this.tenant.users(this.auth.companyId).map(u => u.dept).filter(Boolean))] as string[];
  open = false; error = ''; fe: Record<string, string> = {}; f = this.blank(); openId = '';
  private blank() { return { title: '', desc: '', category: 'Skills', minutes: 30 as number | null, link: '', due: '', dept: '', mandatory: true }; }
  private audience(c: Course) { return this.tenant.users(this.auth.companyId).filter(u => u.active && (!c.dept || u.dept === c.dept)); }
  private save() { this.store.write('courses', this.courses); }
  get mine() { const d = this.tenant.user(this.me)?.dept; return this.courses.filter(c => !c.dept || c.dept === d); }
  get todo() { return this.mine.filter(c => !c.done[this.me]).sort((a, b) => +this.overdue(b) - +this.overdue(a) || (a.due || '9').localeCompare(b.due || '9')); }
  get completed() { return this.mine.filter(c => c.done[this.me]); }
  get pct() { return this.mine.length ? Math.round(this.completed.length / this.mine.length * 100) : 0; }
  get overdueCount() { return this.todo.filter(c => this.overdue(c)).length; }
  get requiredLeft() { return this.todo.filter(c => c.mandatory).length; }
  overdue(c: Course) { return !!c.due && c.due < this.today && !c.done[this.me]; }
  status(c: Course) { return c.done[this.me] ? 'Completed' : this.overdue(c) ? 'Overdue' : c.started[this.me] ? 'In progress' : 'Not started'; }
  tone(s: string) { return s === 'Completed' ? 'bg-mint/30' : s === 'Overdue' ? 'bg-rose/20 text-rose' : s === 'In progress' ? 'bg-brand-soft text-brand' : 'bg-paper text-ink/60'; }
  people(c: Course) { return this.audience(c).map(u => ({ name: u.name, done: c.done[u.id] ?? '' })); }
  rate(c: Course) { const p = this.people(c); return p.length ? Math.round(p.filter(x => x.done).length / p.length * 100) : 0; }
  start(c: Course) {
    c.started = { ...c.started, [this.me]: this.today }; this.save();
    if (c.link) window.open(c.link, '_blank', 'noopener'); this.toast.ok(c.link ? 'Course opened in a new tab. Come back and press "Mark complete" when you finish.' : 'Marked as started. Press "Mark complete" when you finish.');
  }
  complete(c: Course) { c.done = { ...c.done, [this.me]: this.today }; this.save(); this.feed.log(this.me, 'time', 'Course completed', c.title); this.toast.ok(`Completed "${c.title}". Well done.`); }
  create() {
    this.fe = {}; this.error = ''; const f = this.f;
    if (f.title.trim().length < 3) this.fe['title'] = 'Enter a course title (3+ characters).';
    if (!(f.minutes && f.minutes >= 5 && f.minutes <= 600)) this.fe['minutes'] = 'Enter the length in minutes (5 to 600).';
    if (f.link.trim() && !/^https?:\/\/\S+\.\S+/.test(f.link.trim())) this.fe['link'] = 'Enter a full web address starting with http:// or https://.';
    if (f.due && f.due < this.today) this.fe['due'] = 'The due date cannot be in the past.';
    if (Object.keys(this.fe).length) { this.error = 'Please fix the highlighted fields.'; return; }
    const c: Course = { id: this.store.id(), title: f.title.trim(), desc: f.desc.trim(), category: f.category, minutes: f.minutes!, link: f.link.trim(), mandatory: f.mandatory, due: f.due, dept: f.dept, started: {}, done: {} };
    this.courses = [c, ...this.courses]; this.save(); this.audience(c).filter(u => u.id !== this.me).forEach(u => this.notes.push(u.id, `New training assigned: ${c.title}${c.due ? ` (due ${c.due})` : ''}.`, '/training'));
    this.audit.log('Course created', c.title); this.open = false; this.f = this.blank(); this.toast.ok('Course created and assigned. People have been notified.');
  }
  remind(c: Course) { const l = this.audience(c).filter(u => !c.done[u.id] && u.id !== this.me); l.forEach(u => this.notes.push(u.id, `Reminder: please complete "${c.title}".`, '/training')); this.toast.ok(`Reminder sent to ${l.length} ${l.length === 1 ? 'person' : 'people'}.`); }
  remove(c: Course) { if (!window.confirm(`Delete "${c.title}"? Completion records for it will be lost.`)) return; this.courses = this.courses.filter(x => x !== c); this.save(); this.audit.log('Course deleted', c.title); }
  toggle(id: string) { this.openId = this.openId === id ? '' : id; }
}
