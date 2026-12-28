import { Injectable, inject } from '@angular/core';
import { ActivityService } from './activity.service';
import { AuthService } from './auth.service';
import { NotificationService } from './notification.service';
import { TenantService } from './tenant.service';
import { ApiService } from './api.service';

export type TStatus = 'Open' | 'In progress' | 'Resolved' | 'Closed';
export interface TComment { id: string; byId: string; by: string; text: string; at: number; }
export interface Ticket { id: string; userId: string; cat: string; title: string; desc: string; priority: string; status: TStatus; at: number; updated: number; assignee?: string; comments: TComment[]; by?: string; }
const SLA_HOURS: Record<string, number> = { High: 8, Normal: 24, Low: 72 };

/**
 * Ticket life: Open (waiting for HR) -> In progress (HR is working on it) -> Resolved (HR says it is fixed)
 * -> Closed (the requester confirms). The requester can reopen a Resolved ticket, or withdraw an open one.
 */
@Injectable({ providedIn: 'root' })
export class HelpdeskService {
  private auth = inject(AuthService); private tenant = inject(TenantService); private notes = inject(NotificationService); private api = inject(ApiService);
  private cache: Ticket[] = [];
  get agent() { return this.auth.can('employees.manage'); }
  async hydrate() {
    const rows = await this.api.get<any[]>('/helpdesk/tickets').catch(() => []);
    this.cache = (rows ?? []).map(t => ({ id: t.id, userId: t.userId, cat: t.category ?? t.cat ?? 'General', title: t.title, priority: t.priority ?? 'Normal', status: t.status, at: Date.parse(t.at) }));
  }
  visible() { return this.cache.filter(t => this.agent || t.userId === this.auth.currentUser?.id); }
  open() { return this.visible().filter(t => t.status === 'Open').length; }
  sla(t: Ticket) {
    if (t.status === 'Resolved' || t.status === 'Closed') return 'Done';
    const left = Math.round((t.at + SLA_HOURS[t.priority] * 3600000 - Date.now()) / 3600000);
    return left < 0 ? 'Overdue' : `${left}h left`;
  }
  async raise(cat: string, title: string, priority: string) {
    const t = await this.api.post<any>('/helpdesk/tickets', { category: cat, title, body: title, priority });
    await this.hydrate();
    return t.id;
  }
  async resolve(id: string) { await this.api.post(`/helpdesk/tickets/${id}/resolve`); await this.hydrate(); }
}
