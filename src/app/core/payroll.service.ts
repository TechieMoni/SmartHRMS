import { Injectable, inject } from '@angular/core';
import { AttendanceService, isoDate } from './attendance.service';
import { AuditService } from './audit.service';
import { AuthService } from './auth.service';
import { CompanyStore } from './company-store';
import { ExpenseService } from './expense.service';
import { NotificationService } from './notification.service';
import { SettingsService } from './settings.service';
import { TenantService } from './tenant.service';

export interface Struct { basic: number; hra: number; other: number; tds: number; }
export interface Adj { bonus: number; ded: number; note: string; }
export interface Line { uid: string; name: string; title: string; dept: string; basic: number; hra: number; other: number; gross: number; bonus: number; otherDed: number; adjNote: string; reimb: number; lopDays: number; lopAmt: number; pf: number; esi: number; pt: number; tds: number; net: number; erPf: number; erEsi: number; }
export interface Run { status: 'Draft' | 'Approved' | 'Paid'; preparedBy: string; approvedBy?: string; lines: Line[]; }

export const PF_RATE = 0.12, ESI_EE = 0.0075, ESI_ER = 0.0325;
export const monthLabel = (m: string) => new Date(m + '-01T00:00').toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
export const deductions = (l: Line) => l.lopAmt + l.pf + l.esi + l.pt + l.tds + l.otherDed;

@Injectable({ providedIn: 'root' })
export class PayrollService {
  private store = inject(CompanyStore); private auth = inject(AuthService); private tenant = inject(TenantService); private att = inject(AttendanceService);
  private notes = inject(NotificationService); private settings = inject(SettingsService); private audit = inject(AuditService); private expenses = inject(ExpenseService);
  get manager() { return this.auth.can('payroll.manage'); }
  get approver() { return this.auth.can('payroll.approve'); }
  private runs() { return this.store.read<Record<string, Run>>('payruns', {}); }
  private need(ok: boolean) { if (!ok) throw new Error('Your role does not allow this.'); }
  structs() { this.need(this.manager); return this.store.read<Record<string, Struct>>('salary', {}); }
  employees() { this.need(this.manager); return this.tenant.users(this.auth.companyId).filter(u => u.active); }
  saveStruct(uid: string, s: Struct) {
    this.need(this.manager);
    if (!(s.basic > 0)) throw new Error('Basic pay must be more than 0.');
    if ([s.hra, s.other, s.tds].some(v => !(v >= 0))) throw new Error('Amounts cannot be negative or blank.');
    this.store.write('salary', { ...this.structs(), [uid]: s }); this.audit.log('Salary structure changed', this.tenant.user(uid)?.name ?? uid);
  }
  /** What a structure produces before loss of pay, using the company's statutory settings. */
  estimate(s: Struct) {
    const c = this.settings.get(), gross = s.basic + s.hra + s.other, pf = Math.round(Math.min(s.basic, c.pfCeiling) * PF_RATE);
    const esi = gross <= c.esiLimit ? Math.round(gross * ESI_EE) : 0, pt = gross > c.esiLimit ? c.ptMonthly : 0;
    return { gross, pf, esi, pt, net: gross - pf - esi - pt - s.tds };
  }
  run(month: string): Run | undefined { this.need(this.manager); return this.runs()[month]; }
  status(month: string) { return this.runs()[month]?.status ?? 'Not run'; }
  history() { this.need(this.manager); return Object.entries(this.runs()).sort((a, b) => b[0].localeCompare(a[0])).map(([month, r]) => ({ month, status: r.status, count: r.lines.length, net: r.lines.reduce((n, l) => n + l.net, 0) })); }
  private put(month: string, r: Run) { this.store.write('payruns', { ...this.runs(), [month]: r }); }
  adjustments(month: string) { this.need(this.manager); return this.store.read<Record<string, Record<string, Adj>>>('payadj', {})[month] ?? {}; }
  setAdjustment(month: string, uid: string, a: Adj) {
    this.need(this.manager);
    const st = this.runs()[month]?.status; if (st && st !== 'Draft') throw new Error('This month is locked.');
    if (!(a.bonus >= 0) || !(a.ded >= 0)) throw new Error('Amounts cannot be negative.');
    if ((a.bonus > 0 || a.ded > 0) && !a.note.trim()) throw new Error('Add a note explaining the adjustment.');
    const all = this.store.read<Record<string, Record<string, Adj>>>('payadj', {});
    this.store.write('payadj', { ...all, [month]: { ...(all[month] ?? {}), [uid]: { bonus: +a.bonus, ded: +a.ded, note: a.note.trim() } } });
    this.audit.log('Payroll adjustment', `${this.tenant.user(uid)?.name}: +${a.bonus} -${a.ded}`);
  }
  prepare(month: string) {
    this.need(this.manager);
    const old = this.runs()[month];
    if (month > isoDate(new Date()).slice(0, 7)) throw new Error('You cannot run payroll for a future month.');
    if (old && old.status !== 'Draft') throw new Error(`${monthLabel(month)} is ${old.status.toLowerCase()} and locked.`);
    const sal = this.structs(), people = this.employees().filter(u => sal[u.id]);
    if (!people.length) throw new Error('Set salary structures first (Salaries tab).');
    const cfg = this.settings.get(), adj = this.adjustments(month), [y, m] = month.split('-').map(Number), days = new Date(y, m, 0).getDate(), today = isoDate(new Date());
    let work = 0; const absent: Record<string, number> = {};
    for (let d = 1; d <= days; d++) {
      const date = `${month}-${String(d).padStart(2, '0')}`;
      if (cfg.weeklyOff.includes(new Date(date + 'T00:00').getDay())) continue; work++;
      if (date < today) people.forEach(u => { if (this.att.status(u.id, date) === 'Absent') absent[u.id] = (absent[u.id] ?? 0) + 1; });
    }
    const lines: Line[] = people.map(u => {
      const s = sal[u.id], e = this.estimate(s), a = adj[u.id] ?? { bonus: 0, ded: 0, note: '' }, lopDays = absent[u.id] ?? 0, lopAmt = Math.round(e.gross * lopDays / Math.max(1, work)), reimb = this.expenses.pending(u.id);
      return { uid: u.id, name: u.name, title: u.title ?? '', dept: u.dept ?? '', ...s, gross: e.gross, bonus: a.bonus, otherDed: a.ded, adjNote: a.note, reimb, lopDays, lopAmt, pf: e.pf, esi: e.esi, pt: e.pt, tds: s.tds,
        net: e.gross + a.bonus - lopAmt - e.pf - e.esi - e.pt - s.tds - a.ded + reimb, erPf: e.pf, erEsi: e.gross <= cfg.esiLimit ? Math.round(e.gross * ESI_ER) : 0 };
    });
    this.put(month, { status: 'Draft', preparedBy: this.auth.currentUser!.id, lines }); this.audit.log('Payroll prepared', monthLabel(month));
  }
  approve(month: string) {
    this.need(this.approver); const r = this.runs()[month];
    if (r?.status !== 'Draft') throw new Error('Only a draft run can be approved.');
    if (r.preparedBy === this.auth.currentUser?.id) throw new Error('Someone else must approve a run you prepared.');
    this.put(month, { ...r, status: 'Approved', approvedBy: this.auth.currentUser!.id }); this.audit.log('Payroll approved', monthLabel(month));
  }
  pay(month: string) {
    this.need(this.approver); const r = this.runs()[month];
    if (r?.status !== 'Approved') throw new Error('Approve the run before marking it paid.');
    this.put(month, { ...r, status: 'Paid' }); this.expenses.markPaid(r.lines.filter(l => l.reimb > 0).map(l => l.uid), month);
    r.lines.forEach(l => this.notes.push(l.uid, `Your ${monthLabel(month)} payslip is ready.`, '/payroll')); this.audit.log('Payroll paid', monthLabel(month));
  }
  /** My own payslips, from paid runs only. */
  mine(): { month: string; line: Line }[] {
    const me = this.auth.currentUser?.id;
    return Object.entries(this.runs()).filter(([, r]) => r.status === 'Paid').sort((a, b) => b[0].localeCompare(a[0])).flatMap(([month, r]) => r.lines.filter(l => l.uid === me).map(line => ({ month, line })));
  }
  /** Financial year to date (April to March) from my paid payslips. */
  ytd() {
    const t = new Date(), fy = t.getMonth() >= 3 ? t.getFullYear() : t.getFullYear() - 1, from = `${fy}-04`;
    const l = this.mine().filter(p => p.month >= from);
    return { fy: `${fy}-${String(fy + 1).slice(2)}`, gross: l.reduce((n, p) => n + p.line.gross + p.line.bonus, 0), net: l.reduce((n, p) => n + p.line.net, 0), tax: l.reduce((n, p) => n + p.line.tds, 0), months: l.length };
  }
  async pdf(month: string, l: Line) {
    if (l.uid !== this.auth.currentUser?.id) this.need(this.manager);
    const { jsPDF } = await import('jspdf'), doc = new jsPDF(), co = this.tenant.companies.find(c => c.id === this.auth.companyId)?.name ?? '', u = this.tenant.user(l.uid);
    const f = (n: number) => 'Rs. ' + n.toLocaleString('en-IN'), W = 190;
    doc.setFillColor(88, 61, 230); doc.rect(0, 0, 210, 32, 'F'); doc.setTextColor(255); doc.setFont('helvetica', 'bold'); doc.setFontSize(16); doc.text(co, 20, 15);
    doc.setFontSize(10); doc.setFont('helvetica', 'normal'); doc.text(`Payslip for ${monthLabel(month)}`, 20, 23); doc.setTextColor(30);
    let y = 44; const info: [string, string][] = [['Employee', l.name], ['Designation', l.title || '-'], ['Department', l.dept || '-'], ['Joining date', u?.joinDate || '-'], ['Email', u?.email ?? '-'], ['LOP days', String(l.lopDays)]];
    info.forEach(([k, v], i) => { const x = i % 2 ? 110 : 20; if (i % 2 === 0 && i) y += 8; doc.setFont('helvetica', 'bold'); doc.text(k + ':', x, y); doc.setFont('helvetica', 'normal'); doc.text(v, x + 28, y); });
    y += 12; doc.setDrawColor(200); doc.line(20, y, W, y); y += 8;
    const col = (x: number, title: string, rows: [string, number][]) => { let yy = y; doc.setFont('helvetica', 'bold'); doc.text(title, x, yy); yy += 7; doc.setFont('helvetica', 'normal'); rows.forEach(([k, v]) => { doc.text(k, x, yy); doc.text(f(v), x + 75, yy, { align: 'right' }); yy += 7; }); return yy; };
    const e = col(20, 'EARNINGS', [['Basic', l.basic], ['HRA', l.hra], ['Other allowances', l.other], ['Bonus / adjustment', l.bonus], ['Expense reimbursement', l.reimb]]);
    const d = col(110, 'DEDUCTIONS', [['Loss of pay', l.lopAmt], ['Provident fund', l.pf], ['ESI', l.esi], ['Professional tax', l.pt], ['Income tax (TDS)', l.tds], ['Other deduction', l.otherDed]]);
    y = Math.max(e, d) + 4; doc.line(20, y, W, y); y += 8; doc.setFont('helvetica', 'bold');
    const earn = l.gross + l.bonus + l.reimb; doc.text('Total earnings', 20, y); doc.text(f(earn), 95, y, { align: 'right' }); doc.text('Total deductions', 110, y); doc.text(f(deductions(l)), 185, y, { align: 'right' });
    y += 12; doc.setFillColor(238, 235, 255); doc.rect(20, y - 7, 170, 12, 'F'); doc.setFontSize(12); doc.text('NET PAY', 25, y + 1); doc.text(f(l.net), 185, y + 1, { align: 'right' });
    y += 16; doc.setFontSize(9); doc.setFont('helvetica', 'normal'); doc.text(`Employer contributions: PF ${f(l.erPf)}, ESI ${f(l.erEsi)}.${l.adjNote ? ' Note: ' + l.adjNote : ''}`, 20, y);
    doc.text('This is a computer generated payslip and does not need a signature.', 20, y + 7); doc.save(`payslip-${l.name.replace(/\s+/g, '-').toLowerCase()}-${month}.pdf`);
  }
}
