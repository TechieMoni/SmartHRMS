import { Component, HostListener, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { clearFiles } from '../core/files-db';
import { Company } from '../core/rbac';
import { TenantService } from '../core/tenant.service';
import { ToastService } from '../core/toast.service';

@Component({ standalone: true, imports: [CommonModule, FormsModule], templateUrl: './companies.component.html' })
export class CompaniesComponent {
  tenant = inject(TenantService); private toast = inject(ToastService);
  open = false; editing: Company | null = null; deleting: Company | null = null; typed = '';
  error = ''; name = ''; code = ''; admin = { name: '', email: '', password: '' };
  get activeCount() { return this.tenant.companies.filter(c => c.active).length; }
  get people() { return this.tenant.companies.reduce((n, c) => n + this.tenant.users(c.id).length, 0); }
  count(id: string) { const n = this.tenant.users(id).length; return `${n} ${n === 1 ? 'user' : 'users'}`; }

  @HostListener('document:keydown.escape') close() { this.open = false; this.editing = this.deleting = null; this.error = this.typed = this.name = this.code = ''; this.admin = { name: '', email: '', password: '' }; }
  startAdd() { this.close(); this.open = true; }
  startEdit(c: Company) { this.close(); this.editing = c; this.name = c.name; this.code = c.code; }
  startDelete(c: Company) { this.close(); this.deleting = c; }
  private run(fn: () => void, ok: string) { try { fn(); this.close(); this.toast.ok(ok); return true; } catch (e: any) { this.error = e.message; return false; } }
  add() { this.run(() => this.tenant.addCompany(this.name, this.code, this.admin), `${this.name.trim()} added.`); }
  saveEdit() { this.run(() => this.tenant.updateCompany(this.editing!.id, this.name, this.code), 'Company saved.'); }
  confirmDelete() {
    const c = this.deleting!; if (!this.run(() => this.tenant.deleteCompany(c.id, this.typed), `${c.name} deleted.`)) return;
    clearFiles(c.id).catch(() => this.toast.err('The company was deleted, but its uploaded files could not be removed from this browser.'));
  }
}
