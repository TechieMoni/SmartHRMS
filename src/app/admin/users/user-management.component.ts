import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminDataService, CompanyRecord, ManagedUser, ManagedUserStatus } from '../../core/admin-data.service';
import { AuthService } from '../../core/auth.service';
import { USER_ROLES, UserRole } from '../../core/access-control';

interface UserDraft {
  name: string;
  username: string;
  email: string;
  password: string;
  companyId: string;
  role: UserRole;
  department: string;
  status: ManagedUserStatus;
}

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-management.component.html'
})
export class UserManagementComponent implements OnInit {
  readonly actorRole: UserRole;
  readonly activeCompanyId: string;
  readonly actorEmail: string;
  companies: CompanyRecord[] = [];
  users: ManagedUser[] = [];
  selectedCompanyId = '';
  search = '';
  formOpen = false;
  editingId = '';
  error = '';
  success = '';
  saving = false;
  draft: UserDraft = this.emptyDraft();

  constructor(private data: AdminDataService, private auth: AuthService) {
    this.actorRole = auth.role;
    this.activeCompanyId = auth.tenantId;
    this.actorEmail = auth.currentUser?.email ?? '';
  }

  ngOnInit(): void {
    if (this.auth.currentUser) this.data.ensureCompany(this.auth.currentUser.companyCode);
    const allCompanies = this.data.listCompanies();
    this.companies = this.actorRole === 'Super Admin'
      ? allCompanies
      : allCompanies.filter(company => company.id === this.activeCompanyId);
    this.selectedCompanyId = this.actorRole === 'Super Admin' ? '' : this.activeCompanyId;
    this.refresh();
  }

  get canChooseCompany(): boolean {
    return this.actorRole === 'Super Admin';
  }

  get availableRoles(): UserRole[] {
    return this.actorRole === 'Super Admin'
      ? [...USER_ROLES]
      : USER_ROLES.filter(role => role !== 'Super Admin');
  }

  get filteredUsers(): ManagedUser[] {
    const term = this.search.trim().toLowerCase();
    return this.users.filter(user =>
      !term || `${user.name} ${user.email} ${user.department} ${user.role}`.toLowerCase().includes(term)
    );
  }

  startCreate(): void {
    this.error = '';
    this.success = '';
    this.editingId = '';
    this.draft = this.emptyDraft();
    this.draft.companyId = this.selectedCompanyId || this.activeCompanyId;
    this.formOpen = true;
  }

  edit(user: ManagedUser): void {
    this.error = '';
    this.success = '';
    this.editingId = user.id;
    this.draft = {
      name: user.name,
      username: user.username,
      email: user.email,
      password: '',
      companyId: user.companyId,
      role: user.role,
      department: user.department,
      status: user.status
    };
    this.formOpen = true;
  }

  async save(): Promise<void> {
    this.error = '';
    this.success = '';
    this.saving = true;
    try {
      await this.data.saveUser({
        ...this.draft,
        ...(this.editingId ? { id: this.editingId } : {})
      }, {
        role: this.actorRole,
        companyId: this.activeCompanyId,
        email: this.actorEmail
      });
      this.formOpen = false;
      this.success = this.editingId ? 'User details updated.' : 'User added to the directory.';
      this.refresh();
    } catch (error) {
      this.error = this.errorMessage(error);
    } finally {
      this.saving = false;
    }
  }

  async toggleStatus(user: ManagedUser): Promise<void> {
    this.error = '';
    this.success = '';
    this.saving = true;
    try {
      await this.data.saveUser({
        ...user,
        status: user.status === 'Active' ? 'Inactive' : 'Active'
      }, {
        role: this.actorRole,
        companyId: this.activeCompanyId,
        email: this.actorEmail
      });
      this.success = `${user.name} is now ${user.status === 'Active' ? 'inactive' : 'active'}.`;
      this.refresh();
    } catch (error) {
      this.error = this.errorMessage(error);
    } finally {
      this.saving = false;
    }
  }

  delete(user: ManagedUser): void {
    this.error = '';
    this.success = '';
    try {
      if (this.actorRole !== 'Super Admin' && user.companyId !== this.activeCompanyId) {
        throw new Error('You can only manage users in your own company.');
      }
      this.data.deleteUser(user.id, this.actorEmail);
      this.success = `${user.name} was removed from the directory.`;
      this.refresh();
    } catch (error) {
      this.error = this.errorMessage(error);
    }
  }

  companyName(companyId: string): string {
    return this.companies.find(company => company.id === companyId)?.name ?? companyId;
  }

  cancelForm(): void {
    this.formOpen = false;
    this.error = '';
  }

  refresh(): void {
    const tenantId = this.actorRole === 'Super Admin' ? this.selectedCompanyId : this.activeCompanyId;
    this.users = this.data.listUsers(tenantId || undefined);
  }

  private emptyDraft(): UserDraft {
    return {
      name: '',
      username: '',
      email: '',
      password: '',
      companyId: '',
      role: 'Employee',
      department: '',
      status: 'Active'
    };
  }

  private errorMessage(error: unknown): string {
    return error instanceof Error ? error.message : 'Unable to save user changes.';
  }
}
