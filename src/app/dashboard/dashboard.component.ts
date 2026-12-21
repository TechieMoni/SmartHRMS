import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { MeetingService } from '../core/meeting.service';

@Component({ selector: 'app-dashboard', templateUrl: './dashboard.component.html' })
export class DashboardComponent implements OnInit, OnDestroy {
  now = new Date();
  checkedIn = false;
  checkInTime: Date | null = null;
  private timer?: ReturnType<typeof setInterval>;
  private subscription = new Subscription();
  meetingModal = false;
  meetingDraft = { title: '', time: '', who: '' };

  stats = [
    { label: 'People', value: '248', note: '+6 this month', icon: 'M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 11a4 4 0 100-8', tone: 'bg-brand text-white' },
    { label: 'Present', value: '211', note: '85% attendance', icon: 'M9 12l2 2 4-4M21 12a9 9 0 11-18 0 9 9 0 0118 0', tone: 'bg-mint text-ink' },
    { label: 'On leave', value: '19', note: '7 requests open', icon: 'M8 7V3m8 4V3M4 11h16M5 5h14v16H5z', tone: 'bg-sun text-ink' },
    { label: 'Payroll', value: '5 days', note: 'Cycle closes 15 Dec', icon: 'M3 7h18v12H3zM7 11h3m4 4h3', tone: 'bg-white text-ink border border-ink/10' }
  ];
  week = [
    { d: 'Mon', v: 92 }, { d: 'Tue', v: 88 }, { d: 'Wed', v: 95 },
    { d: 'Thu', v: 85 }, { d: 'Fri', v: 78 }, { d: 'Sat', v: 40 }
  ];
  requests = [
    { name: 'Priya S', type: 'Casual leave', dates: '12–13 Dec', initials: 'PS', color: 'bg-rose' },
    { name: 'Rahul M', type: 'Work from home', dates: '14 Dec', initials: 'RM', color: 'bg-brand' },
    { name: 'Divya R', type: 'Sick leave', dates: '11 Dec', initials: 'DR', color: 'bg-mint' }
  ];
  meetings = [
    { title: 'Sprint planning', time: '10:30 AM', who: 'Engineering', accent: 'bg-brand' },
    { title: 'Payroll review', time: '2:00 PM', who: 'Finance + HR', accent: 'bg-sun' },
    { title: 'Candidate interview', time: '4:30 PM', who: 'Recruitment', accent: 'bg-mint' }
  ];
  activities = [
    { title: 'Priya submitted a leave request', time: '12 min ago', tone: 'bg-rose/15 text-rose' },
    { title: 'November payroll is ready', time: '38 min ago', tone: 'bg-mint/20 text-ink' },
    { title: '5 documents need review', time: '1 hr ago', tone: 'bg-brand-soft text-brand' }
  ];

  constructor(private router: Router, private meetingService: MeetingService) {}

  ngOnInit() {
    this.timer = setInterval(() => (this.now = new Date()), 1000);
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

  toggleCheckIn() {
    this.checkedIn = !this.checkedIn;
    this.checkInTime = this.checkedIn ? new Date() : null;
  }

  approveRequest(index: number) { this.requests.splice(index, 1); }
  rejectRequest(index: number) { this.requests.splice(index, 1); }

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
