import { Component } from '@angular/core';

@Component({ selector: 'app-notifications', templateUrl: './notifications.component.html' })
export class NotificationsComponent {
  unreadOnly = false;
  items = [
    { t: 'Leave approved', d: 'Your casual leave for 12 Dec was approved.', time: '5 min ago', read: false },
    { t: 'Payslip ready', d: 'November 2026 payslip is available.', time: '1 day ago', read: false },
    { t: 'New announcement', d: 'Office closed on 25 Dec.', time: '2 days ago', read: true }
  ];
  get list() { return this.items.filter(i => !this.unreadOnly || !i.read); }
  markAll() { this.items.forEach(i => (i.read = true)); }
}
