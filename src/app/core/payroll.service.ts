import { Injectable, inject } from '@angular/core';
import { ActivityService } from './activity.service';
import { AttendanceService, isoDate } from './attendance.service';
import { AuditService } from './audit.service';
import { AuthService } from './auth.service';
import { CompanyStore } from './company-store';
import { ExpenseService } from './expense.service';
import { NotificationService } from './notification.service';
import { drawPayslip } from './payslip';
import { SettingsService } from './settings.service';
import { TenantService } from './tenant.service';

export interface Struct { basic: number; hra: number; other: number; tds: number; }
export interface Adj { bonus: number; ded: number; note: string; }
export interface Line { uid: string; name: string; title: string; dept: string; basic: number; hra: number; other: number; gross: number; bonus: number; otherDed: number; adjNote: string; reimb: number; claimIds?: string[]; lopDays: number; lopAmt: number; pf: number; esi: number; pt: number; tds: number; net: number; erPf: number; erEsi: number; }
export interface Run { status: 'Draft' | 'Approved' | 'Paid'; preparedBy: string; approvedBy?: string; lines: Line[]; }

export const PF_RATE = 0.12, ESI_EE = 0.0075, ESI_ER = 0.0325;
export const monthLabel = (m: string) => new Date(m + '-01T00:00').toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
export const deductions = (l: Line) => l.lopAmt + l.pf + l.esi + l.pt + l.tds + l.otherDed;

@Injectable({ providedIn: 'root' })
export class PayrollService {
  private store = inject(CompanyStore); private activity = inject(ActivityService); private auth = inject(AuthService); private tenant = inject(TenantService); private att = inject(AttendanceService);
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
  /** Claims a line pays for. Lines saved before claimIds existed fall back to all of the person's unpaid claims. */
  private lineClaims(l: Line) { return l.claimIds ?? (l.reimb > 0 ? this.expenses.unpaid(l.uid).map(c => c.id) : []); }
  /** Claims already committed to another approved run that is waiting to be paid. */
  private lockedClaims(month: string) {
    return new Set(Object.entries(this.runs()).filter(([m, r]) => m !== month && r.status === 'Approved').flatMap(([, r]) => r.lines.flatMap(l => this.lineClaims(l))));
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
      if (cfg.weeklyOff.includes(new Date(date + 'T00:00').getDay()) || cfg.holidays.some(h => h.date === date)) continue; work++;
      if (date < today) people.forEach(u => { if (this.att.status(u.id, date) === 'Absent') absent[u.id] = (absent[u.id] ?? 0) + 1; });
    }
    const locked = this.lockedClaims(month), lines: Line[] = people.map(u => {
      const s = sal[u.id], e = this.estimate(s), a = adj[u.id] ?? { bonus: 0, ded: 0, note: '' }, lopDays = absent[u.id] ?? 0, lopAmt = Math.round(e.gross * lopDays / Math.max(1, work)), claims = this.expenses.unpaid(u.id).filter(c => !locked.has(c.id)), reimb = claims.reduce((n, c) => n + c.amount, 0);
      return { uid: u.id, name: u.name, title: u.title ?? '', dept: u.dept ?? '', ...s, gross: e.gross, bonus: a.bonus, otherDed: a.ded, adjNote: a.note, reimb, claimIds: claims.map(c => c.id), lopDays, lopAmt, pf: e.pf, esi: e.esi, pt: e.pt, tds: s.tds,
        net: e.gross + a.bonus - lopAmt - e.pf - e.esi - e.pt - s.tds - a.ded + reimb, erPf: e.pf, erEsi: e.gross <= cfg.esiLimit ? Math.round(e.gross * ESI_ER) : 0 };
    });
    this.put(month, { status: 'Draft', preparedBy: this.auth.currentUser!.id, lines }); this.audit.log('Payroll prepared', monthLabel(month));
  }
  approve(month: string) {
    this.need(this.approver); const r = this.runs()[month];
    if (r?.status !== 'Draft') throw new Error('Only a draft run can be approved.');
    if (r.preparedBy === this.auth.currentUser?.id) throw new Error('Someone else must approve a run you prepared.');
    const locked = this.lockedClaims(month);
    const stale = r.lines.find(l => { const open = this.expenses.unpaid(l.uid).map(c => c.id); return l.claimIds ? l.claimIds.some(id => locked.has(id) || !open.includes(id)) : l.reimb > 0; });
    if (stale) throw new Error(`Expense claims for ${stale.name} have changed or are in another payroll run. Recalculate this draft first.`);
    this.put(month, { ...r, status: 'Approved', approvedBy: this.auth.currentUser!.id }); this.audit.log('Payroll approved', monthLabel(month));
  }
  pay(month: string) {
    this.need(this.approver); const r = this.runs()[month];
    if (r?.status !== 'Approved') throw new Error('Approve the run before marking it paid.');
    this.put(month, { ...r, status: 'Paid' }); this.expenses.markPaid(r.lines.flatMap(l => this.lineClaims(l)), month);
    r.lines.forEach(l => this.notes.push(l.uid, `Your ${monthLabel(month)} payslip is ready.`, '/payroll'));
    r.lines.forEach(l => this.activity.log(l.uid, 'money', 'Payslip ready', monthLabel(month))); this.audit.log('Payroll paid', monthLabel(month));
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
  /** This payslip plus the person's paid ones before it in the same financial year, which starts in April. */
  private yearLines(month: string, l: Line) {
    const runs = this.runs(), [yr, mo] = month.split('-').map(Number), from = `${mo >= 4 ? yr : yr - 1}-04`;
    return [...Object.keys(runs).filter(m => m >= from && m < month && runs[m].status === 'Paid').flatMap(m => runs[m].lines.filter(x => x.uid === l.uid)), l];
  }
  async pdf(month: string, l: Line) {
    if (l.uid !== this.auth.currentUser?.id) this.need(this.manager);
    const { jsPDF } = await import('jspdf'), doc = new jsPDF(), all = this.tenant.users(this.auth.companyId), u = this.tenant.user(l.uid);
    drawPayslip(doc, { company: this.tenant.companies.find(c => c.id === this.auth.companyId)?.name ?? '', month: monthLabel(month), line: l, year: this.yearLines(month, l), status: this.runs()[month]?.status ?? 'Draft',
      employeeId: 'E' + (101 + all.findIndex(x => x.id === l.uid)), email: u?.email ?? '', joined: u?.joinDate ? new Date(u.joinDate + 'T00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '' });
    doc.save(`payslip-${l.name.replace(/\s+/g, '-').toLowerCase()}-${month}.pdf`);
  }
}
