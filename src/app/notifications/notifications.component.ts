import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { NotificationService, Note } from '../core/notification.service';

@Component({ selector: 'app-notifications', templateUrl: './notifications.component.html' })
export class NotificationsComponent {
  svc = inject(NotificationService); private router = inject(Router);
  tab: 'All' | 'Unread' = 'All';
  list: Note[] = [];
  constructor() { this.refresh(); }
  refresh() { this.list = this.svc.mine().filter(n => this.tab === 'All' || !n.read); }
  show(t: 'All' | 'Unread') { this.tab = t; this.refresh(); }
  async readAll() { await this.svc.markRead(); this.refresh(); }
  async clearAll() { await this.svc.clear(); this.refresh(); }
  byId = (_: number, n: Note) => n.id;
  async open(n: Note) { await this.svc.markRead(n.id); this.refresh(); void this.router.navigateByUrl(n.link); }
  ago(t: number) { const m = Math.max(0, Math.round((Date.now() - t) / 60000)); return m < 1 ? 'Just now' : m < 60 ? m + ' min ago' : m < 1440 ? Math.round(m / 60) + ' h ago' : new Date(t).toLocaleDateString(); }
}
