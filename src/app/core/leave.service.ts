import { Injectable, inject } from '@angular/core';
import { AuthService } from './auth.service';
import { TenantService } from './tenant.service';
import { NotificationService } from './notification.service';
import { SettingsService } from './settings.service';
import { AuditService } from './audit.service';

export interface Leave { id: string; companyId: string; userId: string; type: string; from: string; to: string; days: number; halfDay?: string; reason: string; status: 'Pending' | 'Approved' | 'Rejected' | 'Cancelled'; decidedBy?: string; }
export const QUOTA: Record<string, number> = { Casual: 12, Sick: 10, Earned: 18, 'Comp-off': 2 };

/** All leave rules live here, not in the screens. The API must repeat them. */
@Injectable({ providedIn: 'root' })
export class LeaveService {
  private auth = inject(AuthService); private tenant = inject(TenantService); private notes = inject(NotificationService); private settings = inject(SettingsService); private audit = inject(AuditService);
  quotas() { return this.settings.get().quotas; }
  private key = 'smart_hrms_leaves';
  private all(): Leave[] { try { return JSON.parse(localStorage.getItem(this.key) ?? '[]'); } catch { return []; } }
  private save(list: Leave[]) { localStorage.setItem(this.key, JSON.stringify(list)); }
  private get me() { return this.auth.currentUser?.id ?? ''; }

  company() { return this.all().filter(l => l.companyId === this.auth.companyId); }
  mine() { return this.all().filter(l => l.userId === this.me && l.companyId === this.auth.companyId); }
  /** Requests this person may decide: never their own; direct reports unless company-wide. */
  queue() {
    if (!this.auth.can('leave.approve')) return [];
    return this.all().filter(l => l.companyId === this.auth.companyId && l.userId !== this.me &&
      (this.auth.can('employees.all') || this.tenant.user(l.userId)?.managerId === this.me));
  }
  balance(type: string, year = new Date().getFullYear()) {
    return this.quotas()[type] - this.mine().filter(l => l.type === type && l.from.startsWith(String(year)) && (l.status === 'Approved' || l.status === 'Pending')).reduce((n, l) => n + l.days, 0);
  }
  apply(type: string, from: string, to: string, reason: string, halfDay?: string) {
    if (this.auth.isSuper) throw new Error('Super Admin is not an employee of this company.');
    if (this.quotas()[type] === undefined || !from || !to || !reason.trim()) throw new Error('Fill in the type, both dates and a reason.');
    const today = new Date().toLocaleDateString('en-CA');
    if (from < today) throw new Error('Leave cannot start in the past.');
    if (to < from) throw new Error('The end date is before the start date.');
    if (from.slice(0, 4) !== to.slice(0, 4)) throw new Error('Apply separately for each calendar year.');
    if (this.mine().some(l => (l.status === 'Pending' || l.status === 'Approved') && from <= l.to && to >= l.from)) throw new Error('You already have leave on these dates.');
    let days = 0;
    for (let d = new Date(from + 'T00:00Z'); d <= new Date(to + 'T00:00Z'); d.setUTCDate(d.getUTCDate() + 1)) if (d.getUTCDay() % 6) days++;
    if (halfDay && from !== to) throw new Error('Half-day leave must be a single date.');
    if (halfDay && days) days = 0.5;
    if (!days) throw new Error('Those dates are all weekend days.');
    if (days > this.balance(type, +from.slice(0, 4))) throw new Error(`Not enough ${type} leave left.`);
    this.save([...this.all(), { id: Date.now().toString(36), companyId: this.auth.companyId, userId: this.me, type, from, to, days, halfDay, reason: reason.trim(), status: 'Pending' }]);
    const boss = this.tenant.user(this.me)?.managerId;
    const who = boss ? [boss] : this.tenant.users(this.auth.companyId).filter(u => u.active && u.id !== this.me && ['admin', 'hr'].includes(u.roleId)).map(u => u.id);
    who.forEach(id => this.notes.push(id, `${this.auth.currentUser?.name} requested ${days} day(s) of ${type} leave.`, '/approvals'));
  }
  cancel(id: string) { this.change(id, this.mine(), 'Cancelled'); }
  decide(id: string, status: 'Approved' | 'Rejected') { this.change(id, this.queue(), status); }
  private change(id: string, allowed: Leave[], status: Leave['status']) {
    if (!allowed.some(l => l.id === id && l.status === 'Pending')) return;
    this.save(this.all().map(l => l.id === id ? { ...l, status, decidedBy: this.me } : l));
    const who = this.all().find(l => l.id === id);
    if (who && status !== 'Cancelled') this.notes.push(who.userId, `Your ${who.type} leave was ${status.toLowerCase()}.`, '/leave');
  }
}
