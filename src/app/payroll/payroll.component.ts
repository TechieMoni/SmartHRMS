import { Component, inject } from '@angular/core';
import { isoDate } from '../core/attendance.service';
import { AuthService } from '../core/auth.service';
import { Adj, Line, PayrollService, Run, Struct, deductions, monthLabel } from '../core/payroll.service';
import { TenantService } from '../core/tenant.service';
import { ToastService } from '../core/toast.service';

@Component({ selector: 'app-payroll', templateUrl: './payroll.component.html' })
export class PayrollComponent {
  svc = inject(PayrollService); auth = inject(AuthService); private tenant = inject(TenantService); private toast = inject(ToastService);
  label = monthLabel; ded = deductions; steps = ['Prepared', 'Approved', 'Paid'];
  month = isoDate(new Date()).slice(0, 7);
  tabs = this.svc.manager ? ['My payslips', 'Payroll run', 'Salaries'] : ['My payslips'];
  tab = this.svc.manager ? 'Payroll run' : 'My payslips';
  mine = this.svc.mine(); ytd = this.svc.ytd(); q = '';
  run?: Run = undefined; bars: { dept: string; net: number; pct: number }[] = []; missing: string[] = []; chip = 'All'; chips = ['All', 'With LOP', 'With adjustments', 'With reimbursements'];
  trend: { label: string; net: number; pct: number }[] = []; breakdown: { label: string; val: number; pct: number; cls: string }[] = [];
  history = this.svc.manager ? this.svc.history() : [];
  people = this.svc.manager ? this.svc.employees() : [];
  edit: Record<string, Struct> = {}; errors: Record<string, string> = {};
  view: { month: string; line: Line } | null = null;
  adjUid = ''; adj: Adj = { bonus: 0, ded: 0, note: '' }; adjError = '';
  constructor() { this.setRun(this.svc.manager ? this.svc.run(this.month) : undefined); this.employeeStats(); if (this.svc.manager) { const s = this.svc.structs(); this.people.forEach(u => this.edit[u.id] = { ...(s[u.id] ?? { basic: 0, hra: 0, other: 0, tds: 0 }) }); } }
  get step() { return this.run ? { Draft: 1, Approved: 2, Paid: 3 }[this.run.status] : 0; }
  get lines() {
    const q = this.q.toLowerCase(), f = this.chip;
    return (this.run?.lines ?? []).filter(l => l.name.toLowerCase().includes(q) && (f === 'All' || (f === 'With LOP' && l.lopDays > 0) || (f === 'With adjustments' && (l.bonus > 0 || l.otherDed > 0)) || (f === 'With reimbursements' && l.reimb > 0)));
  }
  private setRun(r?: Run) {
    this.run = r; const by: Record<string, number> = {};
    (r?.lines ?? []).forEach(l => { const d = l.dept || 'No department'; by[d] = (by[d] ?? 0) + l.net; });
    const max = Math.max(1, ...Object.values(by)); this.bars = Object.entries(by).map(([dept, net]) => ({ dept, net, pct: Math.round(net / max * 100) })).sort((a, b) => b.net - a.net);
    if (this.svc.manager) { const sal = this.svc.structs(); this.missing = this.people.filter(u => !sal[u.id]).map(u => u.name); }
  }
  private employeeStats() {
    const six = this.mine.slice(0, 6).reverse(), max = Math.max(1, ...six.map(p => p.line.net));
    this.trend = six.map(p => ({ label: p.month.slice(2), net: p.line.net, pct: Math.round(p.line.net / max * 100) }));
    const l = this.mine[0]?.line; if (!l) { this.breakdown = []; return; }
    const parts: [string, number, string][] = [['Provident fund', l.pf, 'bg-brand'], ['ESI', l.esi, 'bg-mint'], ['Professional tax', l.pt, 'bg-sun'], ['Income tax', l.tds, 'bg-rose'], ['Loss of pay', l.lopAmt, 'bg-ink/40'], ['Other', l.otherDed, 'bg-brand-soft']];
    const sum = Math.max(1, parts.reduce((n, x) => n + x[1], 0)); this.breakdown = parts.filter(x => x[1] > 0).map(([label, val, cls]) => ({ label, val, pct: Math.round(val / sum * 100), cls }));
  }
  sum(f: (l: Line) => number) { return (this.run?.lines ?? []).reduce((n, l) => n + f(l), 0); }
  get netTotal() { return this.sum(l => l.net); }
  get grossTotal() { return this.sum(l => l.gross + l.bonus); }
  get dedTotal() { return this.sum(this.ded); }
  get reimbTotal() { return this.sum(l => l.reimb); }
  get employeeCount() { return this.run?.lines?.length || 0; }
  est(id: string) { return this.svc.estimate(this.edit[id] ?? { basic: 0, hra: 0, other: 0, tds: 0 }); }
  nameOf(id?: string) { return this.tenant.user(id ?? '')?.name ?? ''; }
  setMonth(m: string) { this.month = m; this.setRun(this.svc.run(m)); }
  shift(n: number) { const [y, m] = this.month.split('-').map(Number); this.setMonth(isoDate(new Date(y, m - 1 + n, 1)).slice(0, 7)); }
  private async act(fn: () => void | Promise<void>, ok: string) {
    try { await fn(); this.toast.ok(ok); } catch (e: any) { this.toast.err(e.message); }
    this.setRun(this.svc.run(this.month)); this.mine = this.svc.mine(); this.ytd = this.svc.ytd(); this.history = this.svc.history(); this.employeeStats();
  }
  prepare() { this.act(() => this.svc.prepare(this.month), `${monthLabel(this.month)} calculated as a draft.`); }
  approve() { this.act(() => this.svc.approve(this.month), 'Payroll approved and locked.'); }
  pay() { this.act(() => this.svc.pay(this.month), 'Marked as paid. Employees can now see payslips.'); }
  openAdj(l: Line) { const a = this.svc.adjustments(this.month)[l.uid]; this.adj = { bonus: a?.bonus ?? 0, ded: a?.ded ?? 0, note: a?.note ?? '' }; this.adjUid = l.uid; this.adjError = ''; }
  async saveAdj() {
    try { await this.svc.setAdjustment(this.month, this.adjUid, this.adj); this.adjUid = ''; await this.svc.prepare(this.month); this.toast.ok('Adjustment saved and payroll recalculated.'); this.setRun(this.svc.run(this.month)); this.history = this.svc.history(); }
    catch (e: any) { this.adjError = e.message; }
  }
  async saveStruct(uid: string) {
    this.errors[uid] = '';
    try { const e = this.edit[uid]; await this.svc.saveStruct(uid, { basic: +e.basic, hra: +e.hra, other: +e.other, tds: +e.tds }); this.toast.ok('Salary saved. It applies to the next draft.'); }
    catch (e: any) { this.errors[uid] = e.message; }
  }
  download(month: string, l: Line) { this.svc.pdf(month, l).catch(() => this.toast.err('Could not create the PDF.')); }
  exportCsv() {
    const rows = (this.run?.lines ?? []).map(r => [r.name, r.gross, r.bonus, r.reimb, r.lopAmt, r.pf, r.esi, r.pt, r.tds, r.otherDed, r.net].join(','));
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([['Name,Gross,Bonus,Reimbursement,LOP,PF,ESI,PT,TDS,OtherDeduction,Net', ...rows].join('\n')], { type: 'text/csv' }));
    a.download = `payroll-${this.month}.csv`; a.click(); URL.revokeObjectURL(a.href);
  }
}
