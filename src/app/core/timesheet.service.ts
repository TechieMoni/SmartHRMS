import { Injectable, inject } from '@angular/core';
import { ActivityService } from './activity.service';
import { AuditService } from './audit.service';
import { AuthService } from './auth.service';
import { NotificationService } from './notification.service';
import { TenantService } from './tenant.service';
import { ApiService } from './api.service';

export interface Project { id: string; code: string; name: string; billable: boolean; active: boolean; }
/** `other` is the typed project name, used only when projectId is OTHER. */
export interface TLine { projectId: string; other?: string; hours: number[]; note: string; }
export const OTHER = 'other';
export const lineName = (l: TLine, projects: Project[]) => l.projectId === OTHER ? `${l.other || 'Not named'} (other project)` : projects.find(p => p.id === l.projectId)?.name ?? 'Other project';
export interface Sheet { lines: TLine[]; status: 'Draft' | 'Submitted' | 'Approved' | 'Rejected'; reason?: string; decidedBy?: string; }
export const iso = (d: Date) => d.toLocaleDateString('en-CA');
export const mondayOf = (offset = 0) => { const d = new Date(); d.setDate(d.getDate() - ((d.getDay() + 6) % 7) + offset * 7); return iso(d); };
export const total = (s?: Sheet) => (s?.lines ?? []).reduce((n, l) => n + l.hours.reduce((a, b) => a + (+b || 0), 0), 0);

@Injectable({ providedIn: 'root' })
export class TimesheetService {
  private auth = inject(AuthService); private tenant = inject(TenantService); private notes = inject(NotificationService); private audit = inject(AuditService); private api = inject(ApiService);
  private projectCache: Project[] = [];
  private sheets: Record<string, Sheet> = {};
  private get me() { return this.auth.currentUser!.id; }
  async hydrate() {
    this.projectCache = ((await this.api.get<any[]>('/projects').catch(() => [])) ?? []).map(p => ({ id: p.id, code: p.code, name: p.name, billable: p.billable, active: p.active }));
    const week = mondayOf();
    const mine = await this.api.get<any>(`/timesheets?week=${week}`).catch(() => null);
    if (mine) this.sheets[`${this.me}:${week}`] = this.mapSheet(mine);
    const queue = this.auth.can('approvals') ? await this.api.get<any[]>('/timesheets/queue').catch(() => []) : [];
    for (const q of queue ?? []) {
      this.sheets[`${q.userId}:${q.weekStart}`] = { lines: [], status: q.status, reason: q.reason };
    }
  }
  projects() { return this.projectCache; }
  async addProject(code: string, name: string, billable: boolean) {
    if (!this.auth.can('employees.manage')) throw new Error('Your role does not allow this.');
    await this.api.post('/projects', { code, name, billable }); await this.hydrate();
  }
  async toggleProject(id: string) {
    if (!this.auth.can('employees.manage')) throw new Error('Your role does not allow this.');
    const p = this.projects().find(x => x.id === id);
    await this.api.patch(`/projects/${id}/active`, { active: !p?.active }); await this.hydrate();
  }
  sheet(uid: string, week: string): Sheet {
    return structuredClone(this.sheets[`${uid}:${week}`] ?? { lines: [], status: 'Draft' });
  }
  private queueIds() { return this.auth.can('leave.approve') ? this.tenant.scope().map(u => u.id) : []; }
  async save(week: string, lines: TLine[]) {
    await this.api.put('/timesheets', { week, lines: lines.map(l => ({ projectId: l.projectId, hours: l.hours.join(','), note: l.note })) });
    await this.hydrate();
  }
  async submit(week: string, lines: TLine[]) {
    await this.api.post('/timesheets/submit', { week, lines: lines.map(l => ({ projectId: l.projectId, hours: l.hours.join(','), note: l.note })) });
    await this.hydrate();
  }
  queue() {
    const ids = this.queueIds(); if (!ids.length) return [];
    return Object.entries(this.sheets).map(([k, s]) => ({ uid: k.split(':')[0], week: k.split(':')[1], sheet: s })).filter(x => ids.includes(x.uid) && x.sheet.status !== 'Draft');
  }
  async decide(uid: string, week: string, status: 'Approved' | 'Rejected', reason = '') {
    if (status === 'Rejected' && !reason.trim()) throw new Error('Give a reason for rejecting.');
    await this.api.post(`/timesheets/${uid}/${week}/${status === 'Approved' ? 'approve' : 'reject'}`, { reason });
    await this.hydrate();
  }
  all() { if (!this.auth.can('employees.all')) throw new Error('Your role cannot see all timesheets.'); return Object.entries(this.sheets).map(([k, s]) => ({ uid: k.split(':')[0], week: k.split(':')[1], sheet: s })); }
  private mapSheet(s: any): Sheet {
    return {
      status: s.status ?? 'Draft', reason: s.reason,
      lines: (s.lines ?? []).map((l: any) => ({ projectId: l.projectId, hours: String(l.hours ?? '0,0,0,0,0,0,0').split(',').map(Number), note: l.note ?? '' }))
    };
  }
}
