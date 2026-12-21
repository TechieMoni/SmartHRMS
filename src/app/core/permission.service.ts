import { Injectable } from '@angular/core';
import { PERMISSION_CATALOG, PermissionKey, ROLE_PERMISSIONS, UserRole } from './access-control';

type RoleOverrides = Record<string, Partial<Record<UserRole, PermissionKey[]>>>;

@Injectable({ providedIn: 'root' })
export class PermissionService {
  private readonly storageKey = 'smart_hrms_role_permissions';
  private readonly permissionKeys = PERMISSION_CATALOG.map(permission => permission.id);

  hasPermission(companyId: string, role: UserRole, permission: string): boolean {
    if (role === 'Super Admin') return true;
    return this.getPermissions(companyId, role).includes(permission as PermissionKey);
  }

  getPermissions(companyId: string, role: UserRole): PermissionKey[] {
    if (role === 'Super Admin') return [...ROLE_PERMISSIONS[role]];
    const saved = this.readOverrides()[companyId]?.[role];
    return saved ? [...saved] : [...ROLE_PERMISSIONS[role]];
  }

  savePermissions(companyId: string, role: UserRole, permissions: string[]): void {
    if (!companyId.trim()) throw new Error('Select a company before changing permissions.');
    if (role === 'Super Admin') throw new Error('The Super Admin role is fixed and cannot be edited.');

    const uniquePermissions = [...new Set(permissions)];
    const invalidPermission = uniquePermissions.find(permission => !this.permissionKeys.includes(permission as PermissionKey));
    if (invalidPermission) throw new Error(`Unknown permission: ${invalidPermission}`);
    if (uniquePermissions.includes('companies')) {
      throw new Error('Only the Super Admin role can manage companies.');
    }

    const overrides = this.readOverrides();
    overrides[companyId] = {
      ...overrides[companyId],
      [role]: uniquePermissions as PermissionKey[]
    };
    localStorage.setItem(this.storageKey, JSON.stringify(overrides));
  }

  clearCompanyPermissions(companyId: string): void {
    const overrides = this.readOverrides();
    delete overrides[companyId];
    localStorage.setItem(this.storageKey, JSON.stringify(overrides));
  }

  private readOverrides(): RoleOverrides {
    const stored = localStorage.getItem(this.storageKey);
    if (!stored) return {};

    let parsed: unknown;
    try {
      parsed = JSON.parse(stored);
    } catch {
      throw new Error('Saved role permissions are invalid. Clear the role permission data and try again.');
    }
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw new Error('Saved role permissions have an invalid format.');
    }
    return parsed as RoleOverrides;
  }
}
