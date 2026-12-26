import { Component, inject } from '@angular/core';
import { AuthService } from '../core/auth.service';
import { AttendanceService, dur, isoDate } from '../core/attendance.service';
import { TenantService } from '../core/tenant.service';

interface AttendanceDay { d: number; s: string; cls: string; today: boolean; date: string; }
const CLS: Record<string, string> = {
  Present: 'bg-mint/25 border-mint/30 text-ink', Late: 'bg-sun/45 border-sun/50 text-ink', Leave: 'bg-rose/20 border-rose/25 text-ink',
  Absent: 'bg-rose/60 border-rose/70 text-white', Scheduled: 'bg-brand-soft/70 border-brand/15 text-brand', Weekend: 'bg-ink/5 border-ink/5 text-ink/40'
};

@Component({ selector: 'app-attendance', templateUrl: './attendance.component.html' })
export class AttendanceComponent {
  private att = inject(AttendanceService); private auth = inject(AuthService); private tenant = inject(TenantService);
  heads = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  legend = [['Present', 'bg-mint'], ['Late', 'bg-sun'], ['Leave', 'bg-rose'], ['Weekend', 'bg-ink/15'], ['Absent', 'bg-rose/70'], ['Scheduled', 'bg-brand-soft']];
  monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  me = this.auth.currentUser!;
  viewId = this.me.id;
  team = this.tenant.scope();
  monthIndex = new Date().getMonth(); year = new Date().getFullYear();
  blanks: number[] = []; days: AttendanceDay[] = []; summary: [string, string, string][] = [];
  rhythm: { day: string; date: number; status: string; hours: string }[] = [];
  regularizationModal = false; selectedDay: AttendanceDay | null = null;
  regularizationReason = ''; regularizationError = ''; regularizationCategory = ''; regularizationPunchIn = ''; regularizationPunchOut = '';
  regularizationStatus = 'Draft';
  selectedDateLabel = ''; selectedWorkingHours = '—'; workingHours = '—'; workProgress = 0;
  punchIn = '-'; punchOut = '-'; breakTime = '—'; streak = 0; onTimePercentage = 0; currentDateLabel = '';
  firstName = this.me.name.split(' ')[0]; initials = this.me.initials;

  constructor() { this.buildMonth(); }
  get monthTitle() { return `${this.monthNames[this.monthIndex]} ${this.year}`; }
  get isSelf() { return this.viewId === this.me.id; }
  get exceptionDays() { return this.days.filter(d => d.s === 'Late' || d.s === 'Absent'); }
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
  private hours(date: string) { const r = this.att.rec(this.viewId, date); return r.in && r.out ? dur(this.att.minutes(r)) : r.in ? 'In progress' : '—'; }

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
    this.summary = [['Present', `${n('Present') + n('Late')} days`, 'bg-mint/20 text-ink'], ['Late arrivals', `${n('Late')} days`, 'bg-sun/35 text-ink'],
      ['Leave', `${n('Leave')} days`, 'bg-rose/20 text-ink'], ['Avg. workday', dur(avg), 'bg-brand-soft text-brand']];
    this.onTimePercentage = n('Present') + n('Late') ? Math.round(n('Present') / (n('Present') + n('Late')) * 100) : 0;
    this.streak = 0;
    for (let d = new Date(); this.streak < 365; d.setDate(d.getDate() - 1)) {
      const s = this.att.status(uid, isoDate(d));
      if (s === 'Present') this.streak++; else if (s === 'Weekend' || s === 'Scheduled' || s === 'Leave') continue; else break;
    }
    const anchor = this.monthIndex === today.getMonth() && this.year === today.getFullYear() ? today : new Date(this.year, this.monthIndex, 15);
    const mon = new Date(anchor); mon.setDate(anchor.getDate() - ((anchor.getDay() + 6) % 7));
    this.rhythm = Array.from({ length: 7 }, (_, i) => {
      const dt = new Date(mon); dt.setDate(mon.getDate() + i);
      const date = isoDate(dt), s = this.att.status(uid, date);
      const status = date === todayIso ? 'current' : s === 'Leave' || s === 'Absent' ? 'leave' : s === 'Late' ? 'late' : s === 'Weekend' || !s ? 'weekend' : s === 'Scheduled' ? 'scheduled' : 'complete';
      return { day: new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(dt), date: dt.getDate(), status, hours: s === 'Scheduled' ? 'Scheduled' : this.hours(date) };
    });
    this.selectDay(this.days.find(d => d.today) ?? this.days.find(d => d.s !== 'Weekend') ?? this.days[0]);
  }

  selectDay(day: AttendanceDay) {
    this.selectedDay = day;
    this.selectedDateLabel = new Intl.DateTimeFormat('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(day.date + 'T00:00'));
    const r = this.att.rec(this.viewId, day.date);
    this.punchIn = this.fmt(r.in); this.punchOut = this.fmt(r.out);
    this.selectedWorkingHours = this.hours(day.date); this.workingHours = this.selectedWorkingHours;
    this.workProgress = Math.min(100, Math.round(this.att.minutes(r) / 600 * 100));
  }
  isRegularized(day: number) { const d = this.days.find(x => x.d === day); return !!d && !!this.att.reg(this.viewId, d.date) && this.att.reg(this.viewId, d.date)!.status !== 'Rejected'; }

  openRegularization(day: AttendanceDay) {
    if (!this.isSelf || (day.s !== 'Late' && day.s !== 'Absent')) return;
    this.selectDay(day);
    const q = this.att.reg(this.viewId, day.date), r = this.att.rec(this.viewId, day.date);
    this.regularizationCategory = q?.category ?? (day.s === 'Late' ? 'Late arrival' : r.in ? 'Missing punch' : 'Absent day');
    this.regularizationPunchIn = q?.in ?? r.in ?? '09:00'; this.regularizationPunchOut = q?.out ?? r.out ?? '18:00';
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
      return [d.date, d.s || '-', r.in ?? '-', r.out ?? '-', this.hours(d.date), g?.status ?? '-', g?.reason ?? '-'].map(q).join(','); });
    const csv = [['Date', 'Status', 'Punch In', 'Punch Out', 'Work Hours', 'Regularization', 'Reason'].map(q).join(','), ...rows].join('\r\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' }));
    a.download = `attendance-${this.tenant.user(this.viewId)?.name.replace(/\s+/g, '-').toLowerCase()}-${this.year}-${this.monthIndex + 1}.csv`; a.click(); URL.revokeObjectURL(a.href);
  }
}
