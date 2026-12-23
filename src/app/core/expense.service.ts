import { Injectable, inject } from '@angular/core';
import { AuditService } from './audit.service';
import { AuthService } from './auth.service';
import { CompanyStore } from './company-store';
import { NotificationService } from './notification.service';
import { TenantService } from './tenant.service';

export interface Claim { id: string; userId: string; cat: string; amount: number; date: string; desc: string; status: 'Pending' | 'Approved' | 'Rejected' | 'Reimbursed' | 'Withdrawn'; at: number; decidedBy?: string; paidMonth?: string; }
export const EXPENSE_CATS = ['Travel', 'Meals', 'Accommodation', 'Internet and phone', 'Training', 'Office supplies', 'Other'];

@Injectable({ providedIn: 'root' })
export class ExpenseService {
  private store = inject(CompanyStore); private auth = inject(AuthService); private tenant = inject(TenantService); private notes = inject(NotificationService); private audit = inject(AuditService);
  private rows() { return this.store.read<Claim[]>('claims', []); }
  private get me() { return this.auth.currentUser!.id; }
  mine() { return this.rows().filter(c => c.userId === this.me); }
  /** Company-wide view for HR and admins only. */
  all() { if (!this.auth.can('employees.all')) throw new Error('Your role cannot see all claims.'); return this.rows(); }
  submit(cat: string, amount: number, date: string, desc: string) {
    if (this.auth.isSuper) throw new Error('Super Admin cannot submit claims.');
    const today = new Date().toLocaleDateString('en-CA'), min = new Date(Date.now() - 90 * 864e5).toLocaleDateString('en-CA');
    if (!EXPENSE_CATS.includes(cat)) throw new Error('Choose a category.');
    if (!(amount > 0) || amount > 500000) throw new Error('Amount must be between ₹1 and ₹5,00,000.');
    if (!date || date > today) throw new Error('The expense date cannot be in the future.');
    if (date < min) throw new Error('Claims must be submitted within 90 days of the expense.');
    if (desc.trim().length < 5) throw new Error('Describe the expense in at least 5 characters.');
    this.store.write('claims', [{ id: this.store.id(), userId: this.me, cat, amount: Math.round(amount * 100) / 100, date, desc: desc.trim(), status: 'Pending', at: Date.now() }, ...this.rows()]);
    const boss = this.tenant.user(this.me)?.managerId;
    (boss ? [boss] : this.tenant.users(this.auth.companyId).filter(u => u.active && u.id !== this.me && ['admin', 'hr'].includes(u.roleId)).map(u => u.id))
      .forEach(id => this.notes.push(id, `${this.auth.currentUser?.name} claimed ₹${amount} for ${cat}.`, '/approvals'));
  }
  withdraw(id: string) { this.store.write('claims', this.rows().map(c => c.id === id && c.userId === this.me && c.status === 'Pending' ? { ...c, status: 'Withdrawn' } : c)); }
  queue() {
    if (!this.auth.can('leave.approve')) return [];
    const ids = this.tenant.scope().map(u => u.id); return this.rows().filter(c => ids.includes(c.userId));
  }
  decide(id: string, status: 'Approved' | 'Rejected') {
    const c = this.queue().find(x => x.id === id && x.status === 'Pending'); if (!c) return;
    this.store.write('claims', this.rows().map(x => x.id === id ? { ...x, status, decidedBy: this.me } : x));
    this.notes.push(c.userId, `Your ₹${c.amount} ${c.cat} claim was ${status.toLowerCase()}.`, '/expenses');
    this.audit.log(`Expense ${status.toLowerCase()}`, `${this.tenant.user(c.userId)?.name}: ₹${c.amount} ${c.cat}`);
  }
  /** Used by payroll: approved claims not yet paid out. */
  pending(uid: string) { return this.rows().filter(c => c.userId === uid && c.status === 'Approved').reduce((n, c) => n + c.amount, 0); }
  markPaid(uids: string[], month: string) {
    this.store.write('claims', this.rows().map(c => c.status === 'Approved' && uids.includes(c.userId) ? { ...c, status: 'Reimbursed', paidMonth: month } : c));
  }
}
