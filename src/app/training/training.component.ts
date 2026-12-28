import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../core/auth.service';
import { TenantService } from '../core/tenant.service';
import { ToastService } from '../core/toast.service';
import { TalentApi } from '../core/talent.service';

interface Course { id: string; title: string; desc: string; category: string; minutes: number; link: string; mandatory: boolean; due: string; dept: string; started: Record<string, string>; done: Record<string, string>; }

@Component({ standalone: true, imports: [CommonModule, FormsModule], templateUrl: './training.component.html' })
export class TrainingComponent {
  private talent = inject(TalentApi); private auth = inject(AuthService); private tenant = inject(TenantService); private toast = inject(ToastService);
  manage = this.auth.can('employees.manage'); tab = 'My learning'; tabs = this.manage ? ['My learning', 'Manage'] : ['My learning'];
  today = new Date().toLocaleDateString('en-CA'); me = this.auth.currentUser!.id;
  get courses() { return this.talent.courses as Course[]; }
  open = false; error = ''; fe: Record<string, string> = {}; f = { title: '', desc: '', due: '', mandatory: true, dept: '' };
  depts = [...new Set(this.tenant.users(this.auth.companyId).map(u => u.dept).filter(Boolean))] as string[];
  open = false; error = ''; fe: Record<string, string> = {}; f = this.blank(); openId = '';
  private blank() { return { title: '', desc: '', category: 'Skills', minutes: 30 as number | null, link: '', due: '', dept: '', mandatory: true }; }
  private audience(c: Course) { return this.tenant.users(this.auth.companyId).filter(u => u.active && (!c.dept || u.dept === c.dept)); }
  get mine() { const d = this.tenant.user(this.me)?.dept; return this.courses.filter(c => !c.dept || c.dept === d); }
  get pending() { return this.mine.filter(c => !c.done[this.me]).length; }
  get overdue() { return this.mine.filter(c => !c.done[this.me] && c.due && c.due < this.today).length; }
  pct(c: Course) { const a = this.audience(c); return a.length ? Math.round(a.filter(u => c.done[u.id]).length / a.length * 100) : 0; }
  size(c: Course) { return this.audience(c).length; }
  constructor() { void this.talent.loadTraining(); }
  async complete(c: Course) { await this.talent.completeCourse(c.id); this.toast.ok(`Marked "${c.title}" complete.`); }
  async create() {
    this.fe = {}; this.error = ''; const f = this.f;
    if (f.title.trim().length < 3) this.fe['title'] = 'Enter a course title (3+ characters).';
    if (!(f.minutes && f.minutes >= 5 && f.minutes <= 600)) this.fe['minutes'] = 'Enter the length in minutes (5 to 600).';
    if (f.link.trim() && !/^https?:\/\/\S+\.\S+/.test(f.link.trim())) this.fe['link'] = 'Enter a full web address starting with http:// or https://.';
    if (f.due && f.due < this.today) this.fe['due'] = 'The due date cannot be in the past.';
    if (Object.keys(this.fe).length) { this.error = 'Please fix the highlighted fields.'; return; }
    try {
      await this.talent.addCourse(f);
      this.open = false; this.f = { title: '', desc: '', due: '', mandatory: true, dept: '' }; this.toast.ok('Course created and assigned.');
    } catch (e: any) { this.error = e.message; }
  }
  async remove(c: Course) { if (!window.confirm(`Delete "${c.title}"?`)) return; await this.talent.deleteCourse(c.id); }
}
