import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../core/auth.service';
import { isoDate } from '../core/attendance.service';
import { ToastService } from '../core/toast.service';
import { TalentApi } from '../core/talent.service';

interface Report { key: string; api: string; name: string; desc: string; needs: string; monthly?: boolean; }
interface Sched { id: string; key: string; freq: string; next: string; }
interface Snap { id: string; name: string; at: number; csv: string; }
const parseCsv = (csv: string) => csv.split(/\r?\n/).filter(Boolean).map(line => {
  const cells: string[] = []; let cur = '', q = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (q) { if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; } else if (ch === '"') q = false; else cur += ch; }
    else if (ch === '"') q = true; else if (ch === ',') { cells.push(cur); cur = ''; } else cur += ch;
  }
  cells.push(cur); return cells;
});

@Component({ standalone: true, imports: [CommonModule, FormsModule], templateUrl: './reports.component.html' })
export class ReportsComponent {
  private auth = inject(AuthService); private talent = inject(TalentApi); private toast = inject(ToastService);
  month = isoDate(new Date()).slice(0, 7); picked: Report | null = null; preview: (string | number)[][] = [];
  open = false; sk = ''; sf = 'Weekly'; error = ''; fe: Record<string, string> = {};
  private all: Report[] = [
    { key: 'dir', api: 'employees', name: 'Employee directory', desc: 'Everyone with role, department and manager.', needs: 'employees.all' },
    { key: 'att', api: 'attendance', name: 'Attendance summary', desc: 'Present, late, leave and absent days for a month.', needs: 'employees.all', monthly: true },
    { key: 'bal', api: 'leave-balances', name: 'Leave balances', desc: 'Days left per leave type this year.', needs: 'employees.all' },
    { key: 'lv', api: 'leave', name: 'Leave requests', desc: 'Every request with its outcome.', needs: 'employees.all' },
    { key: 'pay', api: 'payroll', name: 'Payroll register', desc: 'Salary run for a month.', needs: 'payroll.manage', monthly: true },
    { key: 'exp', api: 'expenses', name: 'Expense claims', desc: 'All claims and their status.', needs: 'employees.all' },
    { key: 'tsh', api: 'timesheets', name: 'Timesheet hours', desc: 'Approved hours per person for a month.', needs: 'employees.all', monthly: true },
    { key: 'ast', api: 'assets', name: 'Asset register', desc: 'Equipment and who holds it.', needs: 'employees.manage' }
  ];
  list = this.all.filter(r => this.auth.can(r.needs));
  get scheds(): Sched[] { return (this.talent.schedules ?? []).map(s => ({ id: s.id, key: this.fromApi(s.reportKey), freq: s.cadence, next: isoDate(new Date()) })); }
  get hist(): Snap[] { return (this.talent.history ?? []).map(h => ({ id: h.id, name: h.reportKey, at: Date.parse(h.at), csv: h.csvText ?? '' })); }
  constructor() { void this.talent.loadReports(); }
  private fromApi(k: string) { return this.all.find(r => r.api === k)?.key ?? k; }
  private apiKey(k: string) { return this.all.find(r => r.key === k)?.api ?? k; }
  private name(k: string) { return this.all.find(r => r.key === k)?.name ?? k; }
  async run(r: Report) {
    this.picked = r;
    try { this.preview = parseCsv(await this.talent.reportCsv(r.api, r.monthly ? this.month : undefined)); }
    catch (e: any) { this.toast.err(e.message); this.preview = []; }
  }
  async download(r: Report) {
    try {
      const csv = await this.talent.reportCsv(r.api, r.monthly ? this.month : undefined);
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\uFEFF' + csv], { type: 'text/csv' })); a.download = `${r.key}-${r.monthly ? this.month : isoDate(new Date())}.csv`; a.click(); URL.revokeObjectURL(a.href);
    } catch (e: any) { this.toast.err(e.message); }
  }
  async addSched() {
    this.error = ''; if (!this.sk) { this.error = 'Choose a report.'; return; }
    try { await this.talent.addSchedule(this.apiKey(this.sk), this.sf); this.open = false; this.sk = ''; this.toast.ok('Schedule saved.'); }
    catch (e: any) { this.error = e.message; }
  }
  async removeSched(s: Sched) { await this.talent.deleteSchedule(s.id); }
  nameOf(k: string) { return this.name(k); }
  save(h: Snap) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\uFEFF' + h.csv], { type: 'text/csv' })); a.download = h.name.replace(/[^\w-]+/g, '-') + '.csv'; a.click(); URL.revokeObjectURL(a.href); }
}
