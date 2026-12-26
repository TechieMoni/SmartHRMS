import { Component, inject } from '@angular/core';
import { AttendanceService } from '../core/attendance.service';
import { ExpenseService } from '../core/expense.service';
import { LeaveService } from '../core/leave.service';
import { TenantService } from '../core/tenant.service';
import { TimesheetService, total } from '../core/timesheet.service';
import { ToastService } from '../core/toast.service';

interface Item { id?: string; src: 'leave' | 'reg' | 'exp' | 'ts'; name: string; kind: string; detail: string; status: string; }

@Component({ selector: 'app-approvals', templateUrl: './approvals.component.html' })
export class ApprovalsComponent {
  private leave = inject(LeaveService); private att = inject(AttendanceService); private exp = inject(ExpenseService); private ts = inject(TimesheetService);
  private tenant = inject(TenantService); private toast = inject(ToastService);
  kind = 'All'; kinds = ['All', 'Leave', 'Regularization', 'Expense', 'Timesheet'];
  items: Item[] = this.load();
  get list() { return this.items.filter(i => this.kind === 'All' || i.kind === this.kind); }
  count(k: string) { return this.items.filter(i => (k === 'All' || i.kind === k) && i.status === 'Pending').length; }
  async set(i: Item, s: 'Approved' | 'Rejected') {
    try {
      if (i.src === 'reg') await this.att.decide(i.id!, s); else if (i.src === 'exp') await this.exp.decide(i.id!, s);
      else if (i.src === 'ts') { const [u, w] = i.id!.split('|'); let why = ''; if (s === 'Rejected') { why = window.prompt('Reason for rejecting this timesheet?') ?? ''; if (!why.trim()) { this.toast.err('A reason is required to reject.'); return; } } await this.ts.decide(u, w, s, why); }
      else await this.leave.decide(i.id!, s);
      this.toast.ok(`${i.kind} ${s.toLowerCase()}.`);
    } catch (e: any) { this.toast.err(e.message); }
    this.items = this.load();
  }
  private load(): Item[] {
    const n = (id: string) => this.tenant.user(id)?.name ?? '';
    return [
      ...this.leave.queue().filter(l => l.status !== 'Cancelled').map((l): Item => ({ id: l.id, src: 'leave', kind: 'Leave', status: l.status, name: n(l.userId), detail: `${l.type} leave, ${l.from} to ${l.to} (${l.days} day): ${l.reason}` })),
      ...this.att.queue().map((r): Item => ({ id: r.id, src: 'reg', kind: 'Regularization', status: r.status, name: n(r.userId), detail: `${r.category} on ${r.date}, ${r.in} to ${r.out}: ${r.reason}` })),
      ...this.exp.queue().filter(c => c.status !== 'Withdrawn').map((c): Item => ({ id: c.id, src: 'exp', kind: 'Expense', status: c.status === 'Reimbursed' ? 'Approved' : c.status, name: n(c.userId), detail: `${c.cat}, ₹${c.amount.toLocaleString('en-IN')} on ${c.date}: ${c.desc}` })),
      ...this.ts.queue().map((t): Item => ({ id: `${t.uid}|${t.week}`, src: 'ts', kind: 'Timesheet', status: t.sheet.status, name: n(t.uid), detail: `Week of ${t.week}: ${total(t.sheet)} hours on ${t.sheet.lines.length} project(s)` }))
    ];
  }
}
