import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuditService } from '../core/audit.service';
import { AuthService } from '../core/auth.service';
import { CompanyStore } from '../core/company-store';
import { NotificationService } from '../core/notification.service';
import { TenantService } from '../core/tenant.service';
import { ToastService } from '../core/toast.service';

interface Course { id: string; title: string; desc: string; mandatory: boolean; due: string; dept: string; done: Record<string, string>; }

@Component({ standalone: true, imports: [CommonModule, FormsModule], templateUrl: './training.component.html' })
export class TrainingComponent {
  private store = inject(CompanyStore); private auth = inject(AuthService); private tenant = inject(TenantService); private toast = inject(ToastService); private notes = inject(NotificationService); private audit = inject(AuditService);
  manage = this.auth.can('employees.manage'); tab = 'My learning'; tabs = this.manage ? ['My learning', 'Manage'] : ['My learning'];
  today = new Date().toLocaleDateString('en-CA'); me = this.auth.currentUser!.id;
  courses: Course[] = this.store.read<Course[]>('courses', []);
  open = false; error = ''; fe: Record<string, string> = {}; f = { title: '', desc: '', due: '', mandatory: true, dept: '' };
  depts = [...new Set(this.tenant.users(this.auth.companyId).map(u => u.dept).filter(Boolean))] as string[];
  private audience(c: Course) { return this.tenant.users(this.auth.companyId).filter(u => u.active && (!c.dept || u.dept === c.dept)); }
  get mine() { const d = this.tenant.user(this.me)?.dept; return this.courses.filter(c => !c.dept || c.dept === d); }
  get pending() { return this.mine.filter(c => !c.done[this.me]).length; }
  get overdue() { return this.mine.filter(c => !c.done[this.me] && c.due && c.due < this.today).length; }
  pct(c: Course) { const a = this.audience(c); return a.length ? Math.round(a.filter(u => c.done[u.id]).length / a.length * 100) : 0; }
  size(c: Course) { return this.audience(c).length; }
  private save() { this.store.write('courses', this.courses); }
  complete(c: Course) { c.done = { ...c.done, [this.me]: this.today }; this.save(); this.toast.ok(`Marked "${c.title}" complete.`); }
  create() {
    this.fe = {}; this.error = ''; const f = this.f;
    if (f.title.trim().length < 3) this.fe['title'] = 'Enter a course title (3+ characters).';
    if (f.due && f.due < this.today) this.fe['due'] = 'The due date cannot be in the past.';
    if (Object.keys(this.fe).length) { this.error = 'Please fix the highlighted fields.'; return; }
    this.courses = [{ id: this.store.id(), title: f.title.trim(), desc: f.desc.trim(), mandatory: f.mandatory, due: f.due, dept: f.dept, done: {} }, ...this.courses]; this.save();
    this.audience(this.courses[0]).filter(u => u.id !== this.me).forEach(u => this.notes.push(u.id, `New training assigned: ${f.title.trim()}.`, '/training'));
    this.audit.log('Course created', f.title.trim()); this.open = false; this.f = { title: '', desc: '', due: '', mandatory: true, dept: '' }; this.toast.ok('Course created and assigned.');
  }
  remove(c: Course) { if (!window.confirm(`Delete "${c.title}"?`)) return; this.courses = this.courses.filter(x => x !== c); this.save(); this.audit.log('Course deleted', c.title); }
}
