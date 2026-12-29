import { ActivatedRoute } from '@angular/router';
import { Component, inject } from '@angular/core';
import { AuthService } from '../core/auth.service';
import { AssetService } from '../core/asset.service';
import { LeaveService } from '../core/leave.service';
import { OrgService } from '../core/org.service';
import { TenantService } from '../core/tenant.service';
import { User } from '../core/rbac';
import { validBirthday } from '../core/birthday';
import { ToastService } from '../core/toast.service';

const blank = () => ({ name: '', email: '', password: '', roleId: 'employee', title: '', dept: '', joinDate: '', birthday: '', managerId: '' });

@Component({ selector: 'app-employees', templateUrl: './employees.component.html' })
export class EmployeesComponent {
  auth = inject(AuthService); tenant = inject(TenantService); private leave = inject(LeaveService); private toast = inject(ToastService); private assets = inject(AssetService); private org = inject(OrgService);
  fe: Record<string, string> = {};
  statuses = ['All', 'Onboarding', 'Probation', 'Active', 'Disabled'];
  checklist = ['Upload ID and address proof', 'Sign offer letter', 'Bank and PF details', 'Laptop and access card', 'Policy acknowledgement'];
  private route = inject(ActivatedRoute);
  q = this.route.snapshot.queryParamMap.get('q') ?? ''; status = 'All'; dept = '';
  adding = false; form = blank(); error = ''; saved = '';
  id = ''; tab = 'Profile'; edit: Partial<User> = {}; confirming = false;

  get people() {
    return this.tenant.users(this.auth.companyId).filter(u => this.auth.can('employees.all') || u.managerId === this.auth.currentUser?.id);
  }
  get list() {
    return this.people.filter(u => (this.status === 'All' || this.state(u) === this.status) && (!this.dept || u.dept === this.dept) &&
      [u.name, u.email, u.title, u.id, u.displayId, u.employeeCode].join(' ').toLowerCase().includes(this.q.toLowerCase()));
  }
  get depts() { return [...new Set(this.people.map(u => u.dept).filter(Boolean))]; }
  get selected() { return this.people.find(u => u.id === this.id); }
  get managers() { return this.tenant.users(this.auth.companyId).filter(u => u.active); }
  get roles() { return this.tenant.roles(this.auth.companyId).filter(r => r.id !== 'super' && this.auth.covers(r.permissions)); }
  get canAdd() { return this.auth.can('users') && this.auth.can('employees.manage'); }
  state(u: User) { return u.status === 'Exited' ? 'Exited' : u.active ? u.status || 'Active' : 'Disabled'; }
  deptNames = this.org.depts().map(d => d.name); desigs = this.org.desigs();
  exitTasks = ['Return laptop and assets', 'Revoke system access', 'Exit interview', 'Manager clearance', 'Final settlement approved'];
  exitReasons = ['Resignation', 'Termination', 'Retirement', 'End of contract'];
  xf = { reason: 'Resignation', lastDay: '' };
  startExit(u: User) {
    if (!this.xf.lastDay) { this.error = 'Choose the last working day.'; this.toast.err(this.error); return; }
    if (this.xf.lastDay < new Date().toLocaleDateString('en-CA')) { this.error = 'The last working day cannot be in the past.'; this.toast.err(this.error); return; }
    this.run(() => this.tenant.updateEmployee(u.id, { exit: { reason: this.xf.reason, lastDay: this.xf.lastDay, tasks: this.exitTasks.map(() => false) } }), 'Offboarding started.');
  }
  toggleExit(u: User, i: number) { const t = this.exitTasks.map((_, n) => n === i ? !u.exit?.tasks[n] : !!u.exit?.tasks[n]); this.run(() => this.tenant.updateEmployee(u.id, { exit: { ...u.exit!, tasks: t } }), 'Checklist updated.'); }
  cancelExit(u: User) { this.run(() => this.tenant.updateEmployee(u.id, { exit: undefined }), 'Offboarding cancelled.'); }
  finishExit(u: User) {
    this.run(async () => {
      if (!u.exit || u.exit.tasks.some(t => !t)) throw new Error('Complete every checklist item first.');
      if (u.exit.lastDay > new Date().toLocaleDateString('en-CA')) throw new Error(`The last working day is ${u.exit.lastDay}. You can complete the exit on or after that date.`);
      if (this.assets.assignedTo(u.id)) throw new Error('This person still holds company assets. Mark them returned in Assets.');
      await this.tenant.updateEmployee(u.id, { status: 'Exited' }); await this.tenant.updateUser(u, { active: false });
    }, 'Exit completed. The login is disabled.');
  }

  importOpen = false; csvText = ''; csvRows: { line: number; d: Record<string, string>; errors: string[] }[] = [];
  private cols = ['name', 'email', 'password', 'role', 'title', 'dept', 'joinDate', 'birthday', 'managerEmail'];
  template() { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([this.cols.join(',') + '\r\nAsha Rao,asha@example.com,Welcome@123,Employee,Developer,Engineering,2027-01-05,03-14,manager@acme.com'], { type: 'text/csv' })); a.download = 'employee-import-template.csv'; a.click(); URL.revokeObjectURL(a.href); }
  onFile(e: Event) { const f = (e.target as HTMLInputElement).files?.[0]; if (!f) return; const r = new FileReader(); r.onload = () => { this.csvText = String(r.result); this.parse(); }; r.readAsText(f); }
  private parseCsv(t: string) {
    const out: string[][] = []; let row: string[] = [], cur = '', q = false;
    for (let i = 0; i < t.length; i++) { const c = t[i];
      if (q) { if (c === '"' && t[i + 1] === '"') { cur += '"'; i++; } else if (c === '"') q = false; else cur += c; }
      else if (c === '"') q = true; else if (c === ',') { row.push(cur); cur = ''; }
      else if (c === '\n' || c === '\r') { if (c === '\r' && t[i + 1] === '\n') i++; row.push(cur); cur = ''; if (row.some(x => x.trim())) out.push(row); row = []; } else cur += c; }
    row.push(cur); if (row.some(x => x.trim())) out.push(row); return out;
  }
  parse() {
    this.csvRows = []; const t = this.parseCsv(this.csvText.replace(/^\uFEFF/, '')); if (t.length < 2) { this.error = 'The file needs a header row and at least one employee.'; return; }
    this.error = ''; const head = t[0].map(h => h.trim()), seen = new Set(this.tenant.users(this.auth.companyId).map(u => u.email)), known = new Set(seen);
    this.csvRows = t.slice(1, 501).map((r, i) => {
      const d: Record<string, string> = {}; this.cols.forEach(c => d[c] = (r[head.indexOf(c)] ?? '').trim()); const e: string[] = [];
      if (!d['name']) e.push('Name is required.'); const em = d['email'].toLowerCase();
      if (!/^\S+@\S+\.\S+$/.test(em)) e.push('Valid email required.'); else if (seen.has(em)) e.push('Email already exists or repeats in the file.');
      if (d['password'].length < 8) e.push('Password needs 8+ characters.');
      if (d['role'] && !this.roles.some(x => x.name.toLowerCase() === d['role'].toLowerCase())) e.push(`Unknown or not allowed role "${d['role']}".`);
      if (d['joinDate'] && !/^\d{4}-\d{2}-\d{2}$/.test(d['joinDate'])) e.push('Joining date must be YYYY-MM-DD.');
      d['birthday'] = d['birthday'].replace(/^\d{4}-(?=\d\d-\d\d$)/, ''); if (d['birthday'] && !validBirthday(d['birthday'])) e.push('Birthday must be MM-DD, like 03-14.');
      if (d['managerEmail'] && !known.has(d['managerEmail'].toLowerCase())) e.push('Manager email not found (list managers first).');
      if (!e.length) { seen.add(em); known.add(em); } return { line: i + 2, d, errors: e };
    });
  }
  get validRows() { return this.csvRows.filter(r => !r.errors.length); }
  confirmImport() {
    let n = 0;
    for (const r of this.validRows) { try {
      const role = this.roles.find(x => x.name.toLowerCase() === (r.d['role'] || 'Employee').toLowerCase())?.id ?? 'employee';
      const boss = this.tenant.users(this.auth.companyId).find(u => u.email === r.d['managerEmail'].toLowerCase())?.id;
      this.tenant.addUser(this.auth.companyId, { name: r.d['name'], email: r.d['email'], password: r.d['password'], roleId: role, title: r.d['title'], dept: r.d['dept'], joinDate: r.d['joinDate'], birthday: r.d['birthday'], managerId: boss }); n++;
    } catch (e: any) { r.errors.push(e.message); } }
    this.toast.ok(`${n} employee${n === 1 ? '' : 's'} imported.`); if (!this.csvRows.some(r => r.errors.length)) { this.importOpen = false; this.csvText = ''; this.csvRows = []; }
  }
  count(s: string) { return this.people.filter(u => this.state(u) === s).length; }
  name(id?: string) { return this.tenant.user(id ?? '')?.name ?? 'No manager'; }
  editable(u: User) { return this.auth.can('employees.manage') && this.auth.covers(this.tenant.role(u.roleId)?.permissions); }
  other(u: User) { return u.id !== this.auth.currentUser?.id; }
  progress(u: User) { return Math.round(this.checklist.filter((_, i) => u.tasks?.[i]).length / this.checklist.length * 100); }
  pending(u: User) { return this.leave.queue().filter(l => l.userId === u.id && l.status === 'Pending').length; }

  open(u: User) { this.id = u.id; this.tab = 'Profile'; this.edit = { ...u }; this.error = this.saved = ''; this.confirming = false; }
  private async run(action: () => void | Promise<void>, message: string) {
    this.error = this.saved = '';
    try { await action(); this.saved = message; this.toast.ok(message); } catch (e: any) { this.error = e.message; this.toast.err(e.message); }
  }
  saveProfile() {
    const { name, title, dept, phone, joinDate, birthday, managerId } = this.edit;
    this.run(() => this.tenant.updateEmployee(this.id, { name: name?.trim(), title, dept: dept?.trim(), phone, joinDate, birthday, managerId }), 'Profile saved.');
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
  async add() {
    this.error = ''; this.fe = {}; const f = this.form;
    if (!f.name.trim()) this.fe['name'] = 'Enter the employee’s full name.';
    if (!f.email.trim()) this.fe['email'] = 'Enter a work email.'; else if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) this.fe['email'] = 'Enter a valid email, like name@company.com.';
    if (!f.password) this.fe['password'] = 'Set a temporary password.'; else if (f.password.length < 8) this.fe['password'] = 'Use at least 8 characters.';
    if (!this.roles.some(r => r.id === f.roleId)) this.fe['roleId'] = 'Choose a role.';
    if (Object.keys(this.fe).length) { this.error = 'Please fix the highlighted fields.'; return; }
    try {
      await this.tenant.addUser(this.auth.companyId, f);
      this.adding = false; this.form = blank(); this.status = 'Onboarding'; this.toast.ok(`${f.name.trim()} was added. Complete their onboarding next.`);
    } catch (e: any) { if (/email/i.test(e.message)) this.fe['email'] = e.message; else this.error = e.message; this.toast.err(e.message); }
  }
}
