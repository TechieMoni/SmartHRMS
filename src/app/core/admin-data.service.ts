import { Injectable } from '@angular/core';
import { isUserRole, UserRole } from './access-control';
import { PermissionService } from './permission.service';

export type CompanyStatus = 'Active' | 'Suspended';
export type ManagedUserStatus = 'Active' | 'Inactive';

export interface CompanyRecord {
  id: string;
  name: string;
  code: string;
  industry: string;
  status: CompanyStatus;
  createdAt: string;
}

export interface ManagedUser {
  id: string;
  name: string;
  username: string;
  email: string;
  companyId: string;
  role: UserRole;
  department: string;
  status: ManagedUserStatus;
}

export interface LoginIdentity {
  name: string;
  email: string;
  role: UserRole;
}

interface StoredUser extends ManagedUser {
  passwordSalt: string;
  passwordHash: string;
}

interface PasswordCredential {
  username: string;
  passwordSalt: string;
  passwordHash: string;
}

interface DemoRoleAccount {
  name: string;
  username: string;
  email: string;
  password: string;
  role: UserRole;
  department: string;
}

@Injectable({ providedIn: 'root' })
export class AdminDataService {
  private readonly companiesKey = 'smart_hrms_companies';
  private readonly usersKey = 'smart_hrms_managed_users';
  private readonly platformCredentialKey = 'smart_hrms_platform_credential';
  private readonly demoSeedKey = 'smart_hrms_demo_accounts_seeded_v1';
  private readonly demoCompanyCode = 'acme-india';
  private readonly platformAdmin: DemoRoleAccount = {
    name: 'Smart HRMS Super Admin',
    username: 'superadmin',
    email: 'superadmin@smarthrms.local',
    password: 'SuperAdmin@123',
    role: 'Super Admin',
    department: 'Platform'
  };
  private readonly demoCompanyAccounts: DemoRoleAccount[] = [
    { name: 'Company Administrator', username: 'companyadmin', email: 'companyadmin@acme.local', password: 'CompanyAdmin@123', role: 'Company Admin', department: 'Administration' },
    { name: 'HR Manager', username: 'hrmanager', email: 'hrmanager@acme.local', password: 'HRManager@123', role: 'HR Manager', department: 'People' },
    { name: 'Team Manager', username: 'manager', email: 'manager@acme.local', password: 'Manager@123', role: 'Manager', department: 'Engineering' },
    { name: 'Demo Employee', username: 'employee', email: 'employee@acme.local', password: 'Employee@123', role: 'Employee', department: 'Engineering' }
  ];

  constructor(private permissions: PermissionService) {}

  listCompanies(): CompanyRecord[] {
    return this.read<CompanyRecord>(this.companiesKey).sort((a, b) => a.name.localeCompare(b.name));
  }

  ensureCompany(companyCode: string): CompanyRecord {
    const code = this.normalizeCode(companyCode);
    if (!code) throw new Error('A company code is required.');
    const existing = this.listCompanies().find(company => company.id === code);
    if (existing) return existing;

    const name = code.split('-').map(part => part.charAt(0).toUpperCase() + part.slice(1)).join(' ');
    return this.createCompany({ name, code, industry: 'Not specified', status: 'Active' });
  }

  createCompany(input: Pick<CompanyRecord, 'name' | 'code' | 'industry' | 'status'>): CompanyRecord {
    const companies = this.listCompanies();
    const company = this.buildCompany(input, companies);
    this.write(this.companiesKey, [...companies, company]);
    return company;
  }

  async createCompanyWithAdmin(
    input: Pick<CompanyRecord, 'name' | 'code' | 'industry' | 'status'>,
    admin: { name: string; username: string; email: string; password: string }
  ): Promise<CompanyRecord> {
    const companies = this.listCompanies();
    const company = this.buildCompany(input, companies);
    if (company.status !== 'Active') throw new Error('A new company must be active to create its first administrator.');

    const users = this.read<StoredUser>(this.usersKey);
    const adminUser = this.buildUser({
      name: admin.name,
      username: admin.username,
      email: admin.email,
      companyId: company.id,
      role: 'Company Admin',
      department: 'Administration',
      status: 'Active',
      password: admin.password
    }, undefined, users, undefined, company);
    const storedAdmin = await this.withPassword(adminUser, admin.password);

    this.write(this.companiesKey, [...companies, company]);
    try {
      this.write(this.usersKey, [...users, storedAdmin]);
    } catch (error) {
      this.write(this.companiesKey, companies);
      throw error;
    }
    return company;
  }

  updateCompany(company: CompanyRecord): void {
    const companies = this.listCompanies();
    const index = companies.findIndex(item => item.id === company.id);
    if (index < 0) throw new Error('Company was not found.');
    if (!company.name.trim()) throw new Error('Company name is required.');
    companies[index] = {
      ...companies[index],
      name: company.name.trim(),
      industry: company.industry.trim() || 'Not specified',
      status: company.status
    };
    this.write(this.companiesKey, companies);
  }

  deleteCompany(companyId: string, activeCompanyId: string): void {
    if (companyId === activeCompanyId) throw new Error('You cannot delete the active company workspace.');
    const companies = this.listCompanies();
    if (companies.length <= 1) throw new Error('At least one company workspace must remain.');
    if (this.listUsers(companyId).length) throw new Error('This company still has users. Remove or reassign them first.');
    if (!companies.some(company => company.id === companyId)) throw new Error('Company was not found.');
    this.write(this.companiesKey, companies.filter(company => company.id !== companyId));
    this.permissions.clearCompanyPermissions(companyId);
  }

  listUsers(companyId?: string): ManagedUser[] {
    return this.read<StoredUser>(this.usersKey)
      .filter(user => !companyId || user.companyId === companyId)
      .map(({ passwordSalt: _salt, passwordHash: _hash, ...user }) => user)
      .sort((a, b) => a.name.localeCompare(b.name));
  }

  async saveUser(
    input: Omit<ManagedUser, 'id'> & { id?: string; password?: string },
    actor: { role: UserRole; companyId: string; email: string }
  ): Promise<ManagedUser> {
    const users = this.read<StoredUser>(this.usersKey);
    const existing = input.id ? users.find(user => user.id === input.id) : undefined;
    const user = this.buildUser(input, actor, users, existing);
    const password = input.password ?? '';
    if (!existing && !password) throw new Error('Set an initial password for this user.');
    const saved = password ? await this.withPassword(user, password) : { ...user, passwordSalt: existing!.passwordSalt, passwordHash: existing!.passwordHash };
    this.write(this.usersKey, existing
      ? users.map(item => item.id === saved.id ? saved : item)
      : [...users, saved]);
    const { passwordSalt: _salt, passwordHash: _hash, ...publicUser } = saved;
    return publicUser;
  }

  deleteUser(userId: string, actorEmail: string): void {
    const users = this.read<StoredUser>(this.usersKey);
    const user = users.find(item => item.id === userId);
    if (!user) throw new Error('User was not found.');
    if (user.email.toLowerCase() === actorEmail.toLowerCase()) throw new Error('You cannot delete your own account.');
    this.write(this.usersKey, users.filter(item => item.id !== userId));
  }

  async authenticateUser(companyCode: string, username: string, password: string): Promise<LoginIdentity | null> {
    await this.ensureDemoAccounts();
    const companyId = this.normalizeCode(companyCode);
    const company = this.listCompanies().find(item => item.id === companyId);
    if (!company) return null;

    const platformCredential = this.readPlatformCredential();
    if (username.trim().toLowerCase() === platformCredential.username.toLowerCase() &&
        await this.verifyPassword(password, platformCredential)) {
      return {
        name: this.platformAdmin.name,
        email: this.platformAdmin.email,
        role: 'Super Admin'
      };
    }

    if (company.status !== 'Active') return null;
    const user = this.read<StoredUser>(this.usersKey).find(item =>
      item.companyId === companyId && item.username.toLowerCase() === username.trim().toLowerCase()
    );
    if (!user || user.status !== 'Active' || !await this.verifyPassword(password, user)) return null;
    return { name: user.name, email: user.email, role: user.role };
  }

  async ensureDemoAccounts(): Promise<void> {
    if (localStorage.getItem(this.demoSeedKey) === 'true') return;

    this.ensureCompany(this.demoCompanyCode);
    const users = this.read<StoredUser>(this.usersKey);
    const newAccounts = this.demoCompanyAccounts.filter(account =>
      !users.some(user =>
        user.companyId === this.demoCompanyCode &&
        typeof user.username === 'string' &&
        user.username.toLowerCase() === account.username.toLowerCase()
      )
    );
    const storedAccounts = await Promise.all(newAccounts.map(async account => {
      const user = this.buildUser({
        name: account.name,
        username: account.username,
        email: account.email,
        companyId: this.demoCompanyCode,
        role: account.role,
        department: account.department,
        status: 'Active',
        password: account.password
      }, undefined, users);
      return this.withPassword(user, account.password);
    }));

    const existingPlatform = localStorage.getItem(this.platformCredentialKey);
    const platform = existingPlatform
      ? null
      : await this.hashCredential(this.platformAdmin.username, this.platformAdmin.password);
    if (storedAccounts.length) this.write(this.usersKey, [...users, ...storedAccounts]);
    if (platform) localStorage.setItem(this.platformCredentialKey, JSON.stringify(platform));
    localStorage.setItem(this.demoSeedKey, 'true');
  }

  private buildCompany(
    input: Pick<CompanyRecord, 'name' | 'code' | 'industry' | 'status'>,
    companies: CompanyRecord[]
  ): CompanyRecord {
    const name = input.name.trim();
    const code = this.normalizeCode(input.code);
    if (!name) throw new Error('Company name is required.');
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(code)) throw new Error('Use lowercase letters, numbers, and hyphens for the company code.');
    if (companies.some(company => company.id === code)) throw new Error('That company code is already in use.');
    return {
      id: code,
      name,
      code,
      industry: input.industry.trim() || 'Not specified',
      status: input.status,
      createdAt: new Date().toISOString()
    };
  }

  private buildUser(
    input: Omit<ManagedUser, 'id'> & { id?: string; password?: string },
    actor: { role: UserRole; companyId: string; email: string } | undefined,
    users: StoredUser[],
    existing?: StoredUser,
    provisionalCompany?: CompanyRecord
  ): ManagedUser {
    if (!input.name.trim()) throw new Error('Name is required.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) throw new Error('Enter a valid work email.');
    const username = input.username.trim().toLowerCase();
    if (!/^[a-z0-9._-]{3,30}$/.test(username)) throw new Error('Username must be 3–30 characters using letters, numbers, dot, underscore, or hyphen.');
    if (input.password && input.password.length < 8) throw new Error('Password must contain at least 8 characters.');
    if (actor && actor.role !== 'Super Admin' && input.companyId !== actor.companyId) {
      throw new Error('You can only manage users in your own company.');
    }
    if (!isUserRole(input.role)) throw new Error('Select a valid role.');
    if (input.role === 'Super Admin' && actor?.role !== 'Super Admin') {
      throw new Error('Only a Super Admin can assign the Super Admin role.');
    }

    const company = this.listCompanies().find(item => item.id === input.companyId) ??
      (provisionalCompany?.id === input.companyId ? provisionalCompany : undefined);
    if (!company) throw new Error('Select a company that exists in the company directory.');
    if (company.status === 'Suspended' && input.status === 'Active') {
      throw new Error('Users cannot be active in a suspended company workspace.');
    }
    const normalizedEmail = input.email.trim().toLowerCase();
    const duplicate = users.find(user =>
      user.companyId === input.companyId &&
      user.id !== existing?.id &&
      (user.email.toLowerCase() === normalizedEmail || user.username.toLowerCase() === username)
    );
    if (duplicate) throw new Error('That username or email already exists in this company.');
    if (existing && actor && existing.email.toLowerCase() === actor.email.toLowerCase() &&
        (input.role !== existing.role || input.status !== existing.status || input.companyId !== existing.companyId)) {
      throw new Error('You cannot change your own role, status, or company assignment.');
    }
    if (input.id && !existing) throw new Error('User was not found.');
    return {
      id: existing?.id ?? this.createId('user'),
      name: input.name.trim(),
      username,
      email: normalizedEmail,
      companyId: input.companyId,
      role: input.role,
      department: input.department.trim(),
      status: input.status
    };
  }

  private async withPassword(user: ManagedUser, password: string): Promise<StoredUser> {
    const credential = await this.hashCredential(user.username, password);
    return { ...user, passwordSalt: credential.passwordSalt, passwordHash: credential.passwordHash };
  }

  private async hashCredential(username: string, password: string): Promise<PasswordCredential> {
    if (!globalThis.crypto?.subtle) throw new Error('Secure password hashing is unavailable in this browser context.');
    const saltBytes = crypto.getRandomValues(new Uint8Array(16));
    const passwordHash = await this.derivePasswordHash(password, saltBytes);
    return {
      username,
      passwordSalt: this.encodeBase64(saltBytes),
      passwordHash
    };
  }

  private async verifyPassword(password: string, credential: PasswordCredential): Promise<boolean> {
    if (!password || !credential.passwordSalt || !credential.passwordHash) return false;
    const salt = this.decodeBase64(credential.passwordSalt);
    const calculated = await this.derivePasswordHash(password, salt);
    if (calculated.length !== credential.passwordHash.length) return false;
    let difference = 0;
    for (let index = 0; index < calculated.length; index++) {
      difference |= calculated.charCodeAt(index) ^ credential.passwordHash.charCodeAt(index);
    }
    return difference === 0;
  }

  private async derivePasswordHash(password: string, salt: Uint8Array): Promise<string> {
    const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits(
      { name: 'PBKDF2', salt, iterations: 120000, hash: 'SHA-256' },
      key,
      256
    );
    return Array.from(new Uint8Array(bits), byte => byte.toString(16).padStart(2, '0')).join('');
  }

  private encodeBase64(bytes: Uint8Array): string {
    return btoa(Array.from(bytes, byte => String.fromCharCode(byte)).join(''));
  }

  private decodeBase64(value: string): Uint8Array {
    return Uint8Array.from(atob(value), character => character.charCodeAt(0));
  }

  private readPlatformCredential(): PasswordCredential {
    const stored = localStorage.getItem(this.platformCredentialKey);
    if (!stored) throw new Error('The platform demo account is not initialized. Reload and try again.');
    try {
      return JSON.parse(stored) as PasswordCredential;
    } catch {
      throw new Error('Saved platform credentials are invalid. Clear the damaged local demo data and try again.');
    }
  }

  private read<T>(key: string): T[] {
    const stored = localStorage.getItem(key);
    if (!stored) return [];
    try {
      const parsed: unknown = JSON.parse(stored);
      if (!Array.isArray(parsed)) throw new Error('Expected a list.');
      return parsed as T[];
    } catch {
      throw new Error(`Saved data for ${key} is invalid. Clear the damaged local demo data and try again.`);
    }
  }

  private write<T>(key: string, value: T[]): void {
    localStorage.setItem(key, JSON.stringify(value));
  }

  private normalizeCode(code: string): string {
    return code.trim().toLowerCase();
  }

  private createId(prefix: string): string {
    return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  }
}
