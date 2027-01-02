import { Injectable, inject } from '@angular/core';
import { ActivityService } from './activity.service';
import { AuthService } from './auth.service';
import { CompanyStore } from './company-store';
import { NotificationService } from './notification.service';
import { TenantService } from './tenant.service';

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
  private store = inject(CompanyStore); private activity = inject(ActivityService); private auth = inject(AuthService); private tenant = inject(TenantService); private notes = inject(NotificationService);
  private get me() { return this.auth.currentUser!; }
  private all(): Ticket[] { return this.store.read<Partial<Ticket>[]>('tickets', []).map(t => ({ desc: '', comments: [], updated: t.at ?? 0, ...t }) as Ticket); }
  private save(l: Ticket[]) { this.store.write('tickets', l); }
  /** HR and admins work the queue. */
  get agent() { return this.auth.can('employees.manage'); }
  agents() { return this.tenant.users(this.auth.companyId).filter(u => u.active && this.tenant.role(u.roleId)?.permissions.includes('employees.manage')); }
  visible() { return this.all().filter(t => this.agent || t.userId === this.me.id); }
  /** Badge count: work waiting for agents, or tickets still open for a requester. */
  open() { return this.visible().filter(t => this.agent ? t.status === 'Open' || t.status === 'In progress' : t.status !== 'Closed').length; }
  sla(t: Ticket) {
    if (t.status === 'Resolved' || t.status === 'Closed') return 'Done';
    const left = Math.round((t.at + SLA_HOURS[t.priority] * 3600000 - Date.now()) / 3600000);
    return left < 0 ? 'Overdue' : `${left}h left`;
  }
  private change(id: string, fn: (t: Ticket) => void) { const l = this.all(), t = l.find(x => x.id === id); if (!t) throw new Error('Ticket not found.'); fn(t); t.updated = Date.now(); this.save(l); return t; }
  private event(t: Ticket, text: string) { t.comments.push({ id: this.store.id(), byId: 'system', by: 'System', text, at: Date.now() }); }
  private tell(uid: string | undefined, text: string) { if (uid && uid !== this.me.id) this.notes.push(uid, text, '/helpdesk'); }
  private mine(id: string) { const t = this.visible().find(x => x.id === id); if (!t) throw new Error('You cannot access this ticket.'); return t; }

  raise(cat: string, title: string, priority: string, desc = '') {
    if (this.auth.isSuper) throw new Error('Super Admin cannot raise tickets.');
    if (title.trim().length < 5) throw new Error('Give the ticket a subject of at least 5 characters.');
    const id = 'T-' + (101 + this.all().length), now = Date.now();
    this.save([{ id, userId: this.me.id, cat, title: title.trim(), desc: desc.trim(), priority, status: 'Open', at: now, updated: now, comments: [] }, ...this.all()]);
    this.activity.log(this.me.id, 'ticket', 'Ticket raised', `${id}: ${title.trim().slice(0, 60)}`);
    this.agents().filter(u => u.id !== this.me.id).forEach(u => this.notes.push(u.id, `${this.me.name} raised ${id}: ${title.trim().slice(0, 60)}`, '/helpdesk'));
    return id;
  }
  comment(id: string, text: string) {
    const t0 = this.mine(id); if (t0.status === 'Closed') throw new Error('This ticket is closed. Raise a new one.');
    if (text.trim().length < 2) throw new Error('Write a message first.');
    const owner = t0.userId === this.me.id;
    const t = this.change(id, x => {
      x.comments.push({ id: this.store.id(), byId: this.me.id, by: this.me.name, text: text.trim(), at: Date.now() });
      if (!owner && x.status === 'Open') { x.status = 'In progress'; x.assignee ??= this.me.id; }
      if (owner && x.status === 'Resolved') { x.status = 'Open'; this.event(x, 'Reopened because the requester replied.'); }
    });
    this.tell(owner ? t.assignee : t.userId, `New message on ${id}.`);
    if (owner && !t.assignee) this.agents().forEach(u => this.tell(u.id, `New message on ${id}.`));
  }
  assign(id: string, uid: string) {
    this.mine(id); if (!this.agent) throw new Error('Only HR and admins can assign tickets.');
    if (uid && !this.agents().some(u => u.id === uid)) throw new Error('Choose someone from HR or admin.');
    const t = this.change(id, x => { x.assignee = uid || undefined; if (uid && x.status === 'Open') x.status = 'In progress'; this.event(x, uid ? `Assigned to ${this.tenant.user(uid)?.name}.` : 'Unassigned.'); });
    this.tell(uid, `${id} was assigned to you.`); this.tell(t.userId, `${id} is being handled by ${this.tenant.user(uid)?.name ?? 'HR'}.`);
  }
  setStatus(id: string, to: TStatus) {
    const t0 = this.mine(id), owner = t0.userId === this.me.id, from = t0.status;
    const agentOk = this.agent && !owner && ((from === 'Open' && (to === 'In progress' || to === 'Resolved')) || (from === 'In progress' && to === 'Resolved') || (from === 'Resolved' && to === 'In progress'));
    const ownerOk = owner && ((from === 'Resolved' && (to === 'Closed' || to === 'Open')) || ((from === 'Open' || from === 'In progress') && to === 'Closed'));
    if (!agentOk && !ownerOk) throw new Error(`You cannot move this ticket from ${from} to ${to}.`);
    const t = this.change(id, x => {
      x.status = to; if (!owner && to !== 'Open') { x.assignee ??= this.me.id; x.by = this.me.name; }
      this.event(x, to === 'Closed' ? (from === 'Resolved' ? 'Requester confirmed the fix. Ticket closed.' : 'Requester withdrew the ticket.') : to === 'Open' ? 'Requester says it is not fixed. Reopened.' : `${this.me.name} set the status to ${to}.`);
    });
    this.activity.log(t.userId, 'ticket', `Ticket ${to === 'Closed' ? 'closed' : to === 'Open' ? 'reopened' : to.toLowerCase()}`, `${id}: ${t.title.slice(0, 50)}`);
    this.tell(owner ? t.assignee : t.userId, to === 'Resolved' ? `${id} was resolved. Please confirm it is fixed.` : `${id} is now ${to}.`);
  }
  resolve(id: string) { this.setStatus(id, 'Resolved'); }
}
