import { Injectable, inject } from '@angular/core';
import { AuthService } from './auth.service';
import { TenantService } from './tenant.service';
import { ApiService } from './api.service';

export type TStatus = 'Open' | 'In progress' | 'Resolved' | 'Closed';
export interface TComment { id: string; byId: string; by: string; text: string; at: number; }
export interface Ticket { id: string; displayId?: number; userId: string; cat: string; title: string; desc: string; priority: string; status: TStatus; at: number; updated: number; assignee?: string; comments: TComment[]; by?: string; }
const SLA_HOURS: Record<string, number> = { High: 8, Normal: 24, Low: 72 };

/**
 * Ticket life: Open (waiting for HR) -> In progress (HR is working on it) -> Resolved (HR says it is fixed)
 * -> Closed (the requester confirms). The requester can reopen a Resolved ticket, or withdraw an open one.
 */
@Injectable({ providedIn: 'root' })
export class HelpdeskService {
  private auth = inject(AuthService); private tenant = inject(TenantService); private api = inject(ApiService);
  private cache: Ticket[] = [];
  private get me() { return this.auth.currentUser!; }
  get agent() { return this.auth.can('employees.manage'); }
  agents() { return this.tenant.users(this.auth.companyId).filter(u => u.active && this.tenant.role(u.roleId)?.permissions.includes('employees.manage')); }
  async hydrate() {
    const rows = await this.api.get<any[]>('/helpdesk/tickets').catch(() => []);
    this.cache = (rows ?? []).map(t => this.map(t));
  }
  visible() { return this.cache.filter(t => this.agent || t.userId === this.auth.currentUser?.id); }
  open() { return this.visible().filter(t => this.agent ? t.status === 'Open' || t.status === 'In progress' : t.status !== 'Closed').length; }
  sla(t: Ticket) {
    if (t.status === 'Resolved' || t.status === 'Closed') return 'Done';
    const left = Math.round((t.at + (SLA_HOURS[t.priority] ?? 24) * 3600000 - Date.now()) / 3600000);
    return left < 0 ? 'Overdue' : `${left}h left`;
  }
  async raise(cat: string, title: string, priority: string, desc = '') {
    if (this.auth.isSuper) throw new Error('Super Admin cannot raise tickets.');
    if (title.trim().length < 5) throw new Error('Give the ticket a subject of at least 5 characters.');
    const t = await this.api.post<any>('/helpdesk/tickets', { category: cat, title: title.trim(), body: desc.trim() || title.trim(), priority });
    await this.hydrate();
    return t.id as string;
  }
  async comment(id: string, text: string) {
    const t = this.mine(id); if (t.status === 'Closed') throw new Error('This ticket is closed. Raise a new one.');
    if (text.trim().length < 2) throw new Error('Write a message first.');
    t.comments = [...(t.comments ?? []), { id: Date.now().toString(36), byId: this.me.id, by: this.me.name, text: text.trim(), at: Date.now() }];
    t.updated = Date.now();
  }
  async assign(id: string, uid: string) {
    this.mine(id); if (!this.agent) throw new Error('Only HR and admins can assign tickets.');
    if (uid && !this.agents().some(u => u.id === uid)) throw new Error('Choose someone from HR or admin.');
    const t = this.cache.find(x => x.id === id)!;
    t.assignee = uid || undefined; if (uid && t.status === 'Open') t.status = 'In progress'; t.updated = Date.now();
  }
  async setStatus(id: string, to: TStatus) {
    const t0 = this.mine(id), owner = t0.userId === this.me.id, from = t0.status;
    const agentOk = this.agent && !owner && ((from === 'Open' && (to === 'In progress' || to === 'Resolved')) || (from === 'In progress' && to === 'Resolved') || (from === 'Resolved' && to === 'In progress'));
    const ownerOk = owner && ((from === 'Resolved' && (to === 'Closed' || to === 'Open')) || ((from === 'Open' || from === 'In progress') && to === 'Closed'));
    if (!agentOk && !ownerOk) throw new Error(`You cannot move this ticket from ${from} to ${to}.`);
    if (to === 'Resolved') { await this.api.post(`/helpdesk/tickets/${id}/resolve`); await this.hydrate(); return; }
    t0.status = to; t0.updated = Date.now();
  }
  async resolve(id: string) { await this.setStatus(id, 'Resolved'); }
  private mine(id: string) { const t = this.visible().find(x => x.id === id); if (!t) throw new Error('You cannot access this ticket.'); return t; }
  private map(t: any): Ticket {
    const at = typeof t.at === 'number' ? t.at : Date.parse(t.at ?? t.createdAt ?? '') || Date.now();
    return {
      id: t.id, displayId: t.displayId, userId: t.userId, cat: t.category ?? t.cat ?? 'General', title: t.title, desc: t.body ?? t.desc ?? '',
      priority: t.priority ?? 'Normal', status: t.status, at, updated: t.updated ? (typeof t.updated === 'number' ? t.updated : Date.parse(t.updated) || at) : at,
      assignee: t.assignee, comments: t.comments ?? [], by: t.by
    };
  }
}
