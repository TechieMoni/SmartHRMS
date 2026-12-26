import { Component, inject } from '@angular/core';
import { AuthService } from '../core/auth.service';
import { ToastService } from '../core/toast.service';
import { WorkplaceApi } from '../core/workplace.service';

@Component({ selector: 'app-announcements', templateUrl: './announcements.component.html' })
export class AnnouncementsComponent {
  auth = inject(AuthService); private api = inject(WorkplaceApi); private toast = inject(ToastService);
  draft = ''; kind = 'Announcement'; error = ''; success = ''; filter = 'All';
  get posts() { return this.api.posts; }
  constructor() { void this.api.loadPosts(); }
  get filteredPosts() { return this.posts.filter(p => this.filter === 'All' || p.kind === this.filter); }
  async post(): Promise<void> {
    this.error = this.success = '';
    const t = this.draft.trim();
    if (!this.auth.can('announcements.publish')) { this.error = 'Your role cannot post announcements.'; return; }
    if (t.length < 5) { this.error = t ? 'Post should contain at least 5 characters.' : 'Write a message before posting.'; this.toast.err(this.error); return; }
    try {
      await this.api.publish(this.kind, t);
      this.draft = ''; this.success = 'Your update was posted successfully.'; this.toast.ok(this.success);
    } catch (e: any) { this.error = e.message; this.toast.err(e.message); }
  }
  async like(post: { id: string }): Promise<void> { await this.api.like(post.id); }
  async togglePin(post: { id: string }): Promise<void> { if (this.auth.can('announcements.publish')) await this.api.pin(post.id); }
}
