import { Injectable, inject } from '@angular/core';
import { ActivityService } from './activity.service';
import { AuthService } from './auth.service';
import { LeaveService } from './leave.service';
import { NotificationService } from './notification.service';
import { TenantService } from './tenant.service';
import { SettingsService } from './settings.service';
import { ApiService } from './api.service';

export interface Rec { in?: string; out?: string; }
export interface Reg { id: string; userId: string; date: string; category: string; in: string; out: string; reason: string; status: 'Pending' | 'Approved' | 'Rejected'; decidedBy?: string; }
const mins = (t: string) => +t.slice(0, 2) * 60 + +t.slice(3, 5);
export const isoDate = (d: Date) => d.toLocaleDateString('en-CA');
export const hm = (d = new Date()) => d.toTimeString().slice(0, 5);
export const dur = (m: number) => `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m`;

@Injectable({ providedIn: 'root' })
export class AttendanceService {
  private auth = inject(AuthService); private tenant = inject(TenantService);
  private leave = inject(LeaveService); private settings = inject(SettingsService); private notes = inject(NotificationService); private api = inject(ApiService);
  private recs: Record<string, Rec> = {};
  private statuses: Record<string, string> = {};
  private regsCache: Reg[] = [];
  private get me() { return this.auth.currentUser!.id; }

  async hydrate() {
    const now = new Date();
    const people = this.tenant.users(this.auth.companyId);
    this.recs = {}; this.statuses = {};
    for (const u of people) {
      try {
        const month = await this.api.get<any>(`/attendance/month?userId=${u.id}&year=${now.getFullYear()}&month=${now.getMonth() + 1}`);
        for (const d of month.days ?? []) {
          this.recs[u.id + ':' + d.date] = { in: d.in, out: d.out };
          this.statuses[u.id + ':' + d.date] = d.status;
        }
      } catch { /* employee may not see others */ }
    }
    const mine = await this.api.get<any[]>('/attendance/regularizations/mine').catch(() => []);
    const queue = this.auth.can('leave.approve') ? await this.api.get<any[]>('/attendance/regularizations/queue').catch(() => []) : [];
    this.regsCache = [...(mine ?? []), ...(queue ?? [])].map(r => ({ id: r.id, userId: r.userId, date: r.workDate ?? r.date, category: r.category, in: r.punchIn ?? r.in, out: r.punchOut ?? r.out, reason: r.reason, status: r.status, decidedBy: r.decidedBy }));
  }

  rec(uid: string, date: string): Rec { return this.recs[uid + ':' + date] ?? {}; }
  start(uid: string) { return this.tenant.user(uid)?.joinDate || isoDate(new Date()); }
  shiftStart(_uid: string, _date: string) { return this.settings.get().workStart; }
  rostered(_uid: string, _date: string) { return false; }
  onLeave(uid: string, date: string) { return this.leave.company().some(l => l.userId === uid && l.status === 'Approved' && l.from <= date && date <= l.to); }
  minutes(r: Rec) { return r.in && r.out ? Math.max(0, mins(r.out) - mins(r.in)) : 0; }
  status(uid: string, date: string): string { return this.statuses[uid + ':' + date] ?? ''; }

  async checkIn() { await this.api.post('/attendance/check-in'); await this.hydrate(); }
  async checkOut() { await this.api.post('/attendance/check-out'); await this.hydrate(); }
  myRegs() { return this.regsCache.filter(r => r.userId === this.me); }
  reg(uid: string, date: string) { return this.regsCache.find(r => r.userId === uid && r.date === date); }
  async request(date: string, category: string, tin: string, tout: string, reason: string) {
    await this.api.post('/attendance/regularizations', { date, category, in: tin, out: tout, reason });
    await this.hydrate();
  }
  queue() {
    if (!this.auth.can('leave.approve')) return [];
    const ids = this.tenant.scope().map(u => u.id);
    return this.regsCache.filter(r => ids.includes(r.userId));
  }
  async decide(id: string, status: 'Approved' | 'Rejected') {
    await this.api.post(`/attendance/regularizations/${id}/${status === 'Approved' ? 'approve' : 'reject'}`);
    await this.hydrate();
  }
}
