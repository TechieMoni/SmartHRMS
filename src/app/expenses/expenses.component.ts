import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../core/auth.service';
import { Claim, EXPENSE_CATS, ExpenseService } from '../core/expense.service';
import { TenantService } from '../core/tenant.service';
import { ToastService } from '../core/toast.service';

@Component({ standalone: true, imports: [CommonModule, FormsModule], templateUrl: './expenses.component.html' })
export class ExpensesComponent {
  private svc = inject(ExpenseService); private toast = inject(ToastService); private tenant = inject(TenantService); auth = inject(AuthService);
  cats = EXPENSE_CATS; tab = 'My claims'; tabs = this.auth.can('employees.all') ? ['My claims', 'All claims'] : ['My claims'];
  open = false; error = ''; fe: Record<string, string> = {}; f = { cat: 'Travel', amount: null as number | null, date: new Date().toLocaleDateString('en-CA'), desc: '' };
  mine: Claim[] = this.svc.mine(); all: Claim[] = this.auth.can('employees.all') ? this.svc.all() : [];
  today = new Date().toLocaleDateString('en-CA');
  get shown() { return this.tab === 'My claims' ? this.mine : this.all; }
  sum(list: Claim[], s: string) { return list.filter(c => c.status === s).reduce((n, c) => n + c.amount, 0); }
  who(id: string) { return this.tenant.user(id)?.name ?? ''; }
  private refresh() { this.mine = this.svc.mine(); this.all = this.auth.can('employees.all') ? this.svc.all() : []; }
  async submit() {
    this.fe = {}; this.error = ''; const f = this.f;
    if (!(f.amount && f.amount > 0)) this.fe['amount'] = 'Enter the amount spent.';
    if (!f.date) this.fe['date'] = 'Choose the expense date.'; else if (f.date > this.today) this.fe['date'] = 'The date cannot be in the future.';
    if (f.desc.trim().length < 5) this.fe['desc'] = 'Describe what this was for (5+ characters).';
    if (Object.keys(this.fe).length) { this.error = 'Please fix the highlighted fields.'; return; }
    try { await this.svc.submit(f.cat, f.amount!, f.date, f.desc); this.open = false; this.f = { ...this.f, amount: null, desc: '' }; this.toast.ok('Claim submitted for approval.'); this.refresh(); }
    catch (e: any) { this.error = e.message; this.toast.err(e.message); }
  }
  async withdraw(c: Claim) { await this.svc.withdraw(c.id); this.toast.ok('Claim withdrawn.'); this.refresh(); }
}
