import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../core/auth.service';
import { TenantService } from '../core/tenant.service';

@Component({ selector: 'app-employees', templateUrl: './employees.component.html' })
export class EmployeesComponent {
  q = ''; status = 'All';
  statuses = ['All', 'Active', 'Onboarding', 'Probation'];
  auth = inject(AuthService);
  private tenant = inject(TenantService); private router = inject(Router);
  private labels = ['Upload ID and address proof', 'Sign offer letter', 'Bank and PF details', 'Laptop and access card', 'Policy acknowledgement'];
  employees = this.load();
  selected = this.employees[0];
  private load() {
    return this.tenant.users(this.auth.companyId)
      .filter(u => this.auth.can('employees.all') || u.managerId === this.auth.currentUser?.id)
      .map((u, i) => ({ id: 'E' + (101 + i), uid: u.id, name: u.name, role: this.tenant.role(u.roleId)?.name ?? '',
        dept: u.dept || 'No department', status: u.active ? u.status || 'Active' : 'Disabled', color: ['bg-rose', 'bg-brand', 'bg-mint', 'bg-sun'][i % 4],
        manager: this.tenant.user(u.managerId ?? '')?.name ?? 'No manager',
        editable: this.auth.can('employees.manage') && this.auth.covers(this.tenant.role(u.roleId)?.permissions),
        tasks: this.labels.map((t, n) => ({ t, done: !!u.tasks?.[n] })) }));
  }
  get tasks() { return this.selected?.tasks ?? []; }
  save(change: { dept?: string; status?: string; tasks?: boolean[] }) {
    const id = this.selected.uid;
    this.tenant.updateEmployee(id, change);
    this.employees = this.load();
    this.selected = this.employees.find(e => e.uid === id)!;
  }
  saveTasks() { this.save({ tasks: this.tasks.map(t => t.done) }); }
  add() { void this.router.navigate(['/users']); }
  get list() {
    return this.employees.filter(e => (this.status === 'All' || e.status === this.status) && (e.name + e.role + e.dept).toLowerCase().includes(this.q.toLowerCase()));
  }
  get progress() { return Math.round(this.tasks.filter(t => t.done).length / (this.tasks.length || 1) * 100); }
  badge(s: string) { return s === 'Active' ? 'bg-mint/25' : s === 'Onboarding' ? 'bg-sun/40' : 'bg-brand-soft text-brand'; }
}
