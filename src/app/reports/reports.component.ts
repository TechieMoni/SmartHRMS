import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AssetService } from '../core/asset.service';
import { AttendanceService, isoDate } from '../core/attendance.service';
import { AuthService } from '../core/auth.service';
import { CompanyStore } from '../core/company-store';
import { ExpenseService } from '../core/expense.service';
import { LeaveService } from '../core/leave.service';
import { PayrollService, monthLabel } from '../core/payroll.service';
import { TenantService } from '../core/tenant.service';
import { TimesheetService, total } from '../core/timesheet.service';
import { ToastService } from '../core/toast.service';

interface Report { key: string; name: string; desc: string; needs: string; monthly?: boolean; build: (month: string) => (string | number)[][]; }
interface Sched { id: string; key: string; freq: 'Daily' | 'Weekly' | 'Monthly'; next: string; }
interface Snap { id: string; name: string; at: number; csv: string; }
const csv = (rows: (string | number)[][]) => rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\r\n');

@Component({ standalone: true, imports: [CommonModule, FormsModule], templateUrl: './reports.component.html' })
export class ReportsComponent {
  private auth = inject(AuthService); private tenant = inject(TenantService); private att = inject(AttendanceService); private leave = inject(LeaveService); private pay = inject(PayrollService);
  private exp = inject(ExpenseService); private ts = inject(TimesheetService); private assets = inject(AssetService); private store = inject(CompanyStore); private toast = inject(ToastService);
  month = isoDate(new Date()).slice(0, 7); picked: Report | null = null; preview: (string | number)[][] = [];
  scheds: Sched[] = this.store.read<Sched[]>('rptSched', []); hist: Snap[] = this.store.read<Snap[]>('rptHist', []); open = false; sk = ''; sf: Sched['freq'] = 'Weekly'; error = '';
  private users() { return this.tenant.users(this.auth.companyId); }
  private all: Report[] = [
    { key: 'dir', name: 'Employee directory', desc: 'Everyone with role, department and manager.', needs: 'employees.all', build: () => [['Name', 'Email', 'Role', 'Title', 'Department', 'Manager', 'Joined', 'Status'], ...this.users().map(u => [u.name, u.email, this.tenant.role(u.roleId)?.name ?? '', u.title ?? '', u.dept ?? '', this.tenant.user(u.managerId ?? '')?.name ?? '', u.joinDate ?? '', u.active ? u.status ?? 'Active' : 'Disabled'])] },
    { key: 'att', name: 'Attendance summary', desc: 'Present, late, leave and absent days for a month.', needs: 'employees.all', monthly: true, build: m => {
      const [y, mo] = m.split('-').map(Number), days = new Date(y, mo, 0).getDate();
      return [['Name', 'Present', 'Late', 'Leave', 'Absent'], ...this.users().map(u => { const c: Record<string, number> = {}; for (let d = 1; d <= days; d++) { const s = this.att.status(u.id, `${m}-${String(d).padStart(2, '0')}`); c[s] = (c[s] ?? 0) + 1; } return [u.name, c['Present'] ?? 0, c['Late'] ?? 0, c['Leave'] ?? 0, c['Absent'] ?? 0]; })]; } },
    { key: 'bal', name: 'Leave balances', desc: 'Days left per leave type this year.', needs: 'employees.all', build: () => { const q = this.leave.quotas(), t = Object.keys(q), yr = String(new Date().getFullYear()), l = this.leave.company();
      return [['Name', ...t.map(x => x + ' left')], ...this.users().map(u => [u.name, ...t.map(x => q[x] - l.filter(r => r.userId === u.id && r.type === x && r.from.startsWith(yr) && (r.status === 'Approved' || r.status === 'Pending')).reduce((n, r) => n + r.days, 0))])]; } },
    { key: 'lv', name: 'Leave requests', desc: 'Every request with its outcome.', needs: 'employees.all', build: () => [['Name', 'Type', 'From', 'To', 'Days', 'Status'], ...this.leave.company().map(l => [this.tenant.user(l.userId)?.name ?? '', l.type, l.from, l.to, l.days, l.status])] },
    { key: 'pay', name: 'Payroll register', desc: 'Salary run for a month.', needs: 'payroll.manage', monthly: true, build: m => [['Name', 'Gross', 'Bonus', 'Reimbursement', 'LOP', 'PF', 'ESI', 'PT', 'TDS', 'Other deduction', 'Net'], ...(this.pay.run(m)?.lines ?? []).map(l => [l.name, l.gross, l.bonus, l.reimb, l.lopAmt, l.pf, l.esi, l.pt, l.tds, l.otherDed, l.net])] },
    { key: 'exp', name: 'Expense claims', desc: 'All claims and their status.', needs: 'employees.all', build: () => [['Name', 'Category', 'Amount', 'Date', 'Status'], ...this.exp.all().map(c => [this.tenant.user(c.userId)?.name ?? '', c.cat, c.amount, c.date, c.status])] },
    { key: 'tsh', name: 'Timesheet hours', desc: 'Approved hours per person for a month.', needs: 'employees.all', monthly: true, build: m => [['Name', 'Approved hours', 'Submitted hours'], ...this.users().map(u => { const w = this.ts.all().filter(x => x.uid === u.id && x.week.startsWith(m)); return [u.name, w.filter(x => x.sheet.status === 'Approved').reduce((n, x) => n + total(x.sheet), 0), w.filter(x => x.sheet.status === 'Submitted').reduce((n, x) => n + total(x.sheet), 0)]; })] },
    { key: 'ast', name: 'Asset register', desc: 'Equipment and who holds it.', needs: 'employees.manage', build: () => [['Tag', 'Type', 'Name', 'Serial', 'Status', 'Assigned to'], ...this.assets.all().map(a => [a.tag, a.type, a.name, a.serial, a.status, this.tenant.user(a.assignedTo ?? '')?.name ?? ''])] }
  ];
  list = this.all.filter(r => this.auth.can(r.needs));
  constructor() { this.runDue(); }
  private name(k: string) { return this.all.find(r => r.key === k)?.name ?? k; }
  run(r: Report) { this.picked = r; this.preview = r.build(this.month); }
  download(r: Report, rows = r.build(this.month)) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\uFEFF' + csv(rows)], { type: 'text/csv' })); a.download = `${r.key}-${r.monthly ? this.month : isoDate(new Date())}.csv`; a.click(); URL.revokeObjectURL(a.href); }
  addSched() {
    this.error = ''; if (!this.sk) { this.error = 'Choose a report.'; return; }
    this.scheds = [...this.scheds, { id: this.store.id(), key: this.sk, freq: this.sf, next: isoDate(new Date()) }]; this.store.write('rptSched', this.scheds); this.open = false; this.sk = ''; this.toast.ok('Schedule saved. It will run the next time someone opens Reports.'); this.runDue();
  }
  removeSched(s: Sched) { this.scheds = this.scheds.filter(x => x !== s); this.store.write('rptSched', this.scheds); }
  /** No server here, so due schedules run when the page opens. Email delivery needs the backend. */
  private runDue() {
    const today = isoDate(new Date()); let n = 0;
    for (const s of this.scheds) { if (s.next > today) continue; const r = this.list.find(x => x.key === s.key); if (!r) continue;
      this.hist = [{ id: this.store.id(), name: `${r.name}, ${r.monthly ? monthLabel(this.month) : today}`, at: Date.now(), csv: csv(r.build(this.month)) }, ...this.hist].slice(0, 30);
      const d = new Date(); d.setDate(d.getDate() + (s.freq === 'Daily' ? 1 : s.freq === 'Weekly' ? 7 : 30)); s.next = isoDate(d); n++; }
    if (n) { this.store.write('rptSched', this.scheds); this.store.write('rptHist', this.hist); this.toast.ok(`${n} scheduled report${n > 1 ? 's' : ''} generated.`); }
  }
  nameOf(k: string) { return this.name(k); }
  save(h: Snap) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\uFEFF' + h.csv], { type: 'text/csv' })); a.download = h.name.replace(/[^\w-]+/g, '-') + '.csv'; a.click(); URL.revokeObjectURL(a.href); }
}
