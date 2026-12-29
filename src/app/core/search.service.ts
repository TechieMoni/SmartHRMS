import { Injectable, inject } from '@angular/core';
import { AuthService } from './auth.service';
import { CompanyStore } from './company-store';
import { HelpdeskService } from './helpdesk.service';
import { MENU } from './rbac';
import { TenantService } from './tenant.service';

export interface Hit { group: 'Pages' | 'People' | 'Tickets' | 'Documents' | 'Announcements'; title: string; sub: string; link: string; q?: Record<string, string>; }

/** Header search. Only returns what the signed-in role is allowed to open. */
@Injectable({ providedIn: 'root' })
export class SearchService {
  private auth = inject(AuthService); private tenant = inject(TenantService); private store = inject(CompanyStore); private help = inject(HelpdeskService);
  run(raw: string): Hit[] {
    const q = raw.trim().toLowerCase(); if (!q) return [];
    const has = (...v: (string | undefined)[]) => v.join(' ').toLowerCase().includes(q), me = this.auth.currentUser?.id, out: Hit[] = [];
    out.push(...MENU.filter(m => this.auth.can(m.key) && has(m.label, m.group)).slice(0, 5).map((m): Hit => ({ group: 'Pages', title: m.label, sub: m.group, link: '/' + m.key })));
    const canEmp = this.auth.can('employees'), people = canEmp ? this.tenant.scope() : this.tenant.users(this.auth.companyId).filter(u => u.active && u.id !== me);
    out.push(...people.filter(u => has(u.name, u.email, u.title, u.dept, u.id, u.displayId != null ? String(u.displayId) : undefined, u.employeeCode)).slice(0, 5).map((u): Hit => ({ group: 'People', title: u.name, sub: '#' + (u.displayId ?? u.id) + ' · ' + (u.title || this.tenant.role(u.roleId)?.name || ''), link: canEmp ? '/employees' : '/organization', q: { q: u.name } })));
    if (this.auth.can('helpdesk')) out.push(...this.help.visible().filter(t => has(t.id, t.displayId != null ? String(t.displayId) : undefined, t.title, t.cat)).slice(0, 5).map((t): Hit => ({ group: 'Tickets', title: `${t.displayId ?? t.id}: ${t.title}`, sub: t.status, link: '/helpdesk', q: { ticket: t.id } })));
    if (this.auth.can('documents')) out.push(...this.store.read<{ name: string; folder: string; ownerId: string }[]>('docs', []).filter(d => (d.ownerId === me || d.folder === 'Company policies' || this.auth.can('employees.manage')) && has(d.name, d.folder)).slice(0, 5).map((d): Hit => ({ group: 'Documents', title: d.name, sub: d.folder, link: '/documents', q: { q: d.name } })));
    if (this.auth.can('announcements')) out.push(...this.store.read<{ text: string; by: string }[]>('posts', []).filter(p => has(p.text, p.by)).slice(0, 3).map((p): Hit => ({ group: 'Announcements', title: p.text.slice(0, 60), sub: p.by, link: '/announcements' })));
    return out;
  }
}
