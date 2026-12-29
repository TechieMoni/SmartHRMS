import { Component, HostListener, inject } from '@angular/core';
import { Group } from '../analytics/chart-card.component';
import { isoDate } from '../core/attendance.service';
import { AuthService } from '../core/auth.service';
import { Adj, Line, PayrollService, Run, Struct, deductions, monthLabel } from '../core/payroll.service';
import { inWords, inr, payslipRows } from '../core/payslip';
import { TenantService } from '../core/tenant.service';
import { ToastService } from '../core/toast.service';

@Component({ selector: 'app-payroll', templateUrl: './payroll.component.html' })
export class PayrollComponent {
  svc = inject(PayrollService); auth = inject(AuthService); private tenant = inject(TenantService); private toast = inject(ToastService);
  label = monthLabel; ded = deductions; steps = ['Prepared', 'Approved', 'Paid']; inr = inr; inWords = inWords; rows = payslipRows; isSet = Boolean; thisMonth = isoDate(new Date()).slice(0, 7);
  month = isoDate(new Date()).slice(0, 7);
  tabs = ['My payslips', ...(this.svc.viewer ? ['Payroll run'] : []), ...(this.svc.manager ? ['Salaries'] : [])];
  tab = this.svc.viewer ? 'Payroll run' : 'My payslips';
  mine = this.svc.mine(); ytd = this.svc.ytd(); q = ''; sq = ''; ask: '' | 'approve' | 'pay' | 'reopen' = ''; problem = '';
  run?: Run = undefined; deptChart: Group | null = null; kpis: [string, string][] = []; missing: string[] = []; chip = 'All'; chips = ['All', 'With LOP', 'With adjustments', 'With reimbursements'];
  trend: Group | null = null; breakdown: Group | null = null;
  history = this.svc.viewer ? this.svc.history() : [];
  people = this.svc.manager ? this.svc.employees() : [];
  edit: Record<string, Struct> = {}; saved: Record<string, Struct> = {}; errors: Record<string, string> = {};
  view: { month: string; line: Line } | null = null;
  adjUid = ''; adj: Adj = { bonus: 0, ded: 0, note: '' }; adjError = '';
  constructor() { this.setRun(this.svc.viewer ? this.svc.run(this.month) : undefined); this.employeeStats(); if (this.svc.manager) { const s = this.saved = this.svc.structs(); this.people.forEach(u => this.edit[u.id] = { ...(s[u.id] ?? { basic: 0, hra: 0, other: 0, tds: 0 }) }); } }
  get step() { return this.run ? { Draft: 1, Approved: 2, Paid: 3 }[this.run.status] : 0; }
  get iPrepared() { return this.run?.preparedBy === this.auth.currentUser?.id; }
  /** Who did a step, or what it means. */
  stepNote(i: number) {
    if (this.step <= i) return ['Amounts are calculated', 'By someone other than the preparer', 'Employees can see payslips'][i];
    return i === 2 ? 'Employees can see payslips' : `By ${this.nameOf(i ? this.run!.approvedBy : this.run!.preparedBy) || 'a former user'}`;
  }
  get next() {
    const s = this.run?.status, boss = this.svc.approver;
    if (!s) return 'Next: prepare payroll to calculate a draft for this month.';
    if (s === 'Draft') return !boss ? 'Next: someone with approval rights checks the amounts and approves.' : this.iPrepared ? 'You prepared this run or changed an amount in it, so you cannot approve it yourself. Ask HR (or another person who prepares payroll) to log in and press Recalculate. Then you can approve it.' : 'Next: check the amounts, then approve. If you change a salary or adjust pay yourself, someone else must check it first.';
    return s === 'Approved' ? (boss ? 'Next: send the money, then mark the run as paid. Found a mistake? Send it back to draft.' : 'Locked. Waiting to be marked as paid.') : 'Finished. This run is locked.';
  }
  tone(s?: string) { return s === 'Paid' ? 'bg-mint/30 text-ink' : s === 'Approved' ? 'bg-brand-soft text-brand' : s === 'Draft' ? 'bg-sun/45 text-ink' : 'bg-ink/10 text-ink'; }
  statusOf(month: string) { return this.svc.status(month); }
  dirty(id: string) { const a = this.edit[id], b = this.saved[id]; return b ? (['basic', 'hra', 'other', 'tds'] as const).some(k => a[k] !== b[k]) : [a.basic, a.hra, a.other, a.tds].some(Boolean); }
  @HostListener('document:keydown.escape') closeAll() { this.view = null; this.ask = ''; this.adjUid = ''; }
  get askTitle() { return this.ask === 'approve' ? 'Approve and lock' : this.ask === 'pay' ? 'Mark as paid' : 'Send back to draft'; }
  confirmAsk() { const a = this.ask; this.ask = ''; if (a === 'approve') this.approve(); else if (a === 'pay') this.pay(); else if (a === 'reopen') this.reopen(); }
  get lines() {
    const q = this.q.trim().toLowerCase(), f = this.chip;
    return (this.run?.lines ?? []).filter(l => l.name.toLowerCase().includes(q) && (f === 'All' || (f === 'With LOP' && l.lopDays > 0) || (f === 'With adjustments' && (l.bonus > 0 || l.otherDed > 0)) || (f === 'With reimbursements' && l.reimb > 0)));
  }
  tot = { net: 0, gross: 0, ded: 0, reimb: 0 };
  private setRun(r?: Run) {
    this.run = r; this.problem = r ? this.svc.problem(this.month) : ''; const L = r?.lines ?? []; this.tot = { net: L.reduce((n, l) => n + l.net, 0), gross: L.reduce((n, l) => n + l.gross + l.bonus, 0), ded: L.reduce((n, l) => n + deductions(l), 0), reimb: L.reduce((n, l) => n + l.reimb, 0) }; const by: Record<string, number> = {};
    (r?.lines ?? []).forEach(l => { const d = l.dept || 'No department'; by[d] = (by[d] ?? 0) + l.net; });
    this.kpis = [['Net payout', inr(this.tot.net)], ['Gross pay', inr(this.tot.gross)], ['Deductions', inr(this.tot.ded)], ['Reimbursements', inr(this.tot.reimb)], ['Employees', String(L.length)]];
    const depts = Object.entries(by).sort((a, b) => b[1] - a[1]); this.deptChart = depts.length > 1 ? { title: 'Net pay by department', kind: 'bars', rows: this.bars(depts) } : null;
    if (this.svc.manager) { const sal = this.svc.structs(); this.missing = this.people.filter(u => !sal[u.id]).map(u => u.name); }
  }
  private bars(pairs: [string, number][]) { const max = Math.max(1, ...pairs.map(p => p[1])); return pairs.map(([label, value]) => ({ label, value, pct: Math.round(value / max * 100), text: inr(value) })); }
  private employeeStats() {
    this.trend = this.breakdown = null; const last = this.mine[0]; if (!last) return;
    const [y, m] = last.month.split('-').map(Number), from = isoDate(new Date(y, m - 6, 1)).slice(0, 7), six = this.mine.filter(p => p.month >= from).reverse();
    const avg = Math.round(six.reduce((n, p) => n + p.line.net, 0) / six.length), prev = six[six.length - 2], diff = prev ? last.line.net - prev.line.net : 0;
    this.trend = { title: 'Net pay, last 6 months', kind: 'columns', rows: this.bars(six.map((p): [string, number] => [monthLabel(p.month).slice(0, 3), p.line.net])).map((r, i) => ({ ...r, note: `${inr(payslipRows(six[i].line).earned)} earned, ${inr(deductions(six[i].line))} deducted` })),
      takeaway: !prev ? 'This is your first payslip in this period.' : `Average ${inr(avg)}. ${monthLabel(last.month).split(' ')[0]} is ${diff ? `${inr(Math.abs(diff))} ${diff > 0 ? 'more' : 'less'} than` : 'the same as'} ${monthLabel(prev.month).split(' ')[0]}.`,
      hint: six.length < 6 ? 'Only months with a paid payslip are shown.' : undefined };
    const cuts = payslipRows(last.line).deductions.filter(r => r.value).sort((a, b) => b.value - a.value), total = deductions(last.line);
    this.breakdown = { title: `Deductions, ${monthLabel(last.month)}`, kind: 'bars', rows: this.bars(cuts.map((r): [string, number] => [r.label, r.value])),
      takeaway: `${inr(total)} was deducted, ${Math.round(total / Math.max(1, payslipRows(last.line).earned) * 100)}% of what you earned.` };
  }
  sum(f: (l: Line) => number) { return (this.run?.lines ?? []).reduce((n, l) => n + f(l), 0); }
  est(id: string) { return this.svc.estimate(this.edit[id] ?? { basic: 0, hra: 0, other: 0, tds: 0 }); }
  nameOf(id?: string) { return this.tenant.user(id ?? '')?.name ?? ''; }
  setMonth(m: string) { this.month = m; this.setRun(this.svc.run(m)); }
  shift(n: number) { const [y, m] = this.month.split('-').map(Number); this.setMonth(isoDate(new Date(y, m - 1 + n, 1)).slice(0, 7)); }
  private act(fn: () => void, ok: string) {
    try { fn(); this.toast.ok(ok); } catch (e: any) { this.toast.err(e.message); }
    this.setRun(this.svc.run(this.month)); this.mine = this.svc.mine(); this.ytd = this.svc.ytd(); if (this.svc.viewer) this.history = this.svc.history(); this.employeeStats();
  }
  prepare() { this.act(() => this.svc.prepare(this.month), `${monthLabel(this.month)} calculated as a draft.`); }
  approve() { this.act(() => this.svc.approve(this.month), 'Payroll approved and locked.'); }
  pay() { this.act(() => this.svc.pay(this.month), 'Marked as paid. Employees can now see payslips.'); }
  reopen() { this.act(() => this.svc.reopen(this.month), 'Sent back to draft. Amounts can be changed again.'); }
  openAdj(l: Line) { const a = this.svc.adjustments(this.month)[l.uid]; this.adj = { bonus: a?.bonus ?? 0, ded: a?.ded ?? 0, note: a?.note ?? '' }; this.adjUid = l.uid; this.adjError = ''; }
  saveAdj() {
    try { this.svc.setAdjustment(this.month, this.adjUid, this.adj); this.adjUid = ''; this.svc.prepare(this.month); this.toast.ok('Adjustment saved and payroll recalculated.'); this.setRun(this.svc.run(this.month)); this.history = this.svc.history(); }
    catch (e: any) { this.adjError = e.message; }
  }
  saveStruct(uid: string) {
    this.errors[uid] = '';
    try { const e = this.edit[uid]; this.svc.saveStruct(uid, { basic: +e.basic, hra: +e.hra, other: +e.other, tds: +e.tds }); this.saved = this.svc.structs(); this.edit[uid] = { ...this.saved[uid] }; this.setRun(this.svc.run(this.month)); this.toast.ok('Salary saved. It applies to the next draft.'); }
    catch (e: any) { this.errors[uid] = e.message; }
  }
  download(month: string, l: Line) { this.svc.pdf(month, l).catch(() => this.toast.err('Could not create the PDF.')); }
  exportCsv() {
    // Text is quoted, and a leading = + - @ is made harmless so a spreadsheet does not run it as a formula
    const cell = (v: string | number) => `"${(typeof v === 'string' ? v.replace(/^[=+\-@]/, "'$&") : String(v)).replace(/"/g, '""')}"`;
    const rows = (this.run?.lines ?? []).map(r => [r.name, r.title, r.dept, r.basic, r.hra, r.other, r.gross, r.bonus, r.reimb, r.lopDays, r.lopAmt, r.pf, r.esi, r.pt, r.tds, r.otherDed, r.net, r.part ?? '', r.adjNote]);
    const csv = [['Name', 'Title', 'Department', 'Basic', 'HRA', 'Other allowances', 'Gross', 'Bonus', 'Reimbursement', 'LOP days', 'LOP', 'PF', 'ESI', 'PT', 'TDS', 'Other deduction', 'Net', 'Part month', 'Note'], ...rows].map(r => r.map(cell).join(',')).join('\r\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' }));
    a.download = `payroll-${this.month}.csv`; a.click(); URL.revokeObjectURL(a.href);
  }
}
