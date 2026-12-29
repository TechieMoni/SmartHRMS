import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { AuthService } from '../core/auth.service';
import { AttendanceService, clock, dur, isoDate } from '../core/attendance.service';
import { TenantService } from '../core/tenant.service';
import { ToastService } from '../core/toast.service';

const toMin = (t: string) => +t.slice(0, 2) * 60 + +t.slice(3, 5);
const days = (n: number) => `${n} ${n === 1 ? 'day' : 'days'}`;
interface AttendanceDay { d: number; s: string; cls: string; today: boolean; date: string; }
const CLS: Record<string, string> = {
  Present: 'bg-mint/25 border-mint/30 text-ink', Late: 'bg-sun/45 border-sun/50 text-ink', Leave: 'bg-rose/20 border-rose/25 text-ink',
  Absent: 'bg-rose/60 border-rose/70 text-ink', Scheduled: 'bg-brand-soft/70 border-brand/15 text-brand', Weekend: 'bg-ink/5 border-ink/5 text-ink/60', Holiday: 'bg-sun/20 border-sun/30 text-ink/60'
};

@Component({ selector: 'app-attendance', templateUrl: './attendance.component.html' })
export class AttendanceComponent implements OnInit, OnDestroy {
  private toast = inject(ToastService); private timer?: ReturnType<typeof setInterval>;
  private att = inject(AttendanceService); private auth = inject(AuthService); private tenant = inject(TenantService);
  heads = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  legend = [['Present', 'bg-mint'], ['Late', 'bg-sun'], ['Leave', 'bg-rose'], ['Weekend', 'bg-ink/15'], ['Holiday', 'bg-sun/40'], ['Absent', 'bg-rose/70'], ['Scheduled', 'bg-brand-soft']];
  monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  me = this.auth.currentUser!;
  viewId = this.me.id;
  team = this.tenant.scope();
  monthIndex = new Date().getMonth(); year = new Date().getFullYear();
  blanks: number[] = []; days: AttendanceDay[] = []; summary: { label: string; value: string; note: string; pct: number; tone: string }[] = [];
  rhythm: { day: string; date: number; status: string; hours: string }[] = [];
  regularizationModal = false; selectedDay: AttendanceDay | null = null;
  regularizationReason = ''; regularizationError = ''; regularizationCategory = ''; regularizationPunchIn = ''; regularizationPunchOut = '';
  regularizationStatus = 'Draft';
  selectedDateLabel = ''; selectedWorkingHours = '—'; workingHours = '—'; workProgress = 0;
  punchIn = '-'; punchOut = '-'; dayTarget = ''; showInsights = false; dayNoteLong = ''; dayFields: { label: string; value: string }[] = []; dayNote = ''; shiftLabel = ''; shiftShort = ''; streak = 0; todayLabel = ''; atWork = false; canIn = false; canOut = false; headline = ''; summaryText = ''; onTimePercentage = 0; currentDateLabel = '';
  firstName = this.me.name.split(' ')[0]; initials = this.me.initials;

  constructor() { this.buildMonth(); }
  /** Keeps today's hours moving while the page is open. */
  ngOnInit() { this.timer = setInterval(() => { this.loadToday(); if (this.selectedDay?.today) this.loadHours(this.selectedDay); }, 30000); }
  ngOnDestroy() { clearInterval(this.timer); }
  get monthTitle() { return `${this.monthNames[this.monthIndex]} ${this.year}`; }
  get isSelf() { return this.viewId === this.me.id; }
  get exceptionDays() { return this.days.filter(d => d.s === 'Late' || d.s === 'Absent'); }
  /** Today's punches, so the insights update after a check-in or check-out. */
  get stamp() { const r = this.att.rec(this.viewId, isoDate(new Date())); return `${r.in ?? ''}-${r.out ?? ''}`; }
  get canFix() { const d = this.selectedDay; return !!d && this.isSelf && (d.s === 'Late' || d.s === 'Absent') && !this.request(d); }
  /** Goes to a date chosen in the date picker, changing the month when needed. */
  pickDate(iso: string) {
    if (!/^\d{4}-\d\d-\d\d$/.test(iso)) return;
    const [y, m, d] = iso.split('-').map(Number);
    if (y !== this.year || m - 1 !== this.monthIndex) { this.year = y; this.monthIndex = m - 1; this.buildMonth(); }
    this.selectDay(this.days[d - 1]);
  }
  get waiting() { return this.exceptionDays.filter(d => !this.request(d)).length; }
  get viewName() { return this.isSelf ? this.firstName : this.tenant.user(this.viewId)?.name.split(' ')[0]; }

  view(id: string) {
    this.viewId = id; this.firstName = this.tenant.user(id)?.name.split(' ')[0] ?? '';
    this.initials = (this.tenant.user(id)?.name ?? '').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
    this.buildMonth();
  }
  goToday() { this.monthIndex = new Date().getMonth(); this.year = new Date().getFullYear(); this.buildMonth(); }
  shiftMonth(delta: number) {
    this.monthIndex += delta;
    if (this.monthIndex < 0) { this.monthIndex = 11; this.year--; }
    if (this.monthIndex > 11) { this.monthIndex = 0; this.year++; }
    this.buildMonth();
  }
  private fmt(t?: string) { if (!t) return '-'; const h = +t.slice(0, 2); return `${String(h % 12 || 12).padStart(2, '0')}:${t.slice(3)} ${h < 12 ? 'AM' : 'PM'}`; }
  /** Minutes worked that day. Today counts up until check-out. */
  private worked(date: string) {
    const r = this.att.rec(this.viewId, date), now = new Date();
    return r.in && !r.out && date === isoDate(now) ? Math.max(0, now.getHours() * 60 + now.getMinutes() - toMin(r.in)) : this.att.minutes(r);
  }
  private hours(date: string) { const r = this.att.rec(this.viewId, date); return r.in && r.out ? dur(this.att.minutes(r)) : r.in ? (date === isoDate(new Date()) ? 'In progress' : 'No punch-out') : '—'; }
  /** The correction request that still counts for a day, if any. */
  request(day: AttendanceDay) { const q = this.att.reg(this.viewId, day.date); return q && q.status !== 'Rejected' ? q : undefined; }
  exceptionNote(day: AttendanceDay) {
    const r = this.att.rec(this.viewId, day.date), q = this.att.reg(this.viewId, day.date); if (day.s === 'Absent') return r.in ? `In at ${this.fmt(r.in)}, no punch-out` : q?.status === 'Rejected' ? 'Request rejected' : 'No punches recorded';
    const late = r.in ? toMin(r.in) - toMin(this.att.shiftStart(this.viewId, day.date)) : 0; return late > 0 ? `${this.fmt(r.in)}, ${late < 60 ? late + ' min' : dur(late)} late` : 'Late punch-in';
  }
  dayTitle(day: AttendanceDay) { const r = this.att.rec(this.viewId, day.date), q = this.request(day); return [`${day.d} ${this.monthTitle}`, day.s, r.in ? `in ${this.fmt(r.in)}` : '', r.out ? `out ${this.fmt(r.out)}` : '', r.in ? this.hours(day.date) : '', q ? `correction ${q.status.toLowerCase()}` : ''].filter(Boolean).join(', '); }

  private buildMonth() {
    const uid = this.viewId, today = new Date(), todayIso = isoDate(today);
    const count = new Date(this.year, this.monthIndex + 1, 0).getDate();
    this.blanks = Array.from({ length: new Date(this.year, this.monthIndex, 1).getDay() }, (_, i) => i);
    this.currentDateLabel = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).format(today);
    this.days = Array.from({ length: count }, (_, i) => {
      const d = i + 1, date = isoDate(new Date(this.year, this.monthIndex, d)), s = this.att.status(uid, date);
      return { d, s, date, cls: CLS[s] ?? 'bg-white border-ink/10 text-ink/35', today: date === todayIso };
    });
    const n = (s: string) => this.days.filter(d => d.s === s).length;
    const worked = this.days.filter(d => d.s === 'Present' || d.s === 'Late').map(d => this.att.minutes(this.att.rec(uid, d.date))).filter(m => m > 0);
    const avg = worked.length ? Math.round(worked.reduce((a, b) => a + b, 0) / worked.length) : 0;
    const here = n('Present') + n('Late'), soFar = this.days.filter(d => d.date <= todayIso && ['Present', 'Late', 'Leave', 'Absent'].includes(d.s)).length, full = this.att.shiftMinutes(uid, todayIso), pct = (a: number, b: number) => b ? Math.min(100, Math.round(a / b * 100)) : 0;
    const taken = this.days.filter(d => d.s === 'Leave' && d.date <= todayIso).length;
    this.summary = [
      { label: 'Present', value: days(here), note: `Of ${soFar} working ${soFar === 1 ? 'day' : 'days'} so far`, pct: pct(here, soFar), tone: 'bg-mint/20 text-ink' },
      { label: 'Late arrivals', value: days(n('Late')), note: `${pct(n('Late'), here)}% of days present`, pct: pct(n('Late'), here), tone: 'bg-sun/35 text-ink' },
      { label: 'Leave', value: days(n('Leave')), note: n('Leave') ? `${taken} taken, ${n('Leave') - taken} still to come` : 'None this month', pct: pct(taken, soFar), tone: 'bg-rose/20 text-ink' },
      { label: 'Avg. workday', value: dur(avg), note: `Full day is ${dur(full)}`, pct: pct(avg, full), tone: 'bg-brand-soft text-brand' }
    ];
    this.onTimePercentage = n('Present') + n('Late') ? Math.round(n('Present') / (n('Present') + n('Late')) * 100) : 0;
    this.streak = 0;
    for (let d = new Date(); this.streak < 365; d.setDate(d.getDate() - 1)) {
      const s = this.att.status(uid, isoDate(d));
      if (s === 'Present') this.streak++; else if (s === 'Weekend' || s === 'Holiday' || s === 'Scheduled' || s === 'Leave') continue; else break;
    }
    const who = this.isSelf ? 'You were' : `${this.viewName} was`;
    this.headline = !here ? 'No attendance recorded this month.' : this.onTimePercentage >= 90 ? (this.isSelf ? 'Your work rhythm is looking strong.' : 'Work rhythm is looking strong.') : this.onTimePercentage >= 70 ? 'Mostly on time, with a few late starts.' : 'Late starts are adding up.';
    this.summaryText = here ? `${who} on time on ${n('Present')} of ${days(here)} in ${this.monthTitle} (${this.onTimePercentage}%).` : `Nothing to show for ${this.monthTitle} yet.`;
    this.loadToday();
    const anchor = this.monthIndex === today.getMonth() && this.year === today.getFullYear() ? today : new Date(this.year, this.monthIndex, 15);
    const mon = new Date(anchor); mon.setDate(anchor.getDate() - ((anchor.getDay() + 6) % 7));
    this.rhythm = Array.from({ length: 7 }, (_, i) => {
      const dt = new Date(mon); dt.setDate(mon.getDate() + i);
      const date = isoDate(dt), s = this.att.status(uid, date);
      const status = date === todayIso ? 'current' : s === 'Leave' || s === 'Absent' ? 'leave' : s === 'Late' ? 'late' : s === 'Weekend' || !s ? 'weekend' : s === 'Holiday' ? 'holiday' : s === 'Scheduled' ? 'scheduled' : 'complete';
      return { day: new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(dt), date: dt.getDate(), status, hours: this.att.rec(uid, date).in ? this.hours(date) : ['Scheduled', 'Holiday', 'Leave', 'Absent'].includes(s) ? s : s === 'Weekend' ? 'Off' : '—' };
    });
    this.selectDay(this.days.find(d => d.today) ?? this.days.find(d => d.s !== 'Weekend') ?? this.days[0]);
  }

  selectDay(day: AttendanceDay) {
    this.selectedDay = day;
    this.selectedDateLabel = new Intl.DateTimeFormat('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(day.date + 'T00:00'));
    const r = this.att.rec(this.viewId, day.date);
    this.punchIn = this.fmt(r.in); this.punchOut = this.fmt(r.out);
    const sh = this.att.shift(this.viewId, day.date); this.shiftLabel = `${this.fmt(sh.start)} to ${this.fmt(sh.end)}`; this.shiftShort = `${sh.start}–${sh.end}`;
    this.loadHours(day);
  }
  private loadHours(day: AttendanceDay) {
    const r = this.att.rec(this.viewId, day.date), full = this.att.shiftMinutes(this.viewId, day.date), live = !!r.in && !r.out && day.today, m = this.worked(day.date);
    const x = this.att.day(this.viewId, day.date), f = (label: string, value: string) => ({ label, value });
    this.dayFields = [f('First In', x.in ?? '-'), f('Last Out', x.out ?? '-'), f('Late In', clock(x.late)), f('Early Out', clock(x.early)), f('Total Work Hrs', clock(x.total)), f('Break Hrs', clock(x.breaks)), f('Actual Work Hrs', clock(x.actual)), f('Work Hours in Shift Time', clock(x.inShift)), f('Shortfall Hrs', clock(x.short)), f('Excess Hrs', clock(x.excess))];
    this.dayNoteLong = x.live ? 'Still at work, final after check-out' : this.att.missingOut(this.viewId, day.date) ? 'No punch-out' : day.s;
    this.selectedWorkingHours = live ? dur(m) : this.hours(day.date); this.workingHours = this.selectedWorkingHours; this.dayTarget = dur(full);
    this.workProgress = Math.min(100, Math.round(m / full * 100)); this.dayNote = live ? 'So far' : !r.in ? (day.s || 'No record') : '';
  }
  /** Today's state of the person on screen, whatever day is selected. */
  private loadToday() {
    const date = isoDate(new Date()), r = this.att.rec(this.viewId, date), s = this.att.status(this.viewId, date), own = this.isSelf && !this.auth.isSuper;
    this.atWork = !!r.in && !r.out; this.canIn = own && !r.in && s !== 'Leave'; this.canOut = own && this.atWork;
    this.todayLabel = this.atWork ? 'At work now' : r.out ? 'Day complete' : s === 'Leave' ? 'On leave today' : s === 'Holiday' ? 'Holiday today' : s === 'Weekend' ? 'Day off today' : 'Not checked in today';
  }
  async punch() {
    try { const out = this.canOut; out ? await this.att.checkOut() : await this.att.checkIn(); this.toast.ok(out ? 'Checked out. Have a good evening.' : 'Checked in. Have a productive day.'); this.goToday(); } catch (e: any) { this.toast.err(e.message); }
  }
  isRegularized(day: number) { const d = this.days.find(x => x.d === day); return !!d && !!this.att.reg(this.viewId, d.date) && this.att.reg(this.viewId, d.date)!.status !== 'Rejected'; }

  openRegularization(day: AttendanceDay) {
    if (!this.isSelf || (day.s !== 'Late' && day.s !== 'Absent')) return;
    this.selectDay(day);
    const q = this.att.reg(this.viewId, day.date), r = this.att.rec(this.viewId, day.date);
    this.regularizationCategory = q?.category ?? (day.s === 'Late' ? 'Late arrival' : r.in ? 'Missing punch' : 'Absent day');
    const sh = this.att.shift(this.viewId, day.date);
    this.regularizationPunchIn = q?.in ?? r.in ?? sh.start; this.regularizationPunchOut = q?.out ?? r.out ?? sh.end;
    this.regularizationReason = q?.reason ?? ''; this.regularizationStatus = q?.status ?? 'Draft';
    this.regularizationError = ''; this.regularizationModal = true;
  }
  closeRegularization() { this.regularizationModal = false; }
  async submitRegularization() {
    if (!this.selectedDay) return;
    try {
      await this.att.request(this.selectedDay.date, this.regularizationCategory, this.regularizationPunchIn, this.regularizationPunchOut, this.regularizationReason);
      this.regularizationModal = false; this.buildMonth();
    } catch (e: any) { this.regularizationError = e.message; }
  }
  exportCsv() {
    const q = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
    const rows = this.days.map(d => { const r = this.att.rec(this.viewId, d.date), g = this.att.reg(this.viewId, d.date);
      const b = this.att.balance(this.viewId, d.date), t = (m = 0) => m > 0 ? dur(m) : '-';
      return [d.date, d.s || '-', r.in ?? '-', r.out ?? '-', this.hours(d.date), b ? dur(b.target) : '-', t(b?.diff), t(-(b?.diff ?? 0)), g?.status ?? '-', g?.reason ?? '-'].map(q).join(','); });
    const csv = [['Date', 'Status', 'Punch In', 'Punch Out', 'Work Hours', 'Shift Hours', 'Excess', 'Shortfall', 'Regularization', 'Reason'].map(q).join(','), ...rows].join('\r\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' }));
    a.download = `attendance-${this.tenant.user(this.viewId)?.name.replace(/\s+/g, '-').toLowerCase()}-${this.year}-${this.monthIndex + 1}.csv`; a.click(); URL.revokeObjectURL(a.href);
  }
}
