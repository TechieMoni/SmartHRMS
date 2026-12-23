import { Component, inject } from '@angular/core';
import { AuthService } from '../core/auth.service';
import { CompanyStore } from '../core/company-store';
import { ToastService } from '../core/toast.service';

interface Post { id: string; by: string; kind: string; text: string; at: number; likedBy: string[]; pinned: boolean; }

@Component({ selector: 'app-announcements', templateUrl: './announcements.component.html' })
export class AnnouncementsComponent {
  auth = inject(AuthService); private store = inject(CompanyStore); private toast = inject(ToastService);
  draft = ''; kind = 'Announcement'; error = ''; success = ''; filter = 'All';
  posts: { id: string; by: string; kind: string; text: string; likes: number; liked: boolean; pinned: boolean; time: string }[] = [];
  constructor() { this.refresh(); }
  private raw() { return this.store.read<Post[]>('posts', []); }
  private refresh() {
    const me = this.auth.currentUser?.id ?? '';
    this.posts = this.raw().sort((a, b) => +b.pinned - +a.pinned || b.at - a.at).map(p => ({ id: p.id, by: p.by, kind: p.kind, text: p.text, pinned: p.pinned,
      likes: p.likedBy.length, liked: p.likedBy.includes(me), time: new Date(p.at).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }) }));
  }
  get filteredPosts() { return this.posts.filter(p => this.filter === 'All' || p.kind === this.filter); }
  post(): void {
    this.error = this.success = '';
    const t = this.draft.trim();
    if (!this.auth.can('announcements.publish')) { this.error = 'Your role cannot post announcements.'; return; }
    if (t.length < 5) { this.error = t ? 'Post should contain at least 5 characters.' : 'Write a message before posting.'; this.toast.err(this.error); return; }
    this.store.write('posts', [{ id: this.store.id(), by: this.auth.currentUser!.name, kind: this.kind, text: t, at: Date.now(), likedBy: [], pinned: false }, ...this.raw()]);
    this.draft = ''; this.success = 'Your update was posted successfully.'; this.toast.ok(this.success); this.refresh();
  }
  private edit(id: string, fn: (p: Post) => void) { const l = this.raw(); const p = l.find(x => x.id === id); if (p) { fn(p); this.store.write('posts', l); this.refresh(); } }
  like(post: { id: string }): void { const me = this.auth.currentUser!.id; this.edit(post.id, p => p.likedBy = p.likedBy.includes(me) ? p.likedBy.filter(x => x !== me) : [...p.likedBy, me]); }
  togglePin(post: { id: string }): void { if (this.auth.can('announcements.publish')) this.edit(post.id, p => p.pinned = !p.pinned); }
}
