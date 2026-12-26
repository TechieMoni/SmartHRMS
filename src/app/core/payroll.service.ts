import { Injectable, inject } from '@angular/core';
import { AttendanceService, isoDate } from './attendance.service';
import { AuditService } from './audit.service';
import { AuthService } from './auth.service';
import { ExpenseService } from './expense.service';
import { NotificationService } from './notification.service';
import { SettingsService } from './settings.service';
import { TenantService } from './tenant.service';
import { ApiService } from './api.service';

export interface Struct { basic: number; hra: number; other: number; tds: number; }
export interface Adj { bonus: number; ded: number; note: string; }
export interface Line { uid: string; name: string; title: string; dept: string; basic: number; hra: number; other: number; gross: number; bonus: number; otherDed: number; adjNote: string; reimb: number; lopDays: number; lopAmt: number; pf: number; esi: number; pt: number; tds: number; net: number; erPf: number; erEsi: number; }
export interface Run { status: 'Draft' | 'Approved' | 'Paid'; preparedBy: string; approvedBy?: string; lines: Line[]; }

export const PF_RATE = 0.12, ESI_EE = 0.0075, ESI_ER = 0.0325;
export const monthLabel = (m: string) => new Date(m + '-01T00:00').toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
export const deductions = (l: Line) => l.lopAmt + l.pf + l.esi + l.pt + l.tds + l.otherDed;

@Injectable({ providedIn: 'root' })
export class PayrollService {
  private auth = inject(AuthService); private tenant = inject(TenantService); private att = inject(AttendanceService);
  private notes = inject(NotificationService); private settings = inject(SettingsService); private audit = inject(AuditService); private expenses = inject(ExpenseService); private api = inject(ApiService);
  private salary: Record<string, Struct> = {};
  private runCache: Record<string, Run> = {};
  private mineCache: { month: string; line: Line }[] = [];
  get manager() { return this.auth.can('payroll.manage'); }
  get approver() { return this.auth.can('payroll.approve'); }
  private need(ok: boolean) { if (!ok) throw new Error('Your role does not allow this.'); }

  async hydrate() {
    this.mineCache = ((await this.api.get<any[]>('/payroll/my-payslips').catch(() => [])) ?? []).map(p => ({ month: p.month, line: this.line(p.line) }));
    if (!this.manager) return;
    const salaries = await this.api.get<any[]>('/payroll/salaries').catch(() => []);
    this.salary = {};
    (salaries ?? []).forEach(s => this.salary[s.userId] = { basic: s.basic, hra: s.hra, other: s.other, tds: s.tds });
    const history = await this.api.get<any[]>('/payroll/history').catch(() => []);
    this.runCache = {};
    for (const h of history ?? []) {
      const run = await this.api.get<any>(`/payroll/runs?month=${h.month}`).catch(() => null);
      if (run?.lines) this.runCache[h.month] = { status: run.status, preparedBy: run.preparedBy, approvedBy: run.approvedBy, lines: (run.lines ?? []).map((l: any) => this.line(l)) };
    }
  }

  structs() { this.need(this.manager); return this.salary; }
  employees() { this.need(this.manager); return this.tenant.users(this.auth.companyId).filter(u => u.active); }
  async saveStruct(uid: string, s: Struct) {
    this.need(this.manager);
    if (!(s.basic > 0)) throw new Error('Basic pay must be more than 0.');
    if ([s.hra, s.other, s.tds].some(v => !(v >= 0))) throw new Error('Amounts cannot be negative or blank.');
    await this.api.put(`/payroll/salaries/${uid}`, s); await this.hydrate();
  }
  estimate(s: Struct) {
    const c = this.settings.get(), gross = s.basic + s.hra + s.other, pf = Math.round(Math.min(s.basic, c.pfCeiling) * PF_RATE);
    const esi = gross <= c.esiLimit ? Math.round(gross * ESI_EE) : 0, pt = gross > c.esiLimit ? c.ptMonthly : 0;
    return { gross, pf, esi, pt, net: gross - pf - esi - pt - s.tds };
  }
  run(month: string): Run | undefined { this.need(this.manager); return this.runCache[month]; }
  status(month: string) { return this.runCache[month]?.status ?? 'Not run'; }
  history() { this.need(this.manager); return Object.entries(this.runCache).sort((a, b) => b[0].localeCompare(a[0])).map(([month, r]) => ({ month, status: r.status, count: r.lines.length, net: r.lines.reduce((n, l) => n + l.net, 0) })); }
  adjustments(_month: string) { this.need(this.manager); return {} as Record<string, Adj>; }
  async setAdjustment(month: string, uid: string, a: Adj) {
    this.need(this.manager);
    await this.api.put(`/payroll/runs/${month}/adjustments/${uid}`, a); await this.hydrate();
  }
  async prepare(month: string) { this.need(this.manager); await this.api.post(`/payroll/runs/${month}/prepare`); await this.hydrate(); }
  async approve(month: string) { this.need(this.approver); await this.api.post(`/payroll/runs/${month}/approve`); await this.hydrate(); }
  async pay(month: string) { this.need(this.approver); await this.api.post(`/payroll/runs/${month}/pay`); await this.hydrate(); }
  mine(): { month: string; line: Line }[] { return this.mineCache; }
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
  private line(l: any): Line {
    return { uid: l.userId ?? l.uid, name: l.name, title: l.title ?? '', dept: l.dept ?? '', basic: l.basic, hra: l.hra, other: l.other, gross: l.gross, bonus: l.bonus, otherDed: l.otherDed, adjNote: l.adjNote ?? '', reimb: l.reimb, lopDays: l.lopDays, lopAmt: l.lopAmt, pf: l.pf, esi: l.esi, pt: l.pt, tds: l.tds, net: l.net, erPf: l.erPf, erEsi: l.erEsi };
  }
}
