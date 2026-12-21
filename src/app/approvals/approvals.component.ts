import { Component, inject } from '@angular/core';
import { LeaveService } from '../core/leave.service';
import { TenantService } from '../core/tenant.service';

interface Item { id?: string; name: string; kind: string; detail: string; status: string; }

@Component({ selector: 'app-approvals', templateUrl: './approvals.component.html' })
export class ApprovalsComponent {
  private leave = inject(LeaveService); private tenant = inject(TenantService);
  kind = 'All'; kinds = ['All', 'Leave', 'Expense', 'WFH'];
  /** Expense and WFH are still sample rows: there is no request screen for them yet. */
  private samples: Item[] = [
    { name: 'Rahul M', kind: 'WFH', detail: 'Work from home, 14 Dec', status: 'Pending' },
    { name: 'Divya R', kind: 'Expense', detail: 'Client travel ₹ 3,200', status: 'Pending' }
  ];
  items: Item[] = this.load();
  get list() { return this.items.filter(i => this.kind === 'All' || i.kind === this.kind); }
  set(i: Item, s: 'Approved' | 'Rejected') {
    if (!i.id) { i.status = s; return; }
    this.leave.decide(i.id, s);
    this.items = this.load();
  }
  private load(): Item[] {
    return [...this.leave.queue().filter(l => l.status !== 'Cancelled').map(l => ({
      id: l.id, kind: 'Leave', status: l.status, name: this.tenant.user(l.userId)?.name ?? '',
      detail: `${l.type} leave, ${l.from} to ${l.to} (${l.days} day): ${l.reason}`
    })), ...this.samples];
  }
}
