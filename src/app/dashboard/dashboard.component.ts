import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { AuthService } from '../core/auth.service';
import { AttendanceService, hm, isoDate, dur } from '../core/attendance.service';
import { LeaveService } from '../core/leave.service';
import { TenantService } from '../core/tenant.service';
import { MetricsService } from '../core/metrics.service';
import { NotificationService } from '../core/notification.service';
import { ExpenseService } from '../core/expense.service';
import { MENU } from '../core/rbac';
import { PayrollService, monthLabel } from '../core/payroll.service';
import { ToastService } from '../core/toast.service';
import { MeetingService } from '../core/meeting.service';
import { SettingsService } from '../core/settings.service';
import { nextBirthday, validBirthday } from '../core/birthday';
import { inr } from '../core/payslip';

const toMin = (t: string) => +t.slice(0, 2) * 60 + +t.slice(3, 5);
const day = (iso: string) => new Date(iso + 'T00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });

@Component({ selector: 'app-dashboard', templateUrl: './dashboard.component.html' })
export class DashboardComponent implements OnInit, OnDestroy {
  now = new Date();
  private auth = inject(AuthService); private att = inject(AttendanceService); private leave = inject(LeaveService); private tenant = inject(TenantService);
  private metrics = inject(MetricsService); private notes = inject(NotificationService); private payroll = inject(PayrollService); private toast = inject(ToastService);
  firstName = this.auth.currentUser?.name.split(' ')[0] ?? '';
  checkedIn = false; done = false; msg = '';
  checkInTime: Date | null = null;
  private ids: string[] = [];
  private timer?: ReturnType<typeof setInterval>;
  private subscription = new Subscription();
  meetingModal = false;
  meetingDraft = { title: '', time: '', who: '' };

  stats: { label: string; value: string; note: string; icon: string; link: string; tone: string }[] = [];
  week: { d: string; v: number; label: string; today: boolean; later: boolean; off: boolean }[] = [];
  requests: { name: string; type: string; dates: string; initials: string; color: string }[] = [
  ];
  meetings: { title: string; time: string; who: string; accent: string }[] = [
  ];
  activities: { title: string; time: string; tone: string }[] = [
  ];

  private router = inject(Router); private meetingService = inject(MeetingService); private settings = inject(SettingsService);
  private exp = inject(ExpenseService);
  average: number | null = null; badge = '';
  isSuper = this.auth.isSuper;
  /** What this login may see: the whole company, only their direct reports, or only their own work. */
  view: 'company' | 'team' | 'self' = this.can('employees.all') ? 'company' : this.can('leave.approve') && this.tenant.scope().length ? 'team' : 'self';
  heading = { company: 'Company overview', team: 'My team', self: 'My workspace' }[this.view];
  companyName = this.tenant.companies.find(c => c.id === this.auth.companyId)?.name ?? '';
  mine: { title: string; detail: string; status: string; link: string; tone: string }[] = []; minePending = 0;
  upcoming: { date: Date; title: string; kind: string; when: string }[] = [];
  /** Everyday tasks for this login. `need` is the permission the task takes, when it is more than opening the page. */
  shortcuts = (this.isSuper ? [
    { link: 'companies', label: 'Manage companies' }, { link: 'users', label: 'Manage logins' }, { link: 'roles', label: 'Roles and access' }, { link: 'audit', label: 'Audit log' }
  ] : this.view === 'company' ? [
    { link: 'approvals', label: 'Review approvals' }, { link: 'employees', label: 'Manage employees', need: 'employees.manage' }, { link: 'payroll', label: 'Run payroll', need: 'payroll.manage' }, { link: 'announcements', label: 'Post an update', need: 'announcements.publish' }
  ] : this.view === 'team' ? [
    { link: 'approvals', label: 'Review approvals' }, { link: 'employees', label: 'See my team' }, { link: 'leave', label: 'Apply for leave' }, { link: 'timesheets', label: 'Fill timesheet' }
  ] : [
    { link: 'leave', label: 'Apply for leave' }, { link: 'timesheets', label: 'Fill timesheet' }, { link: 'expenses', label: 'Claim expense' }, { link: 'helpdesk', label: 'Raise a ticket' }
  ] as { link: string; label: string; need?: string }[]).filter((s: { link: string; need?: string }) => this.can(s.link) && (!s.need || this.can(s.need))).map(s => ({ link: s.link, label: s.label, icon: MENU.find(m => m.key === s.link)?.icon ?? '' }));
  can(key: string) { return this.auth.can(key); }
  get greeting() { const h = this.now.getHours(); return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'; }

  ngOnInit() {
    this.timer = setInterval(() => (this.now = new Date()), 1000);
    this.loadAttendance(); this.loadRequests(); this.loadStats();
    this.subscription.add(this.meetingService.todaysMeetings$.subscribe(meetings => {
      this.meetings = meetings.map(meeting => ({
        title: meeting.title,
        time: meeting.time,
        who: meeting.who,
        accent: meeting.accent
      }));
    }));
  }
  ngOnDestroy() {
    if (this.timer) clearInterval(this.timer);
    this.subscription.unsubscribe();
  }

  private loadAttendance() {
    const r = this.att.rec(this.auth.currentUser?.id ?? '', isoDate(new Date()));
    this.checkedIn = !!r.in && !r.out; this.done = !!r.out;
    this.checkInTime = r.in ? new Date(`${isoDate(new Date())}T${r.in}`) : null;
  }
  /** Full workday from Settings, in minutes. Handles hours that end after midnight. */
  private get dayMinutes() { const s = this.settings.get(); return (toMin(s.workEnd) - toMin(s.workStart) + 1440) % 1440 || 540; }
  get dayLength() { return dur(this.dayMinutes); }
  get dayPct() { return this.checkInTime ? Math.min(100, Math.round(this.workedMinutes / this.dayMinutes * 100)) : 0; }
  get worked() { return this.checkInTime ? dur(this.workedMinutes) : ''; }
  private get workedMinutes() {
    if (!this.checkInTime) return 0;
    const r = this.att.rec(this.auth.currentUser?.id ?? '', isoDate(new Date()));
    return Math.max(0, r.out ? this.att.minutes(r) : Math.floor((this.now.getTime() - this.checkInTime.getTime()) / 60000));
  }
  async toggleCheckIn() {
    this.msg = '';
    try { const out = this.checkedIn; out ? await this.att.checkOut() : await this.att.checkIn(); this.toast.ok(out ? 'Checked out. Have a good evening.' : 'Checked in. Have a productive day.'); } catch (e: any) { this.msg = e.message; this.toast.err(e.message); }
    this.loadAttendance(); this.loadStats();
  }
  /** The people counted on this dashboard. */
  private crew() { return this.view === 'company' ? this.metrics.people() : this.view === 'team' ? this.tenant.scope().filter(u => u.active) : []; }

  private loadStats() {
    const today = isoDate(new Date()), month = today.slice(0, 7), me = this.auth.currentUser?.id ?? '', crew = this.crew(), head = crew.length, own = this.view === 'self';
    const rules = this.settings.get(), mon = new Date(); mon.setDate(mon.getDate() - ((mon.getDay() + 6) % 7));
    let total = 0;
    this.week = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d, i) => {
      const x = new Date(mon); x.setDate(mon.getDate() + i); const iso = isoDate(x), later = iso > today, holiday = rules.weeklyOff.includes(x.getDay()) || this.settings.isHoliday(iso);
      const mins = !own || later ? 0 : iso === today ? this.workedMinutes : this.att.minutes(this.att.rec(me, iso)); total += mins;
      const n = own ? +!!this.att.rec(me, iso).in : crew.filter(u => this.att.rec(u.id, iso).in).length, leave = own && !n && this.att.onLeave(me, iso), off = !n && (holiday || leave);
      const v = own ? Math.min(100, Math.round(mins / this.dayMinutes * 100)) : head ? Math.round(n / head * 100) : 0;
      return { d, v, today: iso === today, later, off, label: leave && !holiday ? 'Leave' : off ? 'Off' : later ? '–' : own ? `${+(mins / 60).toFixed(1)}h` : v + '%' };
    });
    const counted = this.week.filter(w => !w.off && !w.later); // Days off and days still to come do not lower the average
    this.average = counted.length ? Math.round(counted.reduce((n, w) => n + w.v, 0) / counted.length) : null;
    this.badge = own ? `${dur(total)} in total` : this.average === null ? '' : `${this.average}% average`;

    const icon = { people: 'M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 11a4 4 0 100-8', check: 'M9 12l2 2 4-4M21 12a9 9 0 11-18 0 9 9 0 0118 0', leave: 'M8 7V3m8 4V3M4 11h16M5 5h14v16H5z', pay: 'M3 7h18v12H3zM7 11h3m4 4h3', clock: 'M12 6v6l4 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z' };
    const tones = ['bg-brand text-white', 'bg-mint text-ink', 'bg-sun text-ink', 'bg-white text-ink border border-ink/10'];
    const slip = this.isSuper ? undefined : this.payroll.mine()[0];
    const pay = this.can('payroll.manage') ? { label: 'Payroll', value: this.payroll.status(month), note: monthLabel(month) }
      : { label: 'Latest payslip', value: slip ? new Date(slip.month + '-01T00:00').toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'None', note: slip ? 'Open to view or download' : 'No payslip yet' };
    const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
    let cards: { label: string; value: string; note: string; icon: string; link: string }[];
    if (own) {
      const days = Array.from({ length: +today.slice(8) }, (_, i) => this.att.status(me, `${month}-${String(i + 1).padStart(2, '0')}`)), late = days.filter(s => s === 'Late').length;
      const left = Object.keys(this.leave.quotas()).reduce((n, t) => n + this.leave.balance(t), 0), waiting = this.leave.mine().filter(l => l.status === 'Pending').length;
      cards = [
        { label: 'Days present', value: String(days.filter(s => s === 'Present').length + late), note: `This month, ${count(late, 'day', 'days')} late`, icon: icon.check, link: 'attendance' },
        { label: 'Hours this week', value: dur(total), note: `Full day is ${this.dayLength}`, icon: icon.clock, link: 'attendance' },
        { label: 'Leave left', value: String(left), note: `Days this year, ${count(waiting, 'request', 'requests')} waiting`, icon: icon.leave, link: 'leave' }
      ];
    } else {
      const team = this.view === 'team', present = crew.filter(u => this.att.rec(u.id, today).in).length, away = crew.filter(u => this.att.onLeave(u.id, today)).length;
      cards = [
        { label: team ? 'My team' : 'People', value: String(head), note: team ? 'Report to you' : 'Active in this company', icon: icon.people, link: 'employees' },
        { label: team ? 'Team present' : 'Present', value: String(present), note: `${head ? Math.round(present / head * 100) : 0}% checked in today`, icon: icon.check, link: 'attendance' },
        { label: team ? 'Team on leave' : 'On leave', value: String(away), note: `${count(this.metrics.pendingLeave(), 'leave request', 'leave requests')} open`, icon: icon.leave, link: 'leave' }
      ];
    }
    this.stats = [...cards, { ...pay, icon: icon.pay, link: 'payroll' }].map((c, i) => ({ ...c, tone: tones[i] }));
    this.loadUpcoming();
    this.activities = this.notes.mine().slice(0, 3).map(n => ({ title: n.text, time: new Date(n.at).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }), tone: n.read ? 'bg-paper text-ink' : 'bg-brand-soft text-brand' }));
  }
  /** Next 30 days: holidays, birthdays and the person's own approved leave. */
  private loadUpcoming() {
    const now = new Date(), start = new Date(now.getFullYear(), now.getMonth(), now.getDate()), at = (iso: string) => new Date(iso + 'T00:00');
    const list = [
      ...this.settings.get().holidays.map(h => ({ date: at(h.date), title: h.name, kind: 'Holiday' })),
      ...this.metrics.people().filter(u => u.birthday && validBirthday(u.birthday)).map(u => ({ date: nextBirthday(u.birthday!).date, title: u.id === this.auth.currentUser?.id ? 'Your birthday' : u.name, kind: 'Birthday' })),
      ...this.leave.mine().filter(l => l.status === 'Approved' && at(l.to) >= start).map(l => ({ date: at(l.from) < start ? start : at(l.from), title: `${l.type} leave`, kind: 'Your leave' }))
    ].map(x => ({ ...x, days: Math.round((x.date.getTime() - start.getTime()) / 864e5) })).filter(x => x.days >= 0 && x.days <= 30);
    this.upcoming = list.sort((a, b) => a.days - b.days).slice(0, 4).map(({ days, ...x }) => ({ ...x, when: days === 0 ? 'today' : days === 1 ? 'tomorrow' : `in ${days} days` }));
  }
  private loadRequests() {
    this.loadMine();
    const colors = ['bg-rose', 'bg-brand', 'bg-mint !text-ink'];
    const q = this.leave.queue().filter(l => l.status === 'Pending');
    this.ids = q.map(l => l.id);
    this.requests = q.map((l, i) => { const n = this.tenant.user(l.userId)?.name ?? '';
      return { name: n, type: `${l.type} leave`, dates: l.from === l.to ? day(l.from) : `${day(l.from)} to ${day(l.to)}`, initials: n.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase(), color: colors[i % 3] }; });
  }
  /** The person's own latest requests, waiting ones first. */
  private loadMine() {
    const tone = (s: string) => s === 'Pending' ? 'bg-sun/45' : s === 'Rejected' ? 'bg-rose/20' : 'bg-mint/30';
    const list = [
      ...this.leave.mine().filter(l => l.status !== 'Cancelled').map(l => ({ on: l.from, title: `${l.type} leave`, detail: l.from === l.to ? day(l.from) : `${day(l.from)} to ${day(l.to)}`, status: l.status as string, link: 'leave' })),
      ...this.exp.mine().filter(c => c.status !== 'Withdrawn').map(c => ({ on: c.date, title: `${c.cat} claim`, detail: `${inr(c.amount)}, ${day(c.date)}`, status: c.status as string, link: 'expenses' })),
      ...this.att.myRegs().map(r => ({ on: r.date, title: 'Attendance correction', detail: day(r.date), status: r.status as string, link: 'attendance' }))
    ].filter(x => this.can(x.link));
    this.minePending = list.filter(x => x.status === 'Pending').length;
    this.mine = list.sort((a, b) => +(b.status === 'Pending') - +(a.status === 'Pending') || b.on.localeCompare(a.on)).slice(0, 4).map(x => ({ ...x, tone: tone(x.status) }));
  }
  /** Decisions are made on the Approvals screen, where the full request is shown. */
  reviewRequest(index: number) { void this.router.navigate(['/approvals'], { queryParams: { review: 'leave:' + this.ids[index] } }); }

  newMeeting() {
    void this.router.navigate(['/meetings'], { queryParams: { schedule: 'today' } });
  }

  closeMeeting() { this.meetingModal = false; }

  saveMeeting() {
    if (!this.meetingDraft.title.trim()) return;
    const created = this.meetingService.add({
      title: this.meetingDraft.title.trim(),
      time: this.meetingDraft.time || 'TBD',
      who: this.meetingDraft.who.trim() || 'Team'
    });
    this.meetingModal = false;
    void this.router.navigate(['/meetings'], { queryParams: { join: created.id } });
  }

  joinMeeting(title: string) {
    const meeting = this.meetingService.findByTitle(title);
    void this.router.navigate(['/meetings'], meeting
      ? { queryParams: { join: meeting.id } }
      : { queryParams: { title } });
  }
}
