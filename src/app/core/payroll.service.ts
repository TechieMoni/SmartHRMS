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
export interface Line { uid: string; name: string; title: string; dept: string; basic: number; hra: number; other: number; gross: number; bonus: number; otherDed: number; adjNote: string; reimb: number; claimIds?: string[]; /** Set when the person joined or left during the month. */ part?: string; lopDays: number; lopAmt: number; pf: number; esi: number; pt: number; tds: number; net: number; erPf: number; erEsi: number; }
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
  /** May see runs: whoever prepares or approves them. */
  get viewer() { return this.manager || this.approver; }
  private runs() { return this.store.read<Record<string, Run>>('payruns', {}); }
  private need(ok: boolean) { if (!ok) throw new Error('Your role does not allow this.'); }
  private salaries() { return this.store.read<Record<string, Struct>>('salary', {}); }
  structs() { this.need(this.manager); return this.salaries(); }
  employees() { this.need(this.manager); return this.tenant.users(this.auth.companyId).filter(u => u.active); }
  saveStruct(uid: string, s: Struct) {
    this.need(this.manager);
    if (!(s.basic > 0)) throw new Error('Basic pay must be more than 0.');
    if ([s.hra, s.other, s.tds].some(v => !(v >= 0))) throw new Error('Amounts cannot be negative or blank.');
    if (this.estimate(s).net < 0) throw new Error('Deductions are more than the salary. Check the income tax.');
    const was = this.salaries()[uid]; if (!was || (['basic', 'hra', 'other', 'tds'] as const).some(k => was[k] !== s[k])) this.own(uid);
    this.store.write('salary', { ...this.structs(), [uid]: s }); this.audit.log('Salary structure changed', this.tenant.user(uid)?.name ?? uid);
  }
  /** What a structure produces before loss of pay, using the company's statutory settings. */
  estimate(s: Struct) {
    const c = this.settings.get(), gross = s.basic + s.hra + s.other, pf = Math.round(Math.min(s.basic, c.pfCeiling) * PF_RATE);
    const esi = gross <= c.esiLimit ? Math.round(gross * ESI_EE) : 0, pt = gross > c.esiLimit ? c.ptMonthly : 0;
    return { gross, pf, esi, pt, net: gross - pf - esi - pt - s.tds };
  }
  run(month: string): Run | undefined { this.need(this.viewer); return this.runs()[month]; }
  status(month: string) { return this.runs()[month]?.status ?? 'Not run'; }
  history() { this.need(this.viewer); return Object.entries(this.runs()).sort((a, b) => b[0].localeCompare(a[0])).map(([month, r]) => ({ month, status: r.status, count: r.lines.length, net: r.lines.reduce((n, l) => n + l.net, 0) })); }
  private put(month: string, r: Run) { this.store.write('payruns', { ...this.runs(), [month]: r }); }
  adjustments(month: string) { this.need(this.manager); return this.adjusted(month); }
  private adjusted(month: string) { return this.store.read<Record<string, Record<string, Adj>>>('payadj', {})[month] ?? {}; }
  setAdjustment(month: string, uid: string, a: Adj) {
    this.need(this.manager);
    const st = this.runs()[month]?.status; if (st && st !== 'Draft') throw new Error('This month is locked.');
    if (!(a.bonus >= 0) || !(a.ded >= 0)) throw new Error('Amounts cannot be negative.');
    if ((a.bonus > 0 || a.ded > 0) && !a.note.trim()) throw new Error('Add a note explaining the adjustment.');
    const line = this.runs()[month]?.lines.find(l => l.uid === uid);
    if (line && a.ded > 0 && line.net - line.bonus + line.otherDed + +a.bonus - +a.ded < 0) throw new Error('The deduction is more than the pay for this month.');
    const all = this.store.read<Record<string, Record<string, Adj>>>('payadj', {});
    this.store.write('payadj', { ...all, [month]: { ...(all[month] ?? {}), [uid]: { bonus: +a.bonus, ded: +a.ded, note: a.note.trim() } } });
    this.own(uid, month); this.audit.log('Payroll adjustment', `${this.tenant.user(uid)?.name}: +${a.bonus} -${a.ded}`);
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
    if (!Object.keys(this.structs()).length) throw new Error('Set salary structures first (Salaries tab).');
    const lines = this.compute(month); if (!lines.length) throw new Error(`No one with a salary was employed in ${monthLabel(month)}.`);
    // Recalculating only applies the rules again, so an approver who does it can still approve. Anyone else becomes the preparer.
    this.put(month, { status: 'Draft', preparedBy: old && this.approver ? old.preparedBy : this.auth.currentUser!.id, lines }); this.audit.log(old ? 'Payroll recalculated' : 'Payroll prepared', monthLabel(month));
  }
  /** Whoever changes an amount by hand in a draft counts as its preparer, so a second person must approve it. */
  private own(uid: string, only?: string) {
    Object.entries(this.runs()).filter(([m, r]) => r.status === 'Draft' && (!only || m === only) && r.lines.some(l => l.uid === uid)).forEach(([m, r]) => this.put(m, { ...r, preparedBy: this.auth.currentUser!.id }));
  }
  /** Everyone's pay for a month from today's salaries, attendance, adjustments and claims. Nothing is saved. */
  private compute(month: string): Line[] {
    const cfg = this.settings.get(), sal = this.salaries(), adj = this.adjusted(month), [y, m] = month.split('-').map(Number), days = new Date(y, m, 0).getDate(), today = isoDate(new Date()), first = `${month}-01`, last = `${month}-${String(days).padStart(2, '0')}`;
    // Someone who has left is still paid up to the last working day
    const people = this.tenant.users(this.auth.companyId).filter(u => sal[u.id] && (u.active || !!u.exit) && (u.joinDate || first) <= last && (u.exit?.lastDay || last) >= first);
    let work = 0; const absent: Record<string, number> = {}, away: Record<string, number> = {};
    for (let d = 1; d <= days; d++) {
      const date = `${month}-${String(d).padStart(2, '0')}`;
      if (cfg.weeklyOff.includes(new Date(date + 'T00:00').getDay()) || cfg.holidays.some(h => h.date === date)) continue; work++;
      people.forEach(u => {
        if (date < (u.joinDate || '') || (u.exit?.lastDay && date > u.exit.lastDay)) away[u.id] = (away[u.id] ?? 0) + 1;
        else if (date < today && this.att.status(u.id, date) === 'Absent') absent[u.id] = (absent[u.id] ?? 0) + 1;
      });
    }
    const locked = this.lockedClaims(month), day = (iso: string) => new Date(iso + 'T00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
    return people.map(u => {
      const s = sal[u.id], a = adj[u.id] ?? { bonus: 0, ded: 0, note: '' }, lopDays = absent[u.id] ?? 0, employed = work ? (work - (away[u.id] ?? 0)) / work : 1, worked = work ? employed - lopDays / work : 1, full = s.basic + s.hra + s.other;
      const basic = Math.round(s.basic * employed), hra = Math.round(s.hra * employed), other = Math.round(s.other * employed), gross = employed === 1 ? full : basic + hra + other, lopAmt = Math.min(gross, Math.round(full * lopDays / Math.max(1, work)));
      // PF, ESI and tax are taken from what was earned, so loss of pay lowers them too
      const earned = worked > 0 ? gross - lopAmt : 0, pf = Math.round(Math.min(s.basic * Math.max(0, worked), cfg.pfCeiling) * PF_RATE), low = full <= cfg.esiLimit, esi = low ? Math.round(earned * ESI_EE) : 0, pt = !low && earned > 0 ? cfg.ptMonthly : 0, tds = earned > 0 ? s.tds : 0;
      const claims = this.expenses.unpaid(u.id).filter(c => !locked.has(c.id)), reimb = claims.reduce((n, c) => n + c.amount, 0);
      const part = [(u.joinDate ?? '') > first ? `Joined ${day(u.joinDate!)}` : '', u.exit?.lastDay && u.exit.lastDay < last ? `Last day ${day(u.exit.lastDay)}` : ''].filter(Boolean).join(', ') || undefined;
      return { uid: u.id, name: u.name, title: u.title ?? '', dept: u.dept ?? '', ...(employed === 1 ? { basic: s.basic, hra: s.hra, other: s.other } : { basic, hra, other }), gross, bonus: a.bonus, otherDed: a.ded, adjNote: a.note, reimb, claimIds: claims.map(c => c.id), part, lopDays, lopAmt, pf, esi, pt, tds,
        net: Math.round((gross + a.bonus - lopAmt - pf - esi - pt - tds - a.ded + reimb) * 100) / 100, erPf: pf, erEsi: low ? Math.round(earned * ESI_ER) : 0 };
    });
  }
  /** Why a draft cannot be approved yet, or ''. */
  problem(month: string) {
    this.need(this.viewer); const r = this.runs()[month]; if (r?.status !== 'Draft') return '';
    const locked = this.lockedClaims(month), claims = r.lines.find(l => { const open = this.expenses.unpaid(l.uid).map(c => c.id); return l.claimIds ? l.claimIds.some(id => locked.has(id) || !open.includes(id)) : l.reimb > 0; });
    if (claims) return `Expense claims for ${claims.name} have changed or are in another payroll run. Recalculate this draft first.`;
    // Claims approved after the draft are left for the next run, so they do not count as a change
    const now = this.compute(month), same = (a: Line, b?: Line) => !!b && (['basic', 'hra', 'other', 'gross', 'bonus', 'otherDed', 'lopDays', 'lopAmt', 'pf', 'esi', 'pt', 'tds'] as const).every(k => a[k] === b[k]), moved = [...now.filter(l => !same(l, r.lines.find(x => x.uid === l.uid))), ...r.lines.filter(l => !now.some(x => x.uid === l.uid))];
    if (moved.length) return `Salary, attendance or adjustments changed for ${moved[0].name}${moved.length > 1 ? ` and ${moved.length - 1} more` : ''} after this draft. Recalculate it first.`;
    const minus = r.lines.find(l => l.net < 0); return minus ? `Deductions for ${minus.name} are more than the pay. Adjust the pay first.` : '';
  }
  approve(month: string) {
    this.need(this.approver); const r = this.runs()[month];
    if (r?.status !== 'Draft') throw new Error('Only a draft run can be approved.');
    if (r.preparedBy === this.auth.currentUser?.id) throw new Error('Someone else must approve a run you prepared.');
    const problem = this.problem(month); if (problem) throw new Error(problem);
    this.put(month, { ...r, status: 'Approved', approvedBy: this.auth.currentUser!.id }); this.audit.log('Payroll approved', monthLabel(month));
  }
  /** Unlocks an approved run that has a mistake. A paid run stays locked. */
  reopen(month: string) {
    this.need(this.approver); const r = this.runs()[month];
    if (r?.status !== 'Approved') throw new Error('Only an approved run that is not paid can go back to draft.');
    this.put(month, { ...r, status: 'Draft', approvedBy: undefined }); this.audit.log('Payroll sent back to draft', monthLabel(month));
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
    if (l.uid !== this.auth.currentUser?.id) this.need(this.viewer);
    const { jsPDF } = await import('jspdf'), doc = new jsPDF(), all = this.tenant.users(this.auth.companyId), u = this.tenant.user(l.uid);
    drawPayslip(doc, { company: this.tenant.companies.find(c => c.id === this.auth.companyId)?.name ?? '', month: monthLabel(month), line: l, year: this.yearLines(month, l), status: this.runs()[month]?.status ?? 'Draft',
      employeeId: 'E' + (101 + all.findIndex(x => x.id === l.uid)), email: u?.email ?? '', joined: u?.joinDate ? new Date(u.joinDate + 'T00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '' });
    doc.save(`payslip-${l.name.replace(/\s+/g, '-').toLowerCase()}-${month}.pdf`);
  }
}
