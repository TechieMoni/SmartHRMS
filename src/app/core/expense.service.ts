import { Injectable, inject } from '@angular/core';
import { ActivityService } from './activity.service';
import { AuditService } from './audit.service';
import { AuthService } from './auth.service';
import { NotificationService } from './notification.service';
import { TenantService } from './tenant.service';
import { ApiService } from './api.service';

export interface Claim { id: string; displayId?: number; userId: string; cat: string; amount: number; date: string; desc: string; status: 'Pending' | 'Approved' | 'Rejected' | 'Reimbursed' | 'Withdrawn'; at: number; decidedBy?: string; note?: string; paidMonth?: string; }
export const EXPENSE_CATS = ['Travel', 'Meals', 'Accommodation', 'Internet and phone', 'Training', 'Office supplies', 'Other'];

@Injectable({ providedIn: 'root' })
export class ExpenseService {
  private auth = inject(AuthService); private tenant = inject(TenantService); private notes = inject(NotificationService); private audit = inject(AuditService); private api = inject(ApiService);
  private cache: Claim[] = [];
  private get me() { return this.auth.currentUser!.id; }
  async hydrate() {
    const mine = await this.api.get<any[]>('/expenses/mine').catch(() => []);
    const all = this.auth.can('employees.all') ? await this.api.get<any[]>('/expenses').catch(() => mine) : mine;
    this.cache = (all ?? []).map(c => ({ id: c.id, displayId: c.displayId, userId: c.userId, cat: c.cat, amount: c.amount, date: c.date, desc: c.description ?? c.desc, status: c.status, at: Date.parse(c.at), decidedBy: c.decidedBy, paidMonth: c.paidMonth }));
  }
  mine() { return this.cache.filter(c => c.userId === this.me); }
  all() { if (!this.auth.can('employees.all')) throw new Error('Your role cannot see all claims.'); return this.cache; }
  async submit(cat: string, amount: number, date: string, desc: string) {
    await this.api.post('/expenses', { cat, amount, date, description: desc });
    await this.hydrate();
  }
  async withdraw(id: string) { await this.api.post(`/expenses/${id}/withdraw`); await this.hydrate(); }
  queue() {
    if (!this.auth.can('leave.approve')) return [];
    const ids = this.tenant.scope().map(u => u.id); return this.cache.filter(c => ids.includes(c.userId));
  }
  async decide(id: string, status: 'Approved' | 'Rejected', note = '') {
    if (status === 'Rejected' && !note.trim()) throw new Error('Give a reason for rejecting.');
    await this.api.post(`/expenses/${id}/${status === 'Approved' ? 'approve' : 'reject'}`, note.trim() ? { note: note.trim() } : {});
    await this.hydrate();
  }
  pending(uid: string) { return this.cache.filter(c => c.userId === uid && c.status === 'Approved').reduce((n, c) => n + c.amount, 0); }
  markPaid(_uids: string[], _month: string) { /* payroll pay endpoint marks reimbursed */ }
}
