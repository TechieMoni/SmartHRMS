import { Injectable, Injector, inject } from '@angular/core';
import { AuthService } from './auth.service';
import { AuditService } from './audit.service';
import { ActivityService } from './activity.service';
import { OrgService } from './org.service';
import { validBirthday } from './birthday';
import { Company, Role, SYSTEM_ROLES, User } from './rbac';

interface Db { companies: Company[]; users: User[]; roles: Role[]; }
const KEY = 'smart_hrms_db_v2';

/** Browser-only demo store. Replace with API calls; the server must enforce the same rules. */
@Injectable({ providedIn: 'root' })
export class TenantService {
  private db: Db = this.load();
  private injector = inject(Injector);
  private get auth() { return this.injector.get(AuthService); }
  /** Every change is checked here as well as in the screens. */
  private allow(ok: boolean) { if (!ok) throw new Error('Your role does not allow this.'); }
  /** People the signed-in user is responsible for: everyone, or direct reports. Never themselves. */
  scope(): User[] {
    const me = this.auth.currentUser?.id;
    return this.users(this.auth.companyId).filter(u => u.id !== me && (this.auth.can('employees.all') || u.managerId === me));
  }
  private log(a: string, d = '') { this.injector.get(AuditService).log(a, d); }
  private manages(u: User) { return u.companyId === this.auth.companyId && this.auth.covers(this.role(u.roleId)?.permissions); }

  get companies() { return this.db.companies; }
  user(id: string) { return this.db.users.find(u => u.id === id); }
  users(companyId: string) { return this.db.users.filter(u => u.companyId === companyId); }
  roles(companyId: string) { return [...SYSTEM_ROLES, ...this.db.roles.filter(r => r.companyId === companyId)]; }
  role(id: string) { return [...SYSTEM_ROLES, ...this.db.roles].find(r => r.id === id); }

  find(code: string, email: string, password: string): User | undefined {
    const c = this.db.companies.find(x => x.code === code.trim().toLowerCase() && x.active);
    const companyId = code.trim().toLowerCase() === 'platform' ? null : c?.id;
    if (companyId === undefined) return undefined;
    return this.db.users.find(u => u.companyId === companyId && u.active && u.password === password && u.email === email.trim().toLowerCase());
  }

  addCompany(name: string, code: string, admin: { name: string; email: string; password: string }) {
    this.allow(this.auth.can('companies'));
    code = code.trim().toLowerCase();
    if (!name.trim() || !/^[a-z0-9-]+$/.test(code)) throw new Error('Enter a name and a code using letters, numbers or hyphens.');
    if (code === 'platform' || this.db.companies.some(c => c.code === code)) throw new Error('That company code is already taken.');
    const id = this.id();
    this.check(id, admin);
    this.db.companies.push({ id, code, name: name.trim(), active: true });
    this.addUser(id, { ...admin, roleId: 'admin' }); this.log('Company added', name.trim());
  }
  toggleCompany(c: Company) { this.allow(this.auth.can('companies')); c.active = !c.active; this.save(); this.log(c.active ? 'Company enabled' : 'Company disabled', c.name); }

  addUser(companyId: string, u: { name: string; email: string; password: string; roleId: string } & Partial<User>) {
    this.allow(this.auth.can('users') && (companyId === this.auth.companyId || this.auth.can('companies')) && u.roleId !== 'super' && this.auth.covers(this.role(u.roleId)?.permissions));
    this.check(companyId, u);
    if (u.birthday && !validBirthday(u.birthday)) throw new Error('Choose a valid day and month for the birthday.');
    this.injector.get(OrgService).ensure(u.dept, u.title); this.log('User created', `${u.name.trim()} (${this.role(u.roleId)?.name})`);
    this.db.users.push({ ...u, name: u.name.trim(), email: u.email.trim().toLowerCase(), id: this.id(), companyId, active: true, status: 'Onboarding' });
    this.save();
  }
  updateUser(u: User, change: Partial<Pick<User, 'roleId' | 'active' | 'managerId'>>) {
    this.allow(this.auth.can('users') && this.manages(u) && u.id !== this.auth.currentUser?.id && change.roleId !== 'super' && (!change.roleId || this.auth.covers(this.role(change.roleId)?.permissions)));
    for (let m = change.managerId; m; m = this.user(m)?.managerId) if (m === u.id) throw new Error('That reporting line would loop back to this person.');
    Object.assign(u, change); this.save(); this.log('User updated', `${u.name}: ${Object.keys(change).join(', ')}`); }

  updateEmployee(id: string, change: Partial<Pick<User, 'name' | 'title' | 'dept' | 'phone' | 'joinDate' | 'birthday' | 'managerId' | 'status' | 'tasks' | 'exit'>>) {
    const u = this.user(id);
    this.allow(!!u && this.auth.can('employees.manage') && this.manages(u));
    if (change.name !== undefined && !change.name.trim()) throw new Error('Name is required.');
    if (change.phone && !/^\+?[0-9 -]{7,15}$/.test(change.phone)) throw new Error('Enter a valid phone number.');
    if (change.birthday && !validBirthday(change.birthday)) throw new Error('Choose a valid day and month for the birthday.');
    for (let m = change.managerId; m; m = this.user(m)?.managerId)
      if (m === id) throw new Error('That reporting line would loop back to this person.');
    this.injector.get(OrgService).ensure(change.dept, change.title);
    Object.assign(u!, change); this.save(); this.log('Employee updated', `${u!.name}: ${Object.keys(change).join(', ')}`);
  }

  /** Rename or edit a department. Everyone in it moves to the new name. */
  saveDept(old: string, v: { name: string; headId?: string; desc?: string }) {
    this.allow(this.auth.can('employees.manage')); const name = v.name.trim(), org = this.injector.get(OrgService);
    if (name.length < 2) throw new Error('Enter a department name (2+ characters).');
    if (org.depts().some(d => d.name !== old && d.name.toLowerCase() === name.toLowerCase())) throw new Error('Another department already has that name.');
    org.replaceDept(old, { name, headId: v.headId || undefined, desc: v.desc?.trim() || undefined });
    this.db.users.forEach(u => { if (u.companyId === this.auth.companyId && u.dept === old) u.dept = name; });
    this.save(); this.log('Department edited', old === name ? name : `${old} renamed to ${name}`);
  }
  /** Rename a designation. Everyone holding it gets the new name. */
  saveDesig(old: string, next: string) {
    this.allow(this.auth.can('employees.manage')); const name = next.trim(), org = this.injector.get(OrgService);
    if (name.length < 2) throw new Error('Enter a designation (2+ characters).');
    if (org.desigs().some(d => d !== old && d.toLowerCase() === name.toLowerCase())) throw new Error('Another designation already has that name.');
    org.replaceDesig(old, name);
    this.db.users.forEach(u => { if (u.companyId === this.auth.companyId && u.title === old) u.title = name; });
    this.save(); this.log('Designation edited', old === name ? name : `${old} renamed to ${name}`);
  }
  renameCompany(name: string) {
    this.allow(this.auth.can('settings')); const c = this.db.companies.find(x => x.id === this.auth.companyId), n = name.trim();
    if (!c) throw new Error('No company selected.'); if (n.length < 2) throw new Error('Enter a company name.');
    if (n !== c.name) { c.name = n; this.save(); this.log('Company renamed', n); }
  }
  updateSelf(change: Pick<User, 'phone' | 'location' | 'bio' | 'birthday'>) {
    const u = this.user(this.auth.currentUser?.id ?? '');
    this.allow(!!u);
    if (change.phone && !/^\+?[0-9 ()-]{8,20}$/.test(change.phone)) throw new Error('Enter a valid phone number.');
    if (change.birthday && !validBirthday(change.birthday)) throw new Error('Choose a valid day and month for the birthday.');
    Object.assign(u!, change); this.save(); this.injector.get(ActivityService).log(u!.id, 'profile', 'Profile updated', Object.keys(change).join(', '));
  }
  changePassword(current: string, next: string) {
    const u = this.user(this.auth.currentUser?.id ?? '');
    this.allow(!!u);
    if (u!.password !== current) throw new Error('Current password is incorrect.');
    if (next.length < 8) throw new Error('New password needs at least 8 characters.');
    if (next === current) throw new Error('Choose a password you have not used.');
    u!.password = next; this.save(); this.log('Password changed'); this.injector.get(ActivityService).log(u!.id, 'profile', 'Password changed');
  }

  saveRole(companyId: string, id: string | null, name: string, permissions: string[]) {
    this.allow(this.auth.can('roles') && companyId === this.auth.companyId && this.auth.covers(permissions));
    name = name.trim();
    if (!name) throw new Error('Enter a role name.');
    if (this.roles(companyId).some(r => r.id !== id && r.name.toLowerCase() === name.toLowerCase())) throw new Error('A role with that name already exists.');
    const existing = this.db.roles.find(r => r.id === id && r.companyId === companyId);
    if (existing) Object.assign(existing, { name, permissions });
    else this.db.roles.push({ id: this.id(), companyId, name, permissions });
    this.save(); this.log('Role saved', name);
  }
  deleteRole(r: Role) {
    this.allow(this.auth.can('roles') && r.companyId === this.auth.companyId && this.auth.covers(r.permissions));
    if (this.db.users.some(u => u.roleId === r.id)) throw new Error('Move its users to another role first.');
    this.db.roles = this.db.roles.filter(x => x.id !== r.id);
    this.save(); this.log('Role deleted', r.name);
  }

  private check(companyId: string, u: { name: string; email: string; password: string }) {
    if (!u.name.trim() || !/^\S+@\S+\.\S+$/.test(u.email.trim())) throw new Error('Enter a name and a valid email.');
    if (u.password.length < 8) throw new Error('Password needs at least 8 characters.');
    if (this.users(companyId).some(x => x.email === u.email.trim().toLowerCase())) throw new Error('That email already exists in this company.');
  }
  private id() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  private save() { localStorage.setItem(KEY, JSON.stringify(this.db)); }
  private load(): Db {
    try { const v = localStorage.getItem(KEY); if (v) return JSON.parse(v); } catch {}
    const companies = [
      { id: 'c1', code: 'acme-india', name: 'Acme India', active: true },
      { id: 'c2', code: 'globex', name: 'Globex', active: true },
    ];
    const users: User[] = [{ id: 'u0', companyId: null, name: 'Platform Owner', email: 'super@smarthrms.com', password: 'Super@123', roleId: 'super', active: true }];
    for (const [companyId, domain] of [['c1', 'acme.com'], ['c2', 'globex.com']])
      for (const [roleId, name, login, password] of [['admin', 'Anita Admin', 'admin', 'Admin@123'], ['hr', 'Hari HR', 'hr', 'Hr@12345'], ['manager', 'Meena Manager', 'manager', 'Manager@123'], ['employee', 'Vimal Dhanajeyan', 'employee', 'Employee@123']])
        users.push({ id: `${companyId}-${roleId}`, companyId, roleId, name, email: `${login}@${domain}`, password, active: true, status: 'Active', managerId: roleId === 'employee' ? `${companyId}-manager` : undefined });
    return { companies, users, roles: [] };
  }
}
