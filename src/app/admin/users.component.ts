import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TenantService } from '../core/tenant.service';
import { AuthService } from '../core/auth.service';
import { User } from '../core/rbac';

@Component({ standalone: true, imports: [CommonModule, FormsModule], templateUrl: './users.component.html' })
export class UsersComponent {
  tenant = inject(TenantService); auth = inject(AuthService);
  open = false; q = ''; filter = ''; error = ''; form = { name: '', email: '', password: '', roleId: 'employee' };
  get users() { return this.tenant.users(this.auth.companyId); }
  get allRoles() { return this.tenant.roles(this.auth.companyId).filter(r => r.id !== 'super'); }
  get activeCount() { return this.users.filter(u => u.active).length; }
  get shown() { return this.users.filter(u => (!this.filter || u.roleId === this.filter) && (u.name + u.email + u.id + (u.displayId ?? '')).toLowerCase().includes(this.q.toLowerCase())); }
  get roles() { return this.tenant.roles(this.auth.companyId).filter(r => r.id !== 'super' && this.auth.covers(r.permissions)); }
  roleName(u: User) { return this.tenant.role(u.roleId)?.name; }
  editable(u: User) { return u.id !== this.auth.currentUser?.id && this.auth.covers(this.tenant.role(u.roleId)?.permissions); }
  async add() {
    if (!this.roles.some(r => r.id === this.form.roleId)) { this.error = 'Choose a role.'; return; }
    try {
      await this.tenant.addUser(this.auth.companyId, this.form);
      this.form = { name: '', email: '', password: '', roleId: 'employee' }; this.error = ''; this.open = false;
    } catch (e: any) { this.error = e.message; }
  }
  async change(u: User, patch: Partial<Pick<User, 'roleId' | 'active' | 'managerId'>>) {
    try { await this.tenant.updateUser(u, patch); } catch (e: any) { this.error = e.message; }
  }
}
