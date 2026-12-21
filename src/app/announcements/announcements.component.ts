import { AuthService } from '../core/auth.service';
import { Component , inject } from '@angular/core';

@Component({ selector: 'app-announcements', templateUrl: './announcements.component.html' })
export class AnnouncementsComponent {
  auth = inject(AuthService);
  draft = '';
  kind = 'Announcement';
  error = '';
  success = '';
  filter = 'All';
  posts = [
    { by: 'HR Team', kind: 'Announcement', text: 'Annual day is on 20 January. Register on the portal before 15 January.', likes: 12, liked: false, pinned: true, time: 'Today, 9:30 AM' },
    { by: 'Meera Nair', kind: 'Kudos', text: 'Huge thanks to Rahul for fixing the payroll issue overnight!', likes: 31, liked: true, pinned: false, time: 'Yesterday' }
  ];

  get filteredPosts() {
    return this.posts.filter(post => this.filter === 'All' || post.kind === this.filter);
  }

  post(): void {
    this.error = '';
    this.success = '';
    if (!this.draft.trim()) { this.error = 'Write a message before posting.'; return; }
    if (this.draft.trim().length < 5) { this.error = 'Post should contain at least 5 characters.'; return; }

    this.posts.unshift({
      by: 'You', kind: this.kind, text: this.draft.trim(), likes: 0, liked: false,
      pinned: false, time: 'Just now'
    });
    this.draft = '';
    this.success = 'Your update was posted successfully.';
  }

  like(post: { likes: number; liked: boolean }): void {
    post.liked = !post.liked;
    post.likes += post.liked ? 1 : -1;
  }

  togglePin(post: { pinned: boolean }): void { post.pinned = !post.pinned; }
}
