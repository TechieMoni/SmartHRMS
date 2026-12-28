import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AttendanceService, dur } from '../core/attendance.service';
import { AuthService } from '../core/auth.service';
import { SettingsService } from '../core/settings.service';
import { OTHER, Project, Sheet, TLine, TimesheetService, iso, mondayOf } from '../core/timesheet.service';
import { ToastService } from '../core/toast.service';

interface Day { iso: string; name: string; date: string; off: boolean; future: boolean; leave: boolean; att: string; }

@Component({ standalone: true, imports: [CommonModule, FormsModule], templateUrl: './timesheets.component.html' })
export class TimesheetsComponent {
  private svc = inject(TimesheetService); private att = inject(AttendanceService); private auth = inject(AuthService); private settings = inject(SettingsService); private toast = inject(ToastService);
  me = this.auth.currentUser!.id; manage = this.auth.can('employees.manage') || this.auth.can('leave.approve');
  tab = 'My timesheet'; tabs = this.manage ? ['My timesheet', 'Projects'] : ['My timesheet'];
  other = OTHER; offset = 0; week = mondayOf(0); days: Day[] = []; target = 0;
  projects: Project[] = this.svc.projects(); sheet!: Sheet; lines: TLine[] = []; error = ''; idx = [0, 1, 2, 3, 4, 5, 6];
  pf = { code: '', name: '', billable: true }; pe = '';
  constructor() { this.load(); }
  get locked() { return this.sheet.status === 'Submitted' || this.sheet.status === 'Approved'; }
  get active() { return this.projects.filter(p => p.active); }
  load() {
    this.week = mondayOf(this.offset); const cfg = this.settings.get(), today = iso(new Date()), perDay = (+cfg.workEnd.slice(0, 2) * 60 + +cfg.workEnd.slice(3) - +cfg.workStart.slice(0, 2) * 60 - +cfg.workStart.slice(3)) / 60;
    this.days = this.idx.map(i => { const d = new Date(this.week + 'T00:00'); d.setDate(d.getDate() + i); const s = iso(d), m = this.att.minutes(this.att.rec(this.me, s));
      return { iso: s, name: d.toLocaleDateString('en-US', { weekday: 'short' }), date: d.toLocaleDateString('en-US', { day: 'numeric', month: 'short' }), off: cfg.weeklyOff.includes(d.getDay()) || cfg.holidays.some(h => h.date === s), future: s > today, leave: this.att.onLeave(this.me, s), att: m ? dur(m) : '-' }; });
    this.target = this.days.filter(d => !d.off && !d.leave).length * perDay;
    this.sheet = this.svc.sheet(this.me, this.week); this.lines = this.sheet.lines; this.error = '';
    if (!this.lines.length && !this.locked) this.addRow();
  }
  move(n: number) { this.offset = n === 0 ? 0 : this.offset + n; this.load(); }
  addRow() { this.lines = [...this.lines, { projectId: '', hours: [0, 0, 0, 0, 0, 0, 0], note: '' }]; }
  delRow(i: number) { this.lines = this.lines.filter((_, n) => n !== i); }
  row(l: TLine) { return l.hours.reduce((a, b) => a + (+b || 0), 0); }
  day(i: number) { return this.lines.reduce((n, l) => n + (+l.hours[i] || 0), 0); }
  get week$() { return this.lines.reduce((n, l) => n + this.row(l), 0); }
  get billable() { return this.lines.filter(l => this.projects.find(p => p.id === l.projectId)?.billable).reduce((n, l) => n + this.row(l), 0); }
  private async run(fn: () => void | Promise<void>, ok: string) { this.error = ''; try { await fn(); this.toast.ok(ok); this.load(); } catch (e: any) { this.error = e.message; this.toast.err(e.message); } }
  saveDraft() { this.run(() => this.svc.save(this.week, this.lines), 'Draft saved.'); }
  submit() { this.run(() => this.svc.submit(this.week, this.lines), 'Timesheet submitted for approval.'); }
  async addProject() {
    this.pe = ''; try { await this.svc.addProject(this.pf.code, this.pf.name, this.pf.billable); this.pf = { code: '', name: '', billable: true }; this.projects = this.svc.projects(); this.toast.ok('Project added.'); } catch (e: any) { this.pe = e.message; }
  }
  async toggle(p: Project) { try { await this.svc.toggleProject(p.id); this.projects = this.svc.projects(); } catch (e: any) { this.toast.err(e.message); } }
}
