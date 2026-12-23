import { Injectable, inject } from '@angular/core';
import { AuthService } from './auth.service';
import { CompanyStore } from './company-store';
import { NotificationService } from './notification.service';
import { TenantService } from './tenant.service';

export interface Ticket { id: string; userId: string; cat: string; title: string; priority: string; status: 'Open' | 'Resolved'; at: number; by?: string; }
const SLA_HOURS: Record<string, number> = { High: 8, Normal: 24, Low: 72 };

@Injectable({ providedIn: 'root' })
export class HelpdeskService {
  private store = inject(CompanyStore); private auth = inject(AuthService); private tenant = inject(TenantService); private notes = inject(NotificationService);
  private all() { return this.store.read<Ticket[]>('tickets', []); }
  /** Agents (HR and admins) see every ticket; everyone else sees their own. */
  get agent() { return this.auth.can('employees.manage'); }
  visible() { return this.all().filter(t => this.agent || t.userId === this.auth.currentUser?.id); }
  open() { return this.visible().filter(t => t.status === 'Open').length; }
  sla(t: Ticket) {
    if (t.status === 'Resolved') return 'Done';
    const left = Math.round((t.at + SLA_HOURS[t.priority] * 3600000 - Date.now()) / 3600000);
    return left < 0 ? 'Overdue' : `${left}h left`;
  }
  raise(cat: string, title: string, priority: string) {
    if (this.auth.isSuper) throw new Error('Super Admin cannot raise tickets.');
    const id = 'T-' + (101 + this.all().length), me = this.auth.currentUser!;
    this.store.write('tickets', [{ id, userId: me.id, cat, title: title.trim(), priority, status: 'Open', at: Date.now() }, ...this.all()]);
    this.tenant.users(this.auth.companyId).filter(u => u.active && u.id !== me.id && ['admin', 'hr'].includes(u.roleId))
      .forEach(u => this.notes.push(u.id, `${me.name} raised ${id}: ${title.trim().slice(0, 60)}`, '/helpdesk'));
    return id;
  }
  resolve(id: string) {
    const t = this.visible().find(x => x.id === id);
    if (!t || t.status !== 'Open') return;
    this.store.write('tickets', this.all().map(x => x.id === id ? { ...x, status: 'Resolved', by: this.auth.currentUser?.name } : x));
    if (t.userId !== this.auth.currentUser?.id) this.notes.push(t.userId, `Your ticket ${id} was resolved.`, '/helpdesk');
  }
}
