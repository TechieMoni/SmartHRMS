import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminDataService, CompanyRecord, CompanyStatus } from '../../core/admin-data.service';
import { AuthService } from '../../core/auth.service';

interface CompanyDraft {
  name: string;
  code: string;
  industry: string;
  status: CompanyStatus;
}

interface AdminDraft {
  name: string;
  username: string;
  email: string;
  password: string;
}

@Component({
  selector: 'app-companies',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './companies.component.html'
})
export class CompaniesComponent implements OnInit {
  activeCompanyId = '';
  currentCompanyCode = '';
  companies: CompanyRecord[] = [];
  search = '';
  formOpen = false;
  editingId = '';
  error = '';
  success = '';
  saving = false;
  draft: CompanyDraft = this.emptyDraft();
  firstAdmin: AdminDraft = this.emptyAdminDraft();

  constructor(private data: AdminDataService, private auth: AuthService) {}

  ngOnInit(): void {
    const user = this.auth.currentUser;
    if (user) {
      this.activeCompanyId = user!.companyId;
      this.currentCompanyCode = user!.companyCode;
      this.data.ensureCompany(user!.companyCode);
    }
    this.refresh();
  }

  get filteredCompanies(): CompanyRecord[] {
    const term = this.search.trim().toLowerCase();
    return this.companies.filter(company =>
      !term || `${company.name} ${company.code} ${company.industry}`.toLowerCase().includes(term)
    );
  }

  get activeCount(): number {
    return this.companies.filter(company => company.status === 'Active').length;
  }

  startCreate(): void {
    this.error = '';
    this.success = '';
    this.editingId = '';
    this.draft = this.emptyDraft();
    this.firstAdmin = this.emptyAdminDraft();
    this.formOpen = true;
  }

  edit(company: CompanyRecord): void {
    this.error = '';
    this.success = '';
    this.editingId = company.id;
    this.draft = {
      name: company.name,
      code: company.code,
      industry: company.industry,
      status: company.status
    };
    this.firstAdmin = this.emptyAdminDraft();
    this.formOpen = true;
  }

  async save(): Promise<void> {
    this.error = '';
    this.success = '';
    this.saving = true;
    try {
      if (this.editingId) {
        const existing = this.companies.find(company => company.id === this.editingId);
        if (!existing) throw new Error('Company was not found.');
        if (existing.id === this.activeCompanyId && existing.status !== this.draft.status) {
          throw new Error('You cannot suspend the active company workspace.');
        }
        this.data.updateCompany({ ...existing, ...this.draft });
        this.success = 'Company details updated.';
      } else {
        await this.data.createCompanyWithAdmin(this.draft, this.firstAdmin);
        this.success = 'Company workspace and Company Admin account created.';
      }
      this.formOpen = false;
      this.refresh();
    } catch (error) {
      this.error = this.errorMessage(error);
    } finally {
      this.saving = false;
    }
  }

  toggleStatus(company: CompanyRecord): void {
    this.error = '';
    this.success = '';
    try {
      if (company.id === this.activeCompanyId && company.status === 'Active') {
        throw new Error('You cannot suspend the active company workspace.');
      }
      this.data.updateCompany({
        ...company,
        status: company.status === 'Active' ? 'Suspended' : 'Active'
      });
      this.success = `${company.name} is now ${company.status === 'Active' ? 'suspended' : 'active'}.`;
      this.refresh();
    } catch (error) {
      this.error = this.errorMessage(error);
    }
  }

  delete(company: CompanyRecord): void {
    this.error = '';
    this.success = '';
    try {
      this.data.deleteCompany(company.id, this.activeCompanyId);
      this.success = `${company.name} was removed.`;
      this.refresh();
    } catch (error) {
      this.error = this.errorMessage(error);
    }
  }

  cancelForm(): void {
    this.formOpen = false;
    this.error = '';
  }

  private refresh(): void {
    this.companies = this.data.listCompanies();
  }

  private emptyDraft(): CompanyDraft {
    return { name: '', code: '', industry: '', status: 'Active' };
  }

  private emptyAdminDraft(): AdminDraft {
    return { name: '', username: '', email: '', password: '' };
  }

  private errorMessage(error: unknown): string {
    return error instanceof Error ? error.message : 'Unable to save company changes.';
  }
}
