import { Injectable, inject } from '@angular/core';
import { AuthService } from './auth.service';
import { CompanyStore } from './company-store';
import { NotificationService } from './notification.service';

export interface FeedComment { id: string; userId: string; by: string; text: string; at: number; }
export const COMMENT_MAX = 300;

/** Comments on company posts and birthday wishes. A thread is a post id, or "bday:<user>:<year>". */
@Injectable({ providedIn: 'root' })
export class CommentService {
  private store = inject(CompanyStore); private auth = inject(AuthService); private notes = inject(NotificationService);
  private all() { return this.store.read<Record<string, FeedComment[]>>('comments', {}); }
  private allow() { if (!this.auth.can('announcements')) throw new Error('Your role cannot use the company feed.'); }
  list(thread: string) { return this.all()[thread] ?? []; }
  add(thread: string, text: string, tell?: { userId?: string; text: string }) {
    this.allow(); const me = this.auth.currentUser!, t = text.trim(), all = this.all();
    if (!t) throw new Error('Write something first.');
    if (t.length > COMMENT_MAX) throw new Error(`Keep it under ${COMMENT_MAX} characters.`);
    this.store.write('comments', { ...all, [thread]: [...(all[thread] ?? []), { id: this.store.id(), userId: me.id, by: me.name, text: t, at: Date.now() }] });
    if (tell?.userId && tell.userId !== me.id) this.notes.push(tell.userId, tell.text, '/announcements');
  }
  /** Removes a whole thread, when its post is deleted. */
  clear(thread: string) {
    if (!this.auth.can('announcements.publish')) throw new Error('Your role cannot delete announcements.');
    const { [thread]: _, ...rest } = this.all(); this.store.write('comments', rest);
  }
  /** Your own comments, or any comment for people who publish announcements. */
  canRemove(c: FeedComment) { return c.userId === this.auth.currentUser?.id || this.auth.can('announcements.publish'); }
  remove(thread: string, id: string) {
    this.allow(); const all = this.all(), c = all[thread]?.find(x => x.id === id); if (!c) return;
    if (!this.canRemove(c)) throw new Error('You can only delete your own comments.');
    this.store.write('comments', { ...all, [thread]: all[thread].filter(x => x.id !== id) });
  }
}
