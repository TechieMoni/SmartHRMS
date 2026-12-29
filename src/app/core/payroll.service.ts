import { Injectable, inject } from '@angular/core';
import { ActivityService } from './activity.service';
import { AttendanceService, isoDate } from './attendance.service';
import { AuditService } from './audit.service';
import { AuthService } from './auth.service';
import { ExpenseService } from './expense.service';
import { NotificationService } from './notification.service';
import { drawPayslip } from './payslip';
import { SettingsService } from './settings.service';
import { TenantService } from './tenant.service';
import { ApiService } from './api.service';

export interface Struct { basic: number; hra: number; other: number; tds: number; }
export interface Adj { bonus: number; ded: number; note: string; }
export interface Line { uid: string; name: string; title: string; dept: string; basic: number; hra: number; other: number; gross: number; bonus: number; otherDed: number; adjNote: string; reimb: number; claimIds?: string[]; lopDays: number; lopAmt: number; pf: number; esi: number; pt: number; tds: number; net: number; erPf: number; erEsi: number; }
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
  private runs() { return this.runCache; }
  run(month: string): Run | undefined { this.need(this.manager); return this.runs()[month]; }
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
  /** This payslip plus the person's paid ones before it in the same financial year, which starts in April. */
  private yearLines(month: string, l: Line) {
    const runs = this.runs(), [yr, mo] = month.split('-').map(Number), from = `${mo >= 4 ? yr : yr - 1}-04`;
    return [...Object.keys(runs).filter(m => m >= from && m < month && runs[m].status === 'Paid').flatMap(m => runs[m].lines.filter(x => x.uid === l.uid)), l];
  }
  async pdf(month: string, l: Line) {
    if (l.uid !== this.auth.currentUser?.id) this.need(this.manager);
    const { jsPDF } = await import('jspdf'), doc = new jsPDF(), all = this.tenant.users(this.auth.companyId), u = this.tenant.user(l.uid);
    drawPayslip(doc, { company: this.tenant.companies.find(c => c.id === this.auth.companyId)?.name ?? '', month: monthLabel(month), line: l, year: this.yearLines(month, l), status: this.runs()[month]?.status ?? 'Draft',
      employeeId: String(u?.displayId ?? u?.employeeCode ?? (101 + all.findIndex(x => x.id === l.uid))), email: u?.email ?? '', joined: u?.joinDate ? new Date(u.joinDate + 'T00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '' });
    doc.save(`payslip-${l.name.replace(/\s+/g, '-').toLowerCase()}-${month}.pdf`);
  }
  private line(l: any): Line {
    return { uid: l.userId ?? l.uid, name: l.name, title: l.title ?? '', dept: l.dept ?? '', basic: l.basic, hra: l.hra, other: l.other, gross: l.gross, bonus: l.bonus, otherDed: l.otherDed, adjNote: l.adjNote ?? '', reimb: l.reimb, lopDays: l.lopDays, lopAmt: l.lopAmt, pf: l.pf, esi: l.esi, pt: l.pt, tds: l.tds, net: l.net, erPf: l.erPf, erEsi: l.erEsi };
  }
}
