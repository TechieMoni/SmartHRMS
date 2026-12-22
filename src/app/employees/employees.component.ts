import { Component, inject } from '@angular/core';
import { AuthService } from '../core/auth.service';
import { LeaveService } from '../core/leave.service';
import { TenantService } from '../core/tenant.service';
import { User } from '../core/rbac';

const blank = () => ({ name: '', email: '', password: '', roleId: 'employee', title: '', dept: '', joinDate: '', managerId: '' });

@Component({ selector: 'app-employees', templateUrl: './employees.component.html' })
export class EmployeesComponent {
  auth = inject(AuthService); tenant = inject(TenantService); private leave = inject(LeaveService);
  statuses = ['All', 'Onboarding', 'Probation', 'Active', 'Disabled'];
  checklist = ['Upload ID and address proof', 'Sign offer letter', 'Bank and PF details', 'Laptop and access card', 'Policy acknowledgement'];
  q = ''; status = 'All'; dept = '';
  adding = false; form = blank(); error = ''; saved = '';
  id = ''; tab = 'Profile'; edit: Partial<User> = {}; confirming = false;

  get people() {
    return this.tenant.users(this.auth.companyId).filter(u => this.auth.can('employees.all') || u.managerId === this.auth.currentUser?.id);
  }
  get list() {
    return this.people.filter(u => (this.status === 'All' || this.state(u) === this.status) && (!this.dept || u.dept === this.dept) &&
      [u.name, u.email, u.title].join(' ').toLowerCase().includes(this.q.toLowerCase()));
  }
  get depts() { return [...new Set(this.people.map(u => u.dept).filter(Boolean))]; }
  get selected() { return this.people.find(u => u.id === this.id); }
  get managers() { return this.tenant.users(this.auth.companyId).filter(u => u.active); }
  get roles() { return this.tenant.roles(this.auth.companyId).filter(r => r.id !== 'super' && this.auth.covers(r.permissions)); }
  get canAdd() { return this.auth.can('users') && this.auth.can('employees.manage'); }
  state(u: User) { return u.active ? u.status || 'Active' : 'Disabled'; }
  count(s: string) { return this.people.filter(u => this.state(u) === s).length; }
  name(id?: string) { return this.tenant.user(id ?? '')?.name ?? 'No manager'; }
  editable(u: User) { return this.auth.can('employees.manage') && this.auth.covers(this.tenant.role(u.roleId)?.permissions); }
  other(u: User) { return u.id !== this.auth.currentUser?.id; }
  progress(u: User) { return Math.round(this.checklist.filter((_, i) => u.tasks?.[i]).length / this.checklist.length * 100); }
  pending(u: User) { return this.leave.queue().filter(l => l.userId === u.id && l.status === 'Pending').length; }

  open(u: User) { this.id = u.id; this.tab = 'Profile'; this.edit = { ...u }; this.error = this.saved = ''; this.confirming = false; }
  private run(action: () => void, message: string) {
    this.error = this.saved = '';
    try { action(); this.saved = message; } catch (e: any) { this.error = e.message; }
  }
  saveProfile() {
    const { name, title, dept, phone, joinDate, managerId } = this.edit;
    this.run(() => this.tenant.updateEmployee(this.id, { name: name?.trim(), title, dept: dept?.trim(), phone, joinDate, managerId }), 'Profile saved.');
  }
  toggleTask(u: User, i: number) {
    const tasks = this.checklist.map((_, n) => n === i ? !u.tasks?.[n] : !!u.tasks?.[n]);
    this.run(() => this.tenant.updateEmployee(u.id, { tasks }), 'Checklist updated.');
  }
  advance(u: User) {
    const next = this.state(u) === 'Onboarding' ? 'Probation' : 'Active';
    this.run(() => this.tenant.updateEmployee(u.id, { status: next }), `Moved to ${next}.`);
  }
  toggleActive(u: User) {
    this.confirming = false;
    this.run(() => this.tenant.updateUser(u, { active: !u.active }), u.active ? 'Account disabled.' : 'Account enabled.');
  }
  add() {
    this.error = '';
    try {
      const f = this.form;
      if (!this.roles.some(r => r.id === f.roleId)) throw new Error('Choose a role.');
      this.tenant.addUser(this.auth.companyId, f);
      this.adding = false; this.form = blank(); this.status = 'Onboarding';
    } catch (e: any) { this.error = e.message; }
  }
}
