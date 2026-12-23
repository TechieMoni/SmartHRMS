import { Injectable, inject } from '@angular/core';
import { AuditService } from './audit.service';
import { AuthService } from './auth.service';
import { CompanyStore } from './company-store';
import { NotificationService } from './notification.service';
import { TenantService } from './tenant.service';

export interface Project { id: string; code: string; name: string; billable: boolean; active: boolean; }
export interface TLine { projectId: string; hours: number[]; note: string; }
export interface Sheet { lines: TLine[]; status: 'Draft' | 'Submitted' | 'Approved' | 'Rejected'; reason?: string; decidedBy?: string; }
export const iso = (d: Date) => d.toLocaleDateString('en-CA');
export const mondayOf = (offset = 0) => { const d = new Date(); d.setDate(d.getDate() - ((d.getDay() + 6) % 7) + offset * 7); return iso(d); };
export const total = (s?: Sheet) => (s?.lines ?? []).reduce((n, l) => n + l.hours.reduce((a, b) => a + (+b || 0), 0), 0);

@Injectable({ providedIn: 'root' })
export class TimesheetService {
  private store = inject(CompanyStore); private auth = inject(AuthService); private tenant = inject(TenantService); private notes = inject(NotificationService); private audit = inject(AuditService);
  private get me() { return this.auth.currentUser!.id; }
  private sheets() { return this.store.read<Record<string, Sheet>>('timesheets', {}); }
  projects() { return this.store.read<Project[]>('projects', []); }
  addProject(code: string, name: string, billable: boolean) {
    if (!this.auth.can('employees.manage')) throw new Error('Your role does not allow this.');
    if (!code.trim() || !name.trim()) throw new Error('Enter a project code and name.');
    if (this.projects().some(p => p.code.toLowerCase() === code.trim().toLowerCase())) throw new Error('That project code already exists.');
    this.store.write('projects', [...this.projects(), { id: this.store.id(), code: code.trim().toUpperCase(), name: name.trim(), billable, active: true }]); this.audit.log('Project added', code.trim());
  }
  toggleProject(id: string) { if (!this.auth.can('employees.manage')) throw new Error('Your role does not allow this.'); this.store.write('projects', this.projects().map(p => p.id === id ? { ...p, active: !p.active } : p)); }
  sheet(uid: string, week: string): Sheet {
    if (uid !== this.me && !this.queueIds().includes(uid) && !this.auth.can('employees.all')) throw new Error('Your role cannot see this timesheet.');
    return structuredClone(this.sheets()[`${uid}:${week}`] ?? { lines: [], status: 'Draft' });
  }
  private queueIds() { return this.auth.can('leave.approve') ? this.tenant.scope().map(u => u.id) : []; }
  private check(lines: TLine[], week: string, forSubmit: boolean) {
    if (this.auth.isSuper) throw new Error('Super Admin does not log time.');
    const ids = new Set(this.projects().map(p => p.id)), seen = new Set<string>();
    for (const l of lines) {
      if (!l.projectId || !ids.has(l.projectId)) throw new Error('Choose a project for every row.');
      if (seen.has(l.projectId)) throw new Error('Each project can appear only once per week.');
      seen.add(l.projectId);
      if (l.hours.length !== 7 || l.hours.some(h => !(+h >= 0) || +h > 24)) throw new Error('Hours must be between 0 and 24 for each day.');
    }
    for (let d = 0; d < 7; d++) {
      const day = lines.reduce((n, l) => n + (+l.hours[d] || 0), 0); const date = new Date(week + 'T00:00'); date.setDate(date.getDate() + d);
      if (day > 24) throw new Error('A day cannot have more than 24 hours in total.');
      if (day > 0 && iso(date) > iso(new Date())) throw new Error('You cannot log hours for a future day.');
    }
    if (forSubmit && !lines.some(l => l.hours.some(h => +h > 0))) throw new Error('Log some hours before submitting.');
  }
  save(week: string, lines: TLine[]) {
    const cur = this.sheet(this.me, week); if (cur.status === 'Submitted' || cur.status === 'Approved') throw new Error('This week is locked.');
    this.check(lines, week, false); this.store.write('timesheets', { ...this.sheets(), [`${this.me}:${week}`]: { lines, status: 'Draft' } });
  }
  submit(week: string, lines: TLine[]) {
    const cur = this.sheet(this.me, week); if (cur.status === 'Submitted' || cur.status === 'Approved') throw new Error('This week is already submitted.');
    this.check(lines, week, true); this.store.write('timesheets', { ...this.sheets(), [`${this.me}:${week}`]: { lines, status: 'Submitted' } });
    const boss = this.tenant.user(this.me)?.managerId;
    (boss ? [boss] : this.tenant.users(this.auth.companyId).filter(u => u.active && u.id !== this.me && ['admin', 'hr'].includes(u.roleId)).map(u => u.id))
      .forEach(id => this.notes.push(id, `${this.auth.currentUser?.name} submitted a timesheet.`, '/approvals'));
  }
  queue() {
    const ids = this.queueIds(); if (!ids.length) return [];
    return Object.entries(this.sheets()).map(([k, s]) => ({ uid: k.split(':')[0], week: k.split(':')[1], sheet: s })).filter(x => ids.includes(x.uid) && x.sheet.status !== 'Draft');
  }
  decide(uid: string, week: string, status: 'Approved' | 'Rejected', reason = '') {
    const x = this.queue().find(q => q.uid === uid && q.week === week && q.sheet.status === 'Submitted'); if (!x) return;
    if (status === 'Rejected' && !reason.trim()) throw new Error('Give a reason for rejecting.');
    this.store.write('timesheets', { ...this.sheets(), [`${uid}:${week}`]: { ...x.sheet, status, reason: reason.trim() || undefined, decidedBy: this.me } });
    this.notes.push(uid, `Your timesheet for ${week} was ${status.toLowerCase()}.`, '/timesheets'); this.audit.log(`Timesheet ${status.toLowerCase()}`, `${this.tenant.user(uid)?.name} ${week}`);
  }
  /** HR and admins: every submitted or approved sheet, for reports. */
  all() { if (!this.auth.can('employees.all')) throw new Error('Your role cannot see all timesheets.'); return Object.entries(this.sheets()).map(([k, s]) => ({ uid: k.split(':')[0], week: k.split(':')[1], sheet: s })); }
}
