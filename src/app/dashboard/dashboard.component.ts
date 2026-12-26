import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { AuthService } from '../core/auth.service';
import { AttendanceService, hm, isoDate, dur } from '../core/attendance.service';
import { LeaveService } from '../core/leave.service';
import { TenantService } from '../core/tenant.service';
import { MetricsService } from '../core/metrics.service';
import { NotificationService } from '../core/notification.service';
import { PayrollService, monthLabel } from '../core/payroll.service';
import { ToastService } from '../core/toast.service';
import { MeetingService } from '../core/meeting.service';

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

  stats = [
    { label: 'People', value: '248', note: '+6 this month', icon: 'M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 11a4 4 0 100-8', tone: 'bg-brand text-white' },
    { label: 'Present', value: '211', note: '85% attendance', icon: 'M9 12l2 2 4-4M21 12a9 9 0 11-18 0 9 9 0 0118 0', tone: 'bg-mint text-ink' },
    { label: 'On leave', value: '19', note: '7 requests open', icon: 'M8 7V3m8 4V3M4 11h16M5 5h14v16H5z', tone: 'bg-sun text-ink' },
    { label: 'Payroll', value: '-', note: '', icon: 'M3 7h18v12H3zM7 11h3m4 4h3', tone: 'bg-white text-ink border border-ink/10' }
  ];
  week = [
    { d: 'Mon', v: 92 }, { d: 'Tue', v: 88 }, { d: 'Wed', v: 95 },
    { d: 'Thu', v: 85 }, { d: 'Fri', v: 78 }, { d: 'Sat', v: 40 }
  ];
  requests: { name: string; type: string; dates: string; initials: string; color: string }[] = [
  ];
  meetings: { title: string; time: string; who: string; accent: string }[] = [
  ];
  activities: { title: string; time: string; tone: string }[] = [
  ];

  constructor(private router: Router, private meetingService: MeetingService) {}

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
  get worked() {
    if (!this.checkInTime) return '';
    const r = this.att.rec(this.auth.currentUser?.id ?? '', isoDate(new Date()));
    return dur(Math.max(0, r.out ? this.att.minutes(r) : Math.floor((this.now.getTime() - this.checkInTime.getTime()) / 60000)));
  }
  async toggleCheckIn() {
    this.msg = '';
    try { const out = this.checkedIn; out ? await this.att.checkOut() : await this.att.checkIn(); this.toast.ok(out ? 'Checked out. Have a good evening.' : 'Checked in. Have a productive day.'); } catch (e: any) { this.msg = e.message; this.toast.err(e.message); }
    this.loadAttendance(); this.loadStats();
  }

  private loadStats() {
    const head = this.metrics.headcount(), present = this.metrics.presentToday(), month = isoDate(new Date()).slice(0, 7);
    Object.assign(this.stats[0], { value: String(head), note: 'Active in this company' });
    Object.assign(this.stats[1], { value: String(present), note: `${head ? Math.round(present / head * 100) : 0}% checked in today` });
    Object.assign(this.stats[2], { value: String(this.metrics.onLeaveToday()), note: `${this.metrics.pendingLeave()} leave requests open` });
    Object.assign(this.stats[3], { value: this.payroll.status(month), note: monthLabel(month) });
    const mon = new Date(); mon.setDate(mon.getDate() - ((mon.getDay() + 6) % 7));
    this.week = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d, i) => { const x = new Date(mon); x.setDate(mon.getDate() + i);
      const iso = isoDate(x), n = this.metrics.people().filter(u => this.att.rec(u.id, iso).in).length; return { d, v: head ? Math.round(n / head * 100) : 0 }; });
    this.activities = this.notes.mine().slice(0, 3).map(n => ({ title: n.text, time: new Date(n.at).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }), tone: n.read ? 'bg-paper text-ink' : 'bg-brand-soft text-brand' }));
  }
  private loadRequests() {
    const colors = ['bg-rose', 'bg-brand', 'bg-mint'];
    const q = this.leave.queue().filter(l => l.status === 'Pending');
    this.ids = q.map(l => l.id);
    this.requests = q.map((l, i) => { const n = this.tenant.user(l.userId)?.name ?? '';
      return { name: n, type: `${l.type} leave`, dates: l.from === l.to ? l.from : `${l.from} to ${l.to}`, initials: n.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase(), color: colors[i % 3] }; });
  }
  async approveRequest(index: number) { await this.leave.decide(this.ids[index], 'Approved'); this.loadRequests(); this.loadStats(); }
  async rejectRequest(index: number) { await this.leave.decide(this.ids[index], 'Rejected'); this.loadRequests(); this.loadStats(); }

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
