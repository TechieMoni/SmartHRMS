import { Injectable, inject } from '@angular/core';
import { AuthService } from './auth.service';
import { CompanyStore } from './company-store';
import { TenantService } from './tenant.service';

@Injectable({ providedIn: 'root' })
export class OrganizationService {
  private auth = inject(AuthService);
  private store = inject(CompanyStore);
  private tenant = inject(TenantService);

  departments(): string[] {
    const assigned = this.tenant.users(this.auth.companyId).map(u => u.dept ?? '').filter(Boolean);
    return this.catalog('organization_departments', assigned);
  }

  designations(): string[] {
    const assigned = this.tenant.users(this.auth.companyId).map(u => u.title ?? '').filter(Boolean);
    return this.catalog('organization_designations', assigned);
  }

  addDepartment(value: string) { this.add('organization_departments', this.departments(), value); }
  addDesignation(value: string) { this.add('organization_designations', this.designations(), value); }

  renameDepartment(current: string, value: string) {
    this.rename('organization_departments', this.departments(), current, value, 'dept');
  }

  renameDesignation(current: string, value: string) {
    this.rename('organization_designations', this.designations(), current, value, 'title');
  }

  removeDepartment(value: string) {
    this.requireManage();
    if (this.tenant.users(this.auth.companyId).some(u => u.dept === value)) throw new Error('Move employees to another department before removing this one.');
    this.store.write('organization_departments', this.departments().filter(item => item !== value));
  }

  removeDesignation(value: string) {
    this.requireManage();
    if (this.tenant.users(this.auth.companyId).some(u => u.title === value)) throw new Error('Update employees’ job titles before removing this designation.');
    this.store.write('organization_designations', this.designations().filter(item => item !== value));
  }

  private catalog(key: string, assigned: string[]): string[] {
    const stored = this.store.read<string[] | null>(key, null);
    const values = [...(stored ?? []), ...assigned];
    return [...new Set(values.map(value => value.trim()).filter(Boolean))].sort((a, b) => a.localeCompare(b));
  }

  private add(key: string, current: string[], value: string) {
    this.requireManage();
    const name = value.trim();
    if (!name) throw new Error('Enter a name.');
    if (current.some(item => item.toLowerCase() === name.toLowerCase())) throw new Error('That name already exists.');
    this.store.write(key, [...current, name].sort((a, b) => a.localeCompare(b)));
  }

  private rename(key: string, items: string[], current: string, value: string, field: 'dept' | 'title') {
    this.requireManage();
    const name = value.trim();
    if (!name) throw new Error('Enter a name.');
    if (!items.includes(current)) throw new Error('This item no longer exists. Refresh and try again.');
    if (items.some(item => item !== current && item.toLowerCase() === name.toLowerCase())) throw new Error('That name already exists.');
    if (name === current) return;
    this.tenant.renameEmployeeField(field, current, name);
    this.store.write(key, items.map(item => item === current ? name : item).sort((a, b) => a.localeCompare(b)));
  }

  private requireManage() {
    if (!this.auth.can('organization')) throw new Error('Your role does not allow this.');
  }
}
