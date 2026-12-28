import { Component, inject } from '@angular/core';
import { AuthService } from '../core/auth.service';
import { nextBirthday, validBirthday } from '../core/birthday';
import { COMMENT_MAX, CommentService, FeedComment } from '../core/comment.service';
import { CompanyStore } from '../core/company-store';
import { Person, TextPart, mentionedIds, splitMentions } from '../core/mention.component';
import { NotificationService } from '../core/notification.service';
import { TenantService } from '../core/tenant.service';
import { ToastService } from '../core/toast.service';

interface Post { id: string; userId?: string; by: string; kind: string; text: string; at: number; likedBy: string[]; pinned: boolean; }
interface Birthday { id: string; first: string; name: string; dept: string; mine: boolean; days: number; date: string; when: string; thread: string; }
type Line = FeedComment & { time: string; canRemove: boolean; parts: TextPart[] };

/** Birthdays stay highlighted for two more days, so one on a weekend is not missed on Monday. */
const RECENT = 2, AHEAD = 30;
const stamp = (at: number) => new Date(at).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });

@Component({ selector: 'app-announcements', templateUrl: './announcements.component.html' })
export class AnnouncementsComponent {
  auth = inject(AuthService); private store = inject(CompanyStore); private toast = inject(ToastService); private tenant = inject(TenantService); private comments = inject(CommentService); private notes = inject(NotificationService);
  /** Everyone who can be chosen by typing @. */
  people: Person[] = [];
  draft = ''; kind = 'Announcement'; error = ''; success = ''; filter = 'All'; kinds = ['Announcement', 'Kudos', 'Birthday']; deleting = ''; max = COMMENT_MAX;
  posts: { id: string; userId?: string; by: string; kind: string; text: string; likes: number; liked: boolean; pinned: boolean; time: string; parts: TextPart[] }[] = [];
  today: Birthday[] = []; upcoming: Birthday[] = []; anyBirthday = false;
  threads: Record<string, Line[]> = {}; open: Record<string, boolean> = {}; reply: Record<string, string> = {}; replyError: Record<string, string> = {};
  constructor() { this.refresh(); this.today.forEach(b => this.open[b.thread] = true); }
  private raw() { return this.store.read<Post[]>('posts', []); }
  private refresh() {
    const me = this.auth.currentUser?.id ?? '';
    this.people = this.tenant.users(this.auth.companyId).filter(u => u.active).map(u => ({ id: u.id, name: u.name, info: [u.title || this.tenant.role(u.roleId)?.name, u.dept].filter(Boolean).join(', ') })).sort((a, b) => a.name.localeCompare(b.name));
    this.posts = this.raw().sort((a, b) => +b.pinned - +a.pinned || b.at - a.at).map(p => ({ id: p.id, userId: p.userId, by: p.by, kind: p.kind, text: p.text, pinned: p.pinned,
      likes: p.likedBy.length, liked: p.likedBy.includes(me), time: stamp(p.at), parts: splitMentions(p.text, this.people) }));
    const people = this.tenant.users(this.auth.companyId).filter(u => u.active && u.birthday && validBirthday(u.birthday));
    const all = people.map((u): Birthday => {
      const { date, days } = nextBirthday(u.birthday!, RECENT);
      return { id: u.id, first: u.name.split(' ')[0], name: u.name, dept: u.dept ?? '', mine: u.id === me, days, date: date.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }),
        when: days === 0 ? 'Today' : days === 1 ? 'Tomorrow' : days === -1 ? 'Yesterday' : days < 0 ? `${-days} days ago` : `In ${days} days`, thread: `bday:${u.id}:${date.getFullYear()}` };
    }).sort((a, b) => a.days - b.days);
    this.anyBirthday = !!people.length;
    this.today = all.filter(b => b.days <= 0).sort((a, b) => b.days - a.days); this.upcoming = all.filter(b => b.days > 0 && b.days <= AHEAD);
    this.threads = Object.fromEntries([...this.posts.map(p => p.id), ...this.today.map(b => b.thread)].map(t => [t, this.comments.list(t).map(c => ({ ...c, time: stamp(c.at), canRemove: this.comments.canRemove(c), parts: splitMentions(c.text, this.people) }))]));
  }
  byId = (_: number, x: { id: string }) => x.id;
  get filteredPosts() { const kind = this.filter === 'Birthdays' ? 'Birthday' : this.filter; return this.posts.filter(p => kind === 'All' || p.kind === kind); }
  get showBirthdays() { return this.filter === 'All' || this.filter === 'Birthdays'; }
  post(): void {
    this.error = this.success = '';
    const t = this.draft.trim();
    if (!this.auth.can('announcements.publish')) { this.error = 'Your role cannot post announcements.'; return; }
    if (t.length < 5) { this.error = t ? 'Post should contain at least 5 characters.' : 'Write a message before posting.'; this.toast.err(this.error); return; }
    this.store.write('posts', [{ id: this.store.id(), userId: this.auth.currentUser!.id, by: this.auth.currentUser!.name, kind: this.kind, text: t, at: Date.now(), likedBy: [], pinned: false }, ...this.raw()]); this.tellMentioned(t, 'a post');
    this.draft = ''; this.success = 'Your update was posted successfully.'; this.toast.ok(this.success); this.refresh();
  }
  /** Each person named with @ gets one notification, never the writer. */
  private tellMentioned(text: string, where: string, skip?: string) {
    const me = this.auth.currentUser!;
    mentionedIds(text, this.people).filter(id => id !== me.id && id !== skip).forEach(id => this.notes.push(id, `${me.name} mentioned you in ${where}.`, '/announcements'));
  }
  private edit(id: string, fn: (p: Post) => void) { const l = this.raw(); const p = l.find(x => x.id === id); if (p) { fn(p); this.store.write('posts', l); this.refresh(); } }
  like(post: { id: string }): void { const me = this.auth.currentUser!.id; this.edit(post.id, p => p.likedBy = p.likedBy.includes(me) ? p.likedBy.filter(x => x !== me) : [...p.likedBy, me]); }
  togglePin(post: { id: string }): void { if (this.auth.can('announcements.publish')) this.edit(post.id, p => p.pinned = !p.pinned); }

  /** Deletes the post and its comments for everyone. The screen asks first. */
  deletePost(post: { id: string }): void {
    this.deleting = '';
    if (!this.auth.can('announcements.publish')) { this.toast.err('Your role cannot delete announcements.'); return; }
    this.store.write('posts', this.raw().filter(p => p.id !== post.id)); this.comments.clear(post.id);
    this.toast.ok('Post deleted.'); this.refresh();
  }

  comment(thread: string, text = this.reply[thread] ?? '') {
    const me = this.auth.currentUser!.name, bday = this.today.find(b => b.thread === thread), post = this.posts.find(p => p.id === thread);
    this.replyError[thread] = '';
    try {
      this.comments.add(thread, text, bday ? { userId: bday.id, text: `${me} sent you a birthday wish.` } : { userId: post?.userId, text: `${me} commented on your post.` });
      this.tellMentioned(text, bday ? 'a birthday wish' : 'a comment', bday?.id ?? post?.userId);
      if (text === this.reply[thread]) this.reply[thread] = ''; this.refresh();
    } catch (e: any) { this.replyError[thread] = e.message; }
  }
  wished(b: Birthday) { return (this.threads[b.thread] ?? []).some(c => c.userId === this.auth.currentUser?.id); }
  removeComment(thread: string, c: FeedComment) { try { this.comments.remove(thread, c.id); this.toast.ok('Comment deleted.'); } catch (e: any) { this.toast.err(e.message); } this.refresh(); }
}
