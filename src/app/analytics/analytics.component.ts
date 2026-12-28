import { Component, inject } from '@angular/core';
import { AttendanceService, isoDate } from '../core/attendance.service';
import { CompanyStore } from '../core/company-store';
import { ExpenseService } from '../core/expense.service';
import { LeaveService } from '../core/leave.service';
import { MetricsService } from '../core/metrics.service';
import { PayrollService, monthLabel } from '../core/payroll.service';
import { TenantService } from '../core/tenant.service';
import { TimesheetService } from '../core/timesheet.service';
import { Daily, Group, Row, Tone } from './chart-card.component';

type Pair = [string, number];
type Order = [string, Tone][];
/** Fixed order and colour for each status, so a status always looks the same. */
const ATT: Order = [['Present', 'good'], ['Late', 'warn'], ['Absent', 'bad'], ['Leave', 'away']];
const PEOPLE: Order = [['Active', 'good'], ['Onboarding', 'warn'], ['Probation', 'away'], ['Disabled', 'none']];
const LEAVE: Order = [['Approved', 'good'], ['Pending', 'warn'], ['Rejected', 'bad'], ['Cancelled', 'none']];
const CLAIM: Order = [['Reimbursed', 'good'], ['Pending', 'warn'], ['Rejected', 'bad'], ['Approved', 'away'], ['Withdrawn', 'none']];
const TENURE = ['Under 1 year', '1 to 3 years', '3+ years', 'Join date not set'];
const DAYS: [string, string] = ['day', 'days'], PPL: [string, string] = ['person', 'people'], REQ: [string, string] = ['request', 'requests'];
const inr = (v: number) => '₹ ' + v.toLocaleString('en-IN');
const pctOf = (part: number, all: number) => all ? Math.round(part / all * 100) : 0;

@Component({ selector: 'app-analytics', templateUrl: './analytics.component.html' })
export class AnalyticsComponent {
  private tenant = inject(TenantService); private att = inject(AttendanceService); private leave = inject(LeaveService); private metrics = inject(MetricsService);
  private store = inject(CompanyStore); private pay = inject(PayrollService); private exp = inject(ExpenseService); private ts = inject(TimesheetService);
  tabs = ['Overview', 'Attendance', 'Leave', 'People', 'Finance', 'Hiring']; tab = 'Overview'; month = isoDate(new Date()).slice(0, 7);
  kpis: { label: string; value: string; note: string; tone: string }[] = []; daily: Daily[] = []; data: Record<string, Group[]> = {}; groups: Group[] = [];
  dailyChart!: Group; table = false;
  constructor() { this.build(); }
  setMonth(m: string) { if (m) { this.month = m; this.build(); } }
  shift(n: number) { const [y, m] = this.month.split('-').map(Number); this.setMonth(isoDate(new Date(y, m - 1 + n, 1)).slice(0, 7)); }
  pick(t: string) { this.tab = t; this.groups = this.data[t] ?? []; }
  private rows(pairs: Pair[], text?: (v: number) => string): Row[] { const max = Math.max(1, ...pairs.map(p => p[1])); return pairs.map(([label, value]) => ({ label, value, pct: Math.round(value / max * 100), text: text?.(value) })); }
  private tally(items: string[]) { const m = new Map<string, number>(); items.forEach(i => m.set(i, (m.get(i) ?? 0) + 1)); return [...m.entries()].sort((a, b) => b[1] - a[1]); }
  /** Parts of a whole, in the fixed status order. Unknown statuses are kept, in grey. */
  private split(order: Order, pairs: Pair[]): Row[] {
    const at = (l: string) => { const i = order.findIndex(o => o[0] === l); return i < 0 ? order.length : i; };
    return this.rows([...pairs].sort((a, b) => at(a[0]) - at(b[0]))).map(r => ({ ...r, tone: order[at(r.label)]?.[1] ?? 'none' }));
  }
  private safe<T>(fn: () => T, fallback: T): T { try { return fn(); } catch { return fallback; } }
  private lastMonths(n: number) { const [y, m] = this.month.split('-').map(Number); return Array.from({ length: n }, (_, i) => isoDate(new Date(y, m - 1 - (n - 1 - i), 1)).slice(0, 7)); }

  private attMonth(m: string) {
    const [y, mo] = m.split('-').map(Number), last = new Date(y, mo, 0).getDate(), today = isoDate(new Date()), users = this.metrics.people();
    const daily: Daily[] = [], mix: Record<string, number> = {}, dept: Record<string, [number, number]> = {};
    for (let d = 1; d <= last; d++) {
      const date = `${m}-${String(d).padStart(2, '0')}`; if (date > today) break;
      const row: Daily = { d, present: 0, late: 0, absent: 0, leave: 0, total: 0 };
      for (const u of users) {
        const s = this.att.status(u.id, date);
        if (s === 'Present') row.present++; else if (s === 'Late') row.late++; else if (s === 'Absent') row.absent++; else if (s === 'Leave') row.leave++; else continue;
        mix[s] = (mix[s] ?? 0) + 1; row.total++;
        if (s !== 'Leave') { const k = u.dept || 'No department', c = dept[k] ?? [0, 0]; c[1]++; if (s !== 'Absent') c[0]++; dept[k] = c; }
      }
      if (row.total) daily.push(row);
    }
    const ok = (mix['Present'] ?? 0) + (mix['Late'] ?? 0), all = ok + (mix['Absent'] ?? 0);
    return { daily, mix, worked: all, lastDay: last, rate: pctOf(ok, all), late: pctOf(mix['Late'] ?? 0, ok), dept };
  }

  private build() {
    const users = this.metrics.people(), m = this.month, cur = this.attMonth(m), prev = this.attMonth(this.lastMonths(2)[0]);
    this.daily = cur.daily;
    const worst = [...cur.daily].sort((a, b) => b.absent - a.absent)[0];
    this.dailyChart = { title: `Who came in each day, ${monthLabel(m)}`, kind: 'days', rows: [], days: cur.daily, lastDay: cur.lastDay,
      takeaway: !cur.worked ? 'Everyone recorded so far was on leave.' : `${cur.rate}% attendance. ${cur.late}% of arrivals were late.` + (worst.absent ? ` Most absences: day ${worst.d} (${worst.absent}).` : ' Nobody was absent.') };
    const leaves = this.leave.company(), inMonth = leaves.filter(l => l.from.startsWith(m));
    const courses = this.store.read<{ dept: string; done: Record<string, string> }[]>('courses', []);
    const trainPct = (() => { let a = 0, d = 0; courses.forEach(c => users.filter(u => !c.dept || u.dept === c.dept).forEach(u => { a++; if (c.done[u.id]) d++; })); return pctOf(d, a); })();
    const jobs = this.store.read<{ id: string; title: string; open: boolean; openings: number }[]>('jobs', []), cands = this.store.read<{ stage: number; jobId: string; source?: string }[]>('cands', []);
    const delta = cur.rate - prev.rate;
    this.kpis = [
      { label: 'Headcount', value: String(this.metrics.headcount()), note: `${this.metrics.presentToday()} checked in today`, tone: 'bg-brand text-white' },
      { label: 'Attendance rate', value: cur.worked ? `${cur.rate}%` : '–', note: !cur.worked ? 'Nothing recorded for this month' : prev.worked ? `${delta >= 0 ? '+' : ''}${delta} pts vs last month` : 'No earlier month to compare', tone: 'bg-mint text-ink' },
      { label: 'Late arrivals', value: cur.worked ? `${cur.late}%` : '–', note: 'Of days worked this month', tone: 'bg-sun text-ink' },
      { label: 'On leave today', value: String(this.metrics.onLeaveToday()), note: `${this.metrics.pendingLeave()} leave requests open`, tone: 'bg-white text-ink border border-ink/10' },
      { label: 'Pending approvals', value: String(this.metrics.approvalsPending()), note: 'Leave, claims, timesheets and more', tone: 'bg-white text-ink border border-ink/10' },
      { label: 'Open helpdesk tickets', value: String(this.metrics.openTickets()), note: 'Waiting for a reply', tone: 'bg-white text-ink border border-ink/10' },
      { label: 'Training completion', value: `${trainPct}%`, note: `${courses.length} courses`, tone: 'bg-white text-ink border border-ink/10' },
      { label: 'Open jobs', value: String(jobs.filter(j => j.open).length), note: `${cands.filter(c => c.stage >= 0 && c.stage < 4).length} candidates in process`, tone: 'bg-white text-ink border border-ink/10' }
    ];
    const days = (l: { days: number }[]) => l.reduce((n, x) => n + x.days, 0), approved = leaves.filter(l => l.status === 'Approved'), approvedNow = approved.filter(l => l.from.startsWith(m));
    const sumBy = <T>(items: T[], key: (x: T) => string, val: (x: T) => number): Pair[] => { const t = new Map<string, number>(); items.forEach(x => t.set(key(x), (t.get(key(x)) ?? 0) + val(x))); return [...t.entries()].sort((a, b) => b[1] - a[1]); };
    const tenure = (u: { joinDate?: string }) => { if (!u.joinDate) return 'Join date not set'; const y = (Date.now() - Date.parse(u.joinDate)) / 3.154e10; return y < 1 ? 'Under 1 year' : y < 3 ? '1 to 3 years' : '3+ years'; };
    const six = this.lastMonths(6), mon = (x: string) => monthLabel(x).slice(0, 3), perMonth = (f: (x: string) => number) => this.rows(six.map((x): Pair => [mon(x), f(x)]));
    const payHist = this.safe(() => this.pay.history().filter(h => six.includes(h.month)).reverse(), []);
    const claims = this.safe(() => this.exp.all().filter(c => c.date.startsWith(m)), []);
    const sheets = this.safe(() => this.ts.all().filter(x => x.week.startsWith(m) && x.sheet.status === 'Approved'), []);
    const projects = this.ts.projects(), hours: Record<string, number> = {}; let bill = 0, allH = 0;
    sheets.forEach(x => x.sheet.lines.forEach(l => { const h = l.hours.reduce((a, b) => a + (+b || 0), 0), p = projects.find(q => q.id === l.projectId), name = p?.name ?? 'Other'; hours[name] = (hours[name] ?? 0) + h; allH += h; if (p?.billable) bill += h; }));
    const stages = ['Applied', 'Screening', 'Interview', 'Offer', 'Hired'], reached = stages.map((_, i) => cands.filter(c => c.stage >= i).length);
    const deptRate = Object.entries(cur.dept).map(([label, [ok, all]]): Row => ({ label, value: pctOf(ok, all), pct: pctOf(ok, all), text: `${pctOf(ok, all)}%`, note: `${ok} of ${all} working days` })).sort((a, b) => b.value - a.value);
    const high = deptRate[0], low = deptRate[deptRate.length - 1], tenures = new Map(this.tally(users.map(tenure)));
    const mix: Group = { title: `Attendance mix, ${monthLabel(m)}`, kind: 'split', unit: DAYS, hint: 'One person on one day counts as 1 day', rows: this.split(ATT, Object.entries(cur.mix)) };
    const outcomes: Group = { title: `Leave requests, ${monthLabel(m)}`, kind: 'split', unit: REQ, rows: this.split(LEAVE, this.tally(inMonth.map(l => l.status))) };
    this.data = {
      Overview: [
        { title: 'People by status', kind: 'split', unit: PPL, rows: this.split(PEOPLE, this.tally(users.map(u => u.status || 'Active'))) }, mix, outcomes],
      Attendance: [mix,
        { title: 'Attendance rate by department', kind: 'bars', hint: 'Days present or late, out of all working days', rows: deptRate, takeaway: high && low.value < high.value ? `Highest: ${high.label} (${high.text}). Lowest: ${low.label} (${low.text}).` : undefined }],
      Leave: [
        { title: `Leave days by type, ${monthLabel(m)}`, kind: 'bars', unit: DAYS, hint: 'Approved leave only', rows: this.rows(sumBy(approvedNow, l => l.type, l => l.days)) },
        { title: 'Approved leave days, last 6 months', kind: 'columns', unit: DAYS, rows: perMonth(x => days(approved.filter(l => l.from.startsWith(x)))) }, outcomes,
        { title: `Most leave taken, ${monthLabel(m)}`, kind: 'bars', unit: DAYS, hint: 'Top 5 people, approved leave only', rows: this.rows(sumBy(approvedNow, l => this.tenant.user(l.userId)?.name ?? 'Unknown', l => l.days).slice(0, 5)) }],
      People: [
        { title: 'People by department', kind: 'bars', unit: PPL, rows: this.rows(this.tally(users.map(u => u.dept || 'No department'))) },
        { title: 'People by role', kind: 'bars', unit: PPL, rows: this.rows(this.tally(users.map(u => this.tenant.role(u.roleId)?.name ?? 'No role'))) },
        { title: 'New joiners, last 6 months', kind: 'columns', unit: PPL, rows: perMonth(x => users.filter(u => u.joinDate?.startsWith(x)).length) },
        { title: 'How long people have been here', kind: 'bars', unit: PPL, rows: this.rows(TENURE.filter(t => tenures.has(t)).map((t): Pair => [t, tenures.get(t)!])) }],
      Finance: [
        { title: 'Net payroll, last 6 months', kind: 'columns', hint: 'Take-home pay for everyone. Months without a payroll run are not shown.', rows: this.rows(payHist.map((h): Pair => [mon(h.month), h.net]), inr) },
        { title: `Expense claims by category, ${monthLabel(m)}`, kind: 'bars', hint: 'All claims, including pending and rejected', rows: this.rows(sumBy(claims, c => c.cat, c => c.amount), inr) },
        { title: `Expense claims by status, ${monthLabel(m)}`, kind: 'split', unit: ['claim', 'claims'], rows: this.split(CLAIM, this.tally(claims.map(c => c.status))) },
        { title: `Approved hours by project, ${monthLabel(m)}`, kind: 'bars', hint: allH ? `${pctOf(bill, allH)}% billable` : undefined, rows: this.rows(Object.entries(hours).sort((a, b) => b[1] - a[1]), v => v + ' h') }],
      Hiring: [
        { title: 'Hiring funnel', kind: 'bars', unit: PPL, hint: 'How many candidates reached each stage', takeaway: `${reached[4]} of ${reached[0]} candidates hired (${pctOf(reached[4], reached[0])}%).`, rows: this.rows(stages.map((s, i): Pair => [s, reached[i]])).map((r, i) => ({ ...r, note: i && reached[i - 1] ? `${pctOf(r.value, reached[i - 1])}% of the stage before` : undefined })) },
        { title: 'Candidates by job', kind: 'bars', unit: ['candidate', 'candidates'], rows: this.rows(jobs.map((j): Pair => [j.title, cands.filter(c => c.jobId === j.id && c.stage >= 0).length]).sort((a, b) => b[1] - a[1])) }]
    };
    this.pick(this.tab);
  }
  exportCsv() {
    const q = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`, out: string[] = ['Section,Label,Value'];
    if (this.tab === 'Attendance') this.daily.forEach(d => out.push(['Daily', `Day ${d.d}`, `present ${d.present}, late ${d.late}, absent ${d.absent}, leave ${d.leave}`].map(q).join(',')));
    this.groups.forEach(g => g.rows.forEach(r => out.push([g.title, r.label, r.value].map(q).join(','))));
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\uFEFF' + out.join('\r\n')], { type: 'text/csv' })); a.download = `analytics-${this.tab.toLowerCase()}-${this.month}.csv`; a.click(); URL.revokeObjectURL(a.href);
  }
}
