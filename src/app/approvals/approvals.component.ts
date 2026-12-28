import { Component, ElementRef, HostListener, ViewChild, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AttendanceService } from '../core/attendance.service';
import { ExpenseService } from '../core/expense.service';
import { LeaveService } from '../core/leave.service';
import { TenantService } from '../core/tenant.service';
import { lineName, TimesheetService, total } from '../core/timesheet.service';
import { ToastService } from '../core/toast.service';

type Decision = 'Approved' | 'Rejected';
interface Item { id: string; src: 'leave' | 'reg' | 'exp' | 'ts'; name: string; kind: string; summary: string; details: [string, string][]; status: string; by?: string; note?: string; }

const day = (s: string) => new Date(s + 'T00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const span = (a: string, b: string) => a === b ? day(a) : `${day(a)} to ${day(b)}`;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? '' : 's'}`;

@Component({ selector: 'app-approvals', templateUrl: './approvals.component.html' })
export class ApprovalsComponent {
  private leave = inject(LeaveService); private att = inject(AttendanceService); private exp = inject(ExpenseService); private ts = inject(TimesheetService);
  private tenant = inject(TenantService); private toast = inject(ToastService); private route = inject(ActivatedRoute);
  @ViewChild('dialog') set dialog(d: ElementRef<HTMLElement> | undefined) { d?.nativeElement.focus(); }
  kind = 'All'; kinds = ['All', 'Leave', 'Regularization', 'Expense', 'Timesheet']; view: 'Waiting' | 'Decided' = 'Waiting';
  items: Item[] = this.load();
  sel: Item | null = null; choice: Decision | null = null; note = ''; error = '';
  constructor() {
    const key = this.route.snapshot.queryParamMap.get('review'), item = key && this.items.find(i => `${i.src}:${i.id}` === key);
    if (item) this.review(item);
  }
  get list() { return this.items.filter(i => (this.kind === 'All' || i.kind === this.kind) && (i.status === 'Pending') === (this.view === 'Waiting')); }
  count(k: string) { return this.items.filter(i => (k === 'All' || i.kind === k) && i.status === 'Pending').length; }
  async set(i: Item, s: 'Approved' | 'Rejected') {
    try {
      if (i.src === 'reg') await this.att.decide(i.id!, s); else if (i.src === 'exp') await this.exp.decide(i.id!, s);
      else if (i.src === 'ts') { const [u, w] = i.id!.split('|'); let why = ''; if (s === 'Rejected') { why = window.prompt('Reason for rejecting this timesheet?') ?? ''; if (!why.trim()) { this.toast.err('A reason is required to reject.'); return; } } await this.ts.decide(u, w, s, why); }
      else await this.leave.decide(i.id!, s);
      this.toast.ok(`${i.kind} ${s.toLowerCase()}.`);
    } catch (e: any) { this.toast.err(e.message); }
    this.items = this.load();
  }

  private load(): Item[] {
    const n = (id?: string) => this.tenant.user(id ?? '')?.name ?? '', leaves = this.leave.queue(), projects = this.ts.projects();
    const alsoOff = (l: { userId: string; from: string; to: string }) => [...new Set(leaves.filter(o => o.userId !== l.userId && o.status === 'Approved' && o.from <= l.to && o.to >= l.from).map(o => n(o.userId)))].join(', ') || 'Nobody';
    return [
      ...leaves.filter(l => l.status !== 'Cancelled').map((l): Item => ({ id: l.id, src: 'leave', kind: 'Leave', status: l.status, by: n(l.decidedBy), note: l.note, name: n(l.userId),
        summary: `${l.type} leave, ${span(l.from, l.to)} (${plural(l.days, 'day')})`,
        details: [['Leave type', l.type], ['Dates', span(l.from, l.to)], ['Length', plural(l.days, 'working day') + (l.halfDay ? `, ${l.halfDay.toLowerCase()}` : '')], ['Reason given', l.reason], ['Others you approve for who are off then', alsoOff(l)]] })),
      ...this.att.queue().map((r): Item => ({ id: r.id, src: 'reg', kind: 'Regularization', status: r.status, by: n(r.decidedBy), note: r.note, name: n(r.userId),
        summary: `${r.category}, ${day(r.date)}`,
        details: [['Date', day(r.date)], ['Category', r.category], ['Corrected time', `${r.in} to ${r.out}`], ['Reason given', r.reason], ['If approved', 'These times replace the attendance record for that day.']] })),
      ...this.exp.queue().filter(c => c.status !== 'Withdrawn').map((c): Item => ({ id: c.id, src: 'exp', kind: 'Expense', status: c.status === 'Reimbursed' ? 'Approved' : c.status, by: n(c.decidedBy), note: c.note, name: n(c.userId),
        summary: `₹${c.amount.toLocaleString('en-IN')} for ${c.cat}, ${day(c.date)}`,
        details: [['Amount', `₹${c.amount.toLocaleString('en-IN')}`], ['Category', c.cat], ['Spent on', day(c.date)], ['Description', c.desc], ['If approved', c.status === 'Reimbursed' ? 'Already paid with salary.' : 'It is added to the next payroll.']] })),
      ...this.ts.queue().map((t): Item => ({ id: `${t.uid}|${t.week}`, src: 'ts', kind: 'Timesheet', status: t.sheet.status === 'Submitted' ? 'Pending' : t.sheet.status, by: n(t.sheet.decidedBy), note: t.sheet.reason, name: n(t.uid),
        summary: `Week of ${day(t.week)}, ${plural(total(t.sheet), 'hour')}`,
        details: [['Week starting', day(t.week)], ['Total', plural(total(t.sheet), 'hour')], ...t.sheet.lines.map((l): [string, string] => [lineName(l, projects), plural(l.hours.reduce((a, b) => a + (+b || 0), 0), 'hour') + (l.note ? `: ${l.note}` : '')])] }))
    ];
  }
}
