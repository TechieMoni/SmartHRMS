import { Injectable, inject } from '@angular/core';
import { ActivityService } from './activity.service';
import { AuthService } from './auth.service';
import { TenantService } from './tenant.service';
import { NotificationService } from './notification.service';
import { SettingsService } from './settings.service';
import { AuditService } from './audit.service';
import { ApiService } from './api.service';

export interface Leave { id: string; displayId?: number; companyId: string; userId: string; type: string; from: string; to: string; days: number; halfDay?: string; reason: string; status: 'Pending' | 'Approved' | 'Rejected' | 'Cancelled'; decidedBy?: string; note?: string; }
export const QUOTA: Record<string, number> = { Casual: 12, Sick: 10, Earned: 18, 'Comp-off': 2 };

@Injectable({ providedIn: 'root' })
export class LeaveService {
  private auth = inject(AuthService); private tenant = inject(TenantService); private notes = inject(NotificationService); private settings = inject(SettingsService); private audit = inject(AuditService); private api = inject(ApiService);
  private cache: Leave[] = [];
  private bals: Record<string, number> = {};
  quotas() { return this.settings.get().quotas; }
  workingDays(from: string, to: string) {
    const c = this.settings.get(); let n = 0;
    for (let d = new Date(from + 'T00:00Z'); d <= new Date(to + 'T00:00Z'); d.setUTCDate(d.getUTCDate() + 1)) if (!c.weeklyOff.includes(d.getUTCDay()) && !c.holidays.some(h => h.date === d.toISOString().slice(0, 10))) n++;
    return n;
  }
  private get me() { return this.auth.currentUser?.id ?? ''; }

  async hydrate() {
    const [mine, queue, cal, bals] = await Promise.all([
      this.api.get<any[]>('/leave/mine').catch(() => []),
      this.auth.can('leave.approve') ? this.api.get<any[]>('/leave/queue').catch(() => []) : Promise.resolve([]),
      this.api.get<any[]>(`/leave/calendar?from=${new Date().getFullYear()}-01-01&to=${new Date().getFullYear()}-12-31`).catch(() => []),
      this.api.get<Record<string, number>>('/leave/balances').catch(() => ({} as Record<string, number>))
    ]);
    const map = new Map<string, Leave>();
    [...(cal ?? []), ...(queue ?? []), ...(mine ?? [])].forEach(l => map.set(l.id, this.map(l)));
    this.cache = [...map.values()];
    this.bals = bals ?? {};
  }

  company() { return this.cache.filter(l => l.companyId === this.auth.companyId); }
  mine() { return this.cache.filter(l => l.userId === this.me && l.companyId === this.auth.companyId); }
  queue() {
    if (!this.auth.can('leave.approve')) return [];
    return this.cache.filter(l => l.companyId === this.auth.companyId && l.userId !== this.me && l.status === 'Pending' &&
      (this.auth.can('employees.all') || this.tenant.user(l.userId)?.managerId === this.me));
  }
  balance(type: string, year = new Date().getFullYear()) {
    if (this.bals[type] !== undefined && year === new Date().getFullYear()) return this.bals[type];
    return this.quotas()[type] - this.mine().filter(l => l.type === type && l.from.startsWith(String(year)) && (l.status === 'Approved' || l.status === 'Pending')).reduce((n, l) => n + l.days, 0);
  }
  async apply(type: string, from: string, to: string, reason: string, halfDay?: string) {
    await this.api.post('/leave', { type, from, to, reason, halfDay });
    await this.hydrate();
  }
  async cancel(id: string) { await this.api.post(`/leave/${id}/cancel`); await this.hydrate(); }
  async decide(id: string, status: 'Approved' | 'Rejected', note = '') {
    if (status === 'Rejected' && !note.trim()) throw new Error('Give a reason for rejecting.');
    await this.api.post(`/leave/${id}/${status === 'Approved' ? 'approve' : 'reject'}`, note.trim() ? { note: note.trim() } : {});
    await this.hydrate();
  }
  private map(l: any): Leave {
    return { id: l.id, displayId: l.displayId, companyId: l.companyId, userId: l.userId, type: l.type, from: l.fromDate ?? l.from, to: l.toDate ?? l.to, days: l.days, halfDay: l.halfDay, reason: l.reason, status: l.status, decidedBy: l.decidedBy };
  }
}
