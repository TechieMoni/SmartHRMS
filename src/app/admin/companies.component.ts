import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TenantService } from '../core/tenant.service';

@Component({ standalone: true, imports: [CommonModule, FormsModule], templateUrl: './companies.component.html' })
export class CompaniesComponent {
  tenant = inject(TenantService);
  open = false; error = ''; name = ''; code = ''; admin = { name: '', email: '', password: '' };
  get activeCount() { return this.tenant.companies.filter(c => c.active).length; }
  get people() { return this.tenant.companies.reduce((n, c) => n + this.tenant.companyUsers(c.id), 0); }
  async add() {
    try {
      await this.tenant.addCompany(this.name, this.code, this.admin);
      location.reload();
    } catch (e: any) { this.error = e.message; }
  }
  async toggle(c: { id: string; active: boolean; code: string; name: string }) {
    await this.tenant.toggleCompany(c as any);
  }
}
