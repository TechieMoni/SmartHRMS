import { Injectable, Injector, inject } from '@angular/core';
import { AuthService } from './auth.service';
import { AuditService } from './audit.service';
import { ActivityService } from './activity.service';
import { OrgService } from './org.service';
import { validBirthday } from './birthday';
import { Company, Role, SYSTEM_ROLES, User } from './rbac';
import { ApiService } from './api.service';

@Injectable({ providedIn: 'root' })
export class TenantService {
  private injector = inject(Injector);
  private api = inject(ApiService);
  private companiesCache: Company[] = [];
  private usersCache: User[] = [];
  private rolesCache: Role[] = [];
  private get auth() { return this.injector.get(AuthService); }
  private allow(ok: boolean) { if (!ok) throw new Error('Your role does not allow this.'); }
  scope(): User[] {
    const me = this.auth.currentUser?.id;
    return this.users(this.auth.companyId).filter(u => u.id !== me && (this.auth.can('employees.all') || u.managerId === me));
  }
  private log(a: string, d = '') { this.injector.get(AuditService).log(a, d); }
  private manages(u: User) { return u.companyId === this.auth.companyId && this.auth.covers(this.role(u.roleId)?.permissions); }

  get companies() { return this.companiesCache; }
  user(id: string) { return this.usersCache.find(u => u.id === id || String(u.displayId) === id); }
  users(companyId: string) { return this.usersCache.filter(u => u.companyId === companyId); }
  companyUsers(companyId: string) {
    const listed = this.users(companyId).length;
    if (listed) return listed;
    return this.companiesCache.find(c => c.id === companyId)?.userCount ?? 0;
  }
  roles(companyId: string) { return [...SYSTEM_ROLES, ...this.rolesCache.filter(r => r.companyId === companyId)]; }
  role(id: string) { return [...SYSTEM_ROLES, ...this.rolesCache].find(r => r.id === id); }

  async hydrate() {
    const companies = await this.api.get<any[]>('/companies').catch(() => []);
    this.companiesCache = (companies ?? []).map(c => ({ id: c.id, displayId: c.displayId, code: c.code, name: c.name, active: c.active, userCount: c.userCount }));
    if (!this.auth.companyId) return;
    const [users, roles, employees] = await Promise.all([
      this.api.get<any[]>('/users').catch(() => []),
      this.api.get<any[]>('/roles').catch(() => []),
      this.api.get<any[]>('/employees').catch(() => this.api.get<any[]>('/chat/directory').catch(() => []))
    ]);
    const byId = new Map<string, any>();
    [...(users ?? []), ...(employees ?? [])].forEach(u => byId.set(u.id, { ...(byId.get(u.id) ?? {}), ...u }));
    this.usersCache = [...byId.values()].map(u => this.toUser(u));
    this.rolesCache = (roles ?? []).filter((r: any) => r.companyId).map((r: any) => ({ id: r.id, name: r.name, companyId: r.companyId, permissions: r.permissions ?? [] }));
    await this.injector.get(OrgService).hydrate();
  }

  find(_code: string, _email: string, _password: string): User | undefined { return undefined; }

  async addCompany(name: string, code: string, admin: { name: string; email: string; password: string }) {
    this.allow(this.auth.can('companies'));
    await this.api.post('/companies', { name, code, admin });
    await this.hydrate();
    this.log('Company added', name.trim());
  }
  async toggleCompany(c: Company) {
    this.allow(this.auth.can('companies'));
    await this.api.patch(`/companies/${c.id}/status`, { active: !c.active });
    await this.hydrate();
  }

  async addUser(companyId: string, u: { name: string; email: string; password: string; roleId: string } & Partial<User>) {
    this.allow(this.auth.can('users') && (companyId === this.auth.companyId || this.auth.can('companies')) && u.roleId !== 'super' && this.auth.covers(this.role(u.roleId)?.permissions));
    await this.api.post('/employees', u);
    await this.hydrate();
  }
  async updateUser(u: User, change: Partial<Pick<User, 'roleId' | 'active' | 'managerId'>>) {
    this.allow(this.auth.can('users') && this.manages(u) && u.id !== this.auth.currentUser?.id && change.roleId !== 'super' && (!change.roleId || this.auth.covers(this.role(change.roleId)?.permissions)));
    await this.api.patch(`/users/${u.id}`, change);
    await this.hydrate();
  }

  async updateEmployee(id: string, change: Partial<Pick<User, 'name' | 'title' | 'dept' | 'phone' | 'joinDate' | 'birthday' | 'managerId' | 'status' | 'tasks' | 'exit'>>) {
    const u = this.user(id);
    this.allow(!!u && this.auth.can('employees.manage') && this.manages(u!));
    if (change.birthday && !validBirthday(change.birthday)) throw new Error('Choose a valid day and month for the birthday.');
    if (change.exit && !u?.exit) await this.api.post(`/employees/${id}/offboarding`, { reason: change.exit.reason, lastDay: change.exit.lastDay });
    else if (change.exit?.tasks) await this.api.put(`/employees/${id}/offboarding-tasks`, change.exit.tasks);
    else if (change.exit === undefined && u?.exit) await this.api.post(`/employees/${id}/offboarding/cancel`);
    else if (change.tasks) await this.api.put(`/employees/${id}/onboarding-tasks`, change.tasks);
    else if (change.status) await this.api.patch(`/employees/${id}/status`, { status: change.status });
    else await this.api.put(`/employees/${id}`, change);
    await this.hydrate();
  }

  async updateSelf(change: Pick<User, 'phone' | 'location' | 'bio' | 'birthday'>) {
    if (change.birthday && !validBirthday(change.birthday)) throw new Error('Choose a valid day and month for the birthday.');
    await this.api.put('/profile', change);
    await this.hydrate();
  }

  async saveDept(old: string, v: { name: string; headId?: string; desc?: string }) {
    this.allow(this.auth.can('employees.manage'));
    const name = v.name.trim(), org = this.injector.get(OrgService);
    if (name.length < 2) throw new Error('Enter a department name (2+ characters).');
    if (org.depts().some(d => d.name !== old && d.name.toLowerCase() === name.toLowerCase())) throw new Error('Another department already has that name.');
    if (name !== old) {
      await org.addDept(name);
      for (const u of this.users(this.auth.companyId).filter(x => x.dept === old)) await this.api.put(`/employees/${u.id}`, { dept: name });
      await org.removeDept(old, 0);
    }
    if (v.headId !== undefined) await org.setHead(name, v.headId);
    await this.hydrate();
    this.log('Department edited', old === name ? name : `${old} renamed to ${name}`);
  }
  async saveDesig(old: string, next: string) {
    this.allow(this.auth.can('employees.manage'));
    const name = next.trim(), org = this.injector.get(OrgService);
    if (name.length < 2) throw new Error('Enter a designation (2+ characters).');
    if (org.desigs().some(d => d !== old && d.toLowerCase() === name.toLowerCase())) throw new Error('Another designation already has that name.');
    if (name !== old) {
      await org.addDesig(name);
      for (const u of this.users(this.auth.companyId).filter(x => x.title === old)) await this.api.put(`/employees/${u.id}`, { title: name });
      await org.removeDesig(old, 0);
    }
    await this.hydrate();
    this.log('Designation edited', old === name ? name : `${old} renamed to ${name}`);
  }
  async changePassword(current: string, next: string) {
    await this.api.post('/profile/change-password', { currentPassword: current, newPassword: next });
  }

  async saveRole(companyId: string, id: string | null, name: string, permissions: string[]) {
    this.allow(this.auth.can('roles') && companyId === this.auth.companyId && this.auth.covers(permissions));
    if (id) await this.api.put(`/roles/${id}`, { name, permissions });
    else await this.api.post('/roles', { name, permissions });
    await this.hydrate();
  }
  async deleteRole(r: Role) {
    this.allow(this.auth.can('roles') && r.companyId === this.auth.companyId && this.auth.covers(r.permissions));
    await this.api.delete(`/roles/${r.id}`);
    await this.hydrate();
  }

  private toUser(u: any): User {
    return {
      id: u.id, displayId: u.displayId, employeeCode: u.employeeCode, companyId: u.companyId, name: u.name, email: u.email, password: '', roleId: u.roleId, active: u.active,
      managerId: u.managerId, dept: u.dept, status: u.status, tasks: u.tasks, title: u.title, exit: u.exit,
      location: u.location, bio: u.bio, phone: u.phone, joinDate: u.joinDate, birthday: u.birthday
    };
  }
}
