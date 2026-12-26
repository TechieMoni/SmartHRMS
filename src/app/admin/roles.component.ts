import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TenantService } from '../core/tenant.service';
import { AuthService } from '../core/auth.service';
import { ACTIONS, ALWAYS, MENU, Role } from '../core/rbac';

@Component({ standalone: true, imports: [CommonModule, FormsModule], templateUrl: './roles.component.html' })
export class RolesComponent {
  tenant = inject(TenantService); auth = inject(AuthService);
  always = ALWAYS; error = '';
  menu = [...MENU, ...ACTIONS].filter(m => m.key !== 'companies' && this.auth.can(m.key));
  source = ''; id: string | null = null; name = ''; selected = new Set<string>(ALWAYS);
  groups = [...new Set(this.menu.map(m => 'group' in m ? m.group : 'Actions'))].map(name => ({ name, items: this.menu.filter(m => ('group' in m ? m.group : 'Actions') === name) }));
  count(r: Role) { return this.tenant.users(this.auth.companyId).filter(u => u.roleId === r.id).length; }
  get roles() { return this.tenant.roles(this.auth.companyId).filter(r => r.id !== 'super'); }
  custom(r: Role) { return r.companyId !== null && this.auth.covers(r.permissions); }
  pick(r?: Role) {
    this.error = ''; this.source = r?.id ?? '';
    this.id = r && this.custom(r) ? r.id : null;
    this.name = r ? (this.id ? r.name : r.name + ' copy') : '';
    this.selected = new Set((r?.permissions ?? ALWAYS).filter(k => this.auth.can(k)));
  }
  toggle(k: string) { this.selected.has(k) ? this.selected.delete(k) : this.selected.add(k); }
  async save() {
    try { await this.tenant.saveRole(this.auth.companyId, this.id, this.name, [...this.selected]); this.pick(); }
    catch (e: any) { this.error = e.message; }
  }
  async remove(r: Role) {
    try { await this.tenant.deleteRole(r); this.pick(); } catch (e: any) { this.error = e.message; }
  }
}
