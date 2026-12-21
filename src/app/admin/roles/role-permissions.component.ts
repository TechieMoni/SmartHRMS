import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminDataService, CompanyRecord } from '../../core/admin-data.service';
import { AuthService } from '../../core/auth.service';
import { PERMISSION_CATALOG, PermissionKey, USER_ROLES, UserRole } from '../../core/access-control';
import { PermissionService } from '../../core/permission.service';

@Component({
  selector: 'app-role-permissions',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './role-permissions.component.html'
})
export class RolePermissionsComponent implements OnInit {
  readonly catalog = PERMISSION_CATALOG;
  readonly roles: UserRole[] = [...USER_ROLES];
  readonly actorRole: UserRole;
  readonly activeCompanyId: string;
  companies: CompanyRecord[] = [];
  companyId = '';
  selectedRole: UserRole = 'Employee';
  permissions: PermissionKey[] = [];
  error = '';
  success = '';

  constructor(
    private data: AdminDataService,
    private auth: AuthService,
    private permissionService: PermissionService
  ) {
    this.actorRole = auth.role;
    this.activeCompanyId = auth.tenantId;
  }

  ngOnInit(): void {
    if (this.auth.currentUser) this.data.ensureCompany(this.auth.currentUser.companyCode);
    const allCompanies = this.data.listCompanies();
    this.companies = this.actorRole === 'Super Admin'
      ? allCompanies
      : allCompanies.filter(company => company.id === this.activeCompanyId);
    this.companyId = this.activeCompanyId;
    this.loadRole();
  }

  get isSuperAdminRole(): boolean {
    return this.selectedRole === 'Super Admin';
  }

  get companyName(): string {
    return this.companies.find(company => company.id === this.companyId)?.name ?? this.companyId;
  }

  onRoleChange(role: UserRole): void {
    this.selectedRole = role;
    this.loadRole();
  }

  onCompanyChange(): void {
    this.loadRole();
  }

  hasPermission(permission: PermissionKey): boolean {
    return this.permissions.includes(permission);
  }

  isLocked(permission: PermissionKey): boolean {
    return this.isSuperAdminRole ||
      permission === 'companies' ||
      (permission === 'roles' && this.selectedRole === this.actorRole);
  }

  onPermissionChange(permission: PermissionKey, event: Event): void {
    if (this.isLocked(permission)) return;
    const checked = (event.target as HTMLInputElement).checked;
    this.permissions = checked
      ? [...new Set([...this.permissions, permission])]
      : this.permissions.filter(item => item !== permission);
  }

  save(): void {
    this.error = '';
    this.success = '';
    try {
      this.permissionService.savePermissions(this.companyId, this.selectedRole, this.permissions);
      this.success = `Permissions saved for ${this.selectedRole} in ${this.companyName}.`;
    } catch (error) {
      this.error = error instanceof Error ? error.message : 'Unable to save role permissions.';
    }
  }

  private loadRole(): void {
    this.error = '';
    this.success = '';
    this.permissions = this.permissionService.getPermissions(this.companyId, this.selectedRole);
  }
}
