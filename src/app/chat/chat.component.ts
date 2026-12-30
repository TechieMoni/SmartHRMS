import { Component, ElementRef, HostListener, OnDestroy, OnInit, ViewChild, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { AuthService } from '../core/auth.service';
import { ChatPart, chatParts, onlyEmoji } from '../core/chat-text';
import { Chat, ChatBody, ChatFile, ChatFlag, ChatMessage, ChatService, fileSize } from '../core/chat.service';
import { MeetingService } from '../core/meeting.service';
import { MentionComponent, Person } from '../core/mention.component';
import { SignalRService } from '../core/signalr.service';
import { TenantService } from '../core/tenant.service';
import { ToastService } from '../core/toast.service';
import { MediaKind, kindOf } from './chat-media.component';

interface Message { id: string; me: boolean; from: string; sender: string; text?: string; file?: ChatFile; kind?: MediaKind; time: string; day: string; raw: ChatMessage; read: boolean; reacts: { emoji: string; count: number; mine: boolean }[]; starred: boolean; parts?: ChatPart[]; }
interface Pending { file: File; kind: MediaKind; url: string; size: string; }
interface Conversation { id: string; /** The other person in a direct chat. */ to?: string; name: string; group: boolean; last: string; unread: number; color: string; participantNames: string[]; memberIds: string[]; messages: Message[]; draft?: string; raw?: Chat; photo?: string; info?: string; pinned?: boolean; muted?: boolean; archived?: boolean; marked?: boolean; pending?: Pending[]; reply?: Message; }
type Filter = 'all' | 'unread' | 'groups' | 'direct';
interface Dialog { kind: 'forward' | 'info' | 'delete' | 'confirm' | 'poll' | 'add'; m?: Message; title: string; text?: string; label?: string; run?: () => void; }
const LONG = 20000, PAGE = 100;
const NAME_TONES = ['text-[#0b6b50] [html.dark_&]:text-[#5fe0b7]', 'text-[#a1244f] [html.dark_&]:text-[#ff9dbb]', 'text-[#1d4ed8] [html.dark_&]:text-[#9cc2ff]', 'text-[#7a4d00] [html.dark_&]:text-[#ffd27a]', 'text-[#6b2fb3] [html.dark_&]:text-[#d0b3ff]'];

import { squarePhoto } from '../core/photo';
@Component({ selector: 'app-chat', templateUrl: './chat.component.html' })
export class ChatComponent implements OnInit, OnDestroy {
  private auth = inject(AuthService); private tenant = inject(TenantService); private chat = inject(ChatService); private toast = inject(ToastService);
  private signalR = inject(SignalRService); private meetingService = inject(MeetingService); private router = inject(Router);
  uid = this.auth.currentUser?.id ?? '';
  myName = this.auth.currentUser?.name ?? '';
  people = this.tenant.users(this.auth.companyId).filter(u => u.id !== this.uid && u.active).map((u, i) => ({
    id: u.id, name: u.name, role: u.title || this.tenant.role(u.roleId)?.name || '', department: u.dept || '', color: ['bg-rose', 'bg-brand', 'bg-mint', 'bg-sun'][i % 4] }));
  @ViewChild('scroller') scroller?: ElementRef<HTMLElement>; @ViewChild('box') box?: ElementRef<HTMLTextAreaElement>; @ViewChild(MentionComponent) mention?: MentionComponent;
  private subscriptions = new Subscription();

  conversations: Conversation[] = []; active!: Conversation; connected = false;
  filter: Filter = 'all'; filters: Filter[] = ['all', 'unread', 'groups', 'direct']; search = ''; showArchived = false; showThread = false;
  /** True when the reader has scrolled up from the latest message. */
  away = false; limit = PAGE; flash = ''; newFrom = '';
  emojiOpen = false; attachOpen = false; attachmentError = ''; busy = ''; dragging = false;
  emojis = ['😀', '😂', '😊', '😍', '😎', '🤔', '😢', '😮', '👍', '👎', '👏', '🙏', '💪', '👌', '🤝', '👋', '🎉', '🎂', '❤️', '🔥', '⭐', '✅', '❌', '☕', '📌', '📅', '💡', '🚀', '💯', '😴'];
  quick = ['👍', '❤️', '😂', '😮', '😢', '🙏']; starters = ['Hi 👋', 'Good morning!', 'Do you have a minute?'];
  menu: { x: number; y: number; m?: Message; c?: Conversation; emoji?: boolean } | null = null;
  dialog: Dialog | null = null; viewer: ChatFile | null = null; editing: Message | null = null; private keptDraft = '';
  panel: '' | 'info' | 'search' | 'starred' = ''; find = ''; infoEdit = false; infoName = ''; infoAbout = '';
  poll = { q: '', options: ['', ''], multi: false }; pollError = '';
  newMessageModal = false; newMessageMode: 'direct' | 'group' = 'direct'; newRecipientSearch = ''; newGroupName = ''; newGroupAbout = ''; newGroupPhoto = ''; selectedRecipients: string[] = [];
  rec: { secs: number; stop: (send: boolean) => void } | null = null;

  /** A chat just marked unread stays unread until it is opened again. */
  private hold = '';
  constructor() { this.refresh(); this.active = this.conversations.find(c => !c.archived) ?? this.conversations[0]; }

  /** Reloads saved chats, keeping drafts and any new direct chat that has no message yet. */
  @HostListener('document:visibilitychange') refresh(): void {
    if (this.signedInElsewhere()) return;
    if (this.active && this.watching && this.hold !== this.active.id) this.chat.markRead(this.active.id);
    const old = this.conversations, when = (c: Chat) => c.messages[c.messages.length - 1]?.at ?? c.createdAt, pin = (c: Chat) => +this.chat.has(c, 'pinned');
    const saved = this.chat.mine().sort((a, b) => pin(b) - pin(a) || when(b) - when(a)).map(c => Object.assign(old.find(o => o.id === c.id) ?? {}, this.view(c)) as Conversation);
    this.conversations = [...old.filter(o => !o.group && !o.raw && !saved.includes(o)), ...saved];
    if (this.active && !this.conversations.includes(this.active)) { this.active = this.conversations.find(c => !c.archived) ?? this.conversations[0]; this.showThread = false; this.panel = ''; this.cancelEdit(); this.rec?.stop(false); }
  }
  @HostListener('window:storage', ['$event']) onStorage(e: StorageEvent): void {
    if (e.key && !e.key.endsWith('_chat') && e.key !== 'smart_hrms_session') return;
    const n = this.active.messages.length; this.refresh();
    if (this.active.messages.length > n && !this.away) setTimeout(() => this.down()); // Someone reading older messages is not moved
  }
  /** The open conversation is on screen, so its messages count as read. */
  private get watching() {
    return (typeof document === 'undefined' || !document.hidden) && (this.showThread || (typeof matchMedia === 'function' && matchMedia('(min-width: 1024px)').matches));
  }
  /** All tabs share one sign-in. This stops an old tab from sending as someone else. */
  private signedInElsewhere(): boolean {
    const other = (this.auth.currentUser?.id ?? '') !== this.uid, text = 'Another tab changed the signed-in user. Refresh this page to continue.';
    if (other) this.attachmentError = text; else if (this.attachmentError === text) this.attachmentError = '';
    return other;
  }
  name(id: string) { return id === this.uid ? 'You' : this.tenant.user(id)?.name ?? 'Former user'; }
  private view(c: Chat): Partial<Conversation> {
    const to = c.group ? undefined : c.members.find(m => m !== this.uid), name = (id: string) => this.tenant.user(id)?.name ?? 'Former user', members = this.chat.memberIds(c);
    const messages = c.messages.map((m): Message => {
      const count: Record<string, number> = {}; Object.values(m.react ?? {}).forEach(e => count[e] = (count[e] ?? 0) + 1);
      return { id: m.id, me: m.from === this.uid, from: m.from, sender: name(m.from), text: m.sys ? this.sysText(m) : m.text, file: m.file, kind: m.file && kindOf(m.file), time: this.time(m.at), day: this.day(m.at), raw: m,
        read: m.from === this.uid && members.length > 1 && members.every(i => i === this.uid || (c.read[i] ?? 0) >= m.at), reacts: Object.keys(count).map(emoji => ({ emoji, count: count[emoji], mine: m.react![this.uid] === emoji })), starred: !!m.star?.includes(this.uid) };
    });
    const last = messages[messages.length - 1], person = this.people.find(p => p.id === to);
    return { id: c.id, to, name: to ? name(to) : c.name, group: c.group, raw: c, photo: to ? this.tenant.user(to)?.photo : c.photo, unread: this.chat.unreadIn(c), messages, participantNames: members.map(name), memberIds: members,
      info: c.group ? members.map(i => this.name(i)).join(', ') : [person?.role, person?.department].filter(Boolean).join(' · '),
      pinned: this.chat.has(c, 'pinned'), muted: this.chat.has(c, 'muted'), archived: this.chat.has(c, 'archived'), marked: this.chat.has(c, 'marked'),
      color: c.id === 'all' ? 'bg-mint' : person?.color ?? 'bg-brand',
      last: last ? (last.raw.sys ? '' : last.me ? 'You: ' : c.group ? last.sender.split(' ')[0] + ': ' : '') + this.brief(last) : c.id === 'all' ? 'No messages yet' : 'No messages' };
  }
  private sysText(m: ChatMessage) { return `${this.name(m.from)} ${(m.text ?? '').replace(/\{([\w-]+)\}/g, (_, id) => id === this.uid ? 'you' : this.name(id))}`.replace('You is now', 'You are now').replace('You now lets', 'You now let'); }
  /** One line that stands for a message in the chat list, in quotes and in search. */
  brief(m: Message): string {
    if (m.raw.gone) return 'This message was deleted';
    const f = m.file, what = !f ? '' : m.kind === 'image' ? '📷 Photo' : m.kind === 'video' ? '🎥 Video' : f.secs !== undefined ? `🎤 Voice message (${this.clock(f.secs)})` : m.kind === 'audio' ? `🎵 ${f.name}` : `📄 ${f.name}`;
    return m.raw.poll ? `📊 ${m.raw.poll.q}` : [what, m.text].filter(Boolean).join(' ');
  }

  ngOnInit(): void {
    void this.signalR.connect();
    this.subscriptions.add(this.signalR.connected$.subscribe(value => this.connected = value));
    this.subscriptions.add(this.signalR.message$.subscribe(message => {
      try { this.chat.receive(message.conversationId, message.sender, message.text); } catch { return; }
      this.refresh(); if (this.active.id === message.conversationId && !this.away) setTimeout(() => this.down());
    }));
    setTimeout(() => this.down());
  }
  ngOnDestroy(): void { this.subscriptions.unsubscribe(); this.rec?.stop(false); this.conversations.forEach(c => this.dropPending(c)); }

  // ---- Chat list
  get list() {
    const term = this.search.trim().toLowerCase();
    return this.conversations.filter(c => (term || !!c.archived === this.showArchived) &&
      (this.filter === 'all' || (this.filter === 'unread' ? !!c.unread || !!c.marked : this.filter === 'groups' ? c.group : !c.group)) &&
      (!term || c.name.toLowerCase().includes(term) || c.last.toLowerCase().includes(term)));
  }
  filterCount(f: Filter): number { return this.conversations.filter(c => !c.archived && (f === 'all' || (f === 'unread' ? !!c.unread || !!c.marked : f === 'groups' ? c.group : !c.group))).length; }
  get archivedCount() { return this.conversations.filter(c => c.archived).length; }
  open(c: Conversation) {
    if (c !== this.active) { this.rec?.stop(false); this.cancelEdit(); this.panel = ''; }
    this.newFrom = c.unread ? c.messages.filter(m => !m.me && !m.raw.sys && !m.raw.gone).slice(-c.unread)[0]?.id ?? '' : '';
    this.hold = ''; this.active = c; this.showThread = true; this.limit = PAGE; this.attachmentError = ''; this.chat.markRead(c.id); this.refresh(); this.settle();
  }
  private settle() { this.away = this.emojiOpen = this.attachOpen = false; setTimeout(() => { this.grow(); this.down(); }); }
  /** Runs a change, shows any problem, and reloads. */
  private act(fn: () => void): boolean {
    if (this.signedInElsewhere()) return false;
    try { fn(); } catch (e: any) { this.toast.err(e.message); return false; }
    this.refresh(); this.stick(); return true;
  }
  /** Someone at the latest message stays there when the size of the page changes. */
  private stick() { if (!this.away) setTimeout(() => this.down()); }
  flag(c: Conversation, f: ChatFlag) { this.menu = null; if (!c.raw) return; this.act(() => this.chat.flag(c.id, f)); if (f === 'archived' && !this.archivedCount) this.showArchived = false; }
  toggleRead(c: Conversation) { this.menu = null; if (c.unread || c.marked) this.act(() => this.chat.markRead(c.id)); else { this.hold = c.id; if (c === this.active) this.showThread = false; this.act(() => this.chat.flag(c.id, 'marked')); } }
  askClear(c: Conversation) { this.ask('Clear this chat?', `All messages in ${c.name} will be removed for you. Other people keep theirs.`, 'Clear chat', () => this.act(() => this.chat.clear(c.id))); }
  askRemove(c: Conversation) {
    this.ask('Delete this chat?', `${c.name} will be removed from your list. Other people keep their messages.`, 'Delete chat', () => {
      if (!c.raw) { this.conversations = this.conversations.filter(x => x !== c); this.refresh(); } else this.act(() => this.chat.remove(c.id));
    });
  }
  askLeave(c: Conversation) { this.ask(`Leave ${c.name}?`, 'You will not get new messages. You can still read the old ones.', 'Leave group', () => this.act(() => this.chat.leave(c.id))); }
  private ask(title: string, text: string, label: string, run: () => void) { this.menu = null; this.dialog = { kind: 'confirm', title, text, label, run }; }
  confirm() { const run = this.dialog?.run; this.dialog = null; run?.(); }

  // ---- Messages on screen
  get shown() { return this.active.messages.slice(-this.limit); }
  get hiddenCount() { return Math.max(0, this.active.messages.length - this.limit); }
  older() { const el = this.scroller?.nativeElement, h = el?.scrollHeight ?? 0; this.limit += PAGE; setTimeout(() => { if (el) el.scrollTop += el.scrollHeight - h; }); }
  byId(_: number, m: { id: string }) { return m.id; }
  newDay(i: number) { return this.active.messages[i].day !== this.active.messages[i - 1]?.day; }
  /** Messages in a row from one person sit together, with one name. */
  starts(i: number) { const m = this.active.messages[i], p = this.active.messages[i - 1]; return !p || p.me !== m.me || p.from !== m.from || p.day !== m.day || !!p.raw.sys !== !!m.raw.sys; }
  ends(i: number) { const m = this.active.messages[i], n = this.active.messages[i + 1]; return !n || this.starts(i + 1) || n.time !== m.time; }
  parts(m: Message) { return m.parts ??= chatParts(m.text ?? '', this.active.group ? this.mentionable(true) : []); }
  big(m: Message) { return !!m.text && !m.file && m.text.length < 30 && onlyEmoji(m.text); }
  mentionable(all = false): Person[] { return this.active.memberIds.filter(i => all || i !== this.uid).map(i => ({ id: i, name: this.tenant.user(i)?.name ?? '', info: this.people.find(p => p.id === i)?.role ?? '' })); }
  nameTone(id: string) { return NAME_TONES[[...id].reduce((n, x) => n + x.charCodeAt(0), 0) % NAME_TONES.length]; }
  /** Light avatar colours need dark letters. */
  tint(color: string) { return color + (color === 'bg-mint' || color === 'bg-sun' ? ' text-[#17132e]' : color === 'bg-rose' ? ' !bg-[#c2255c] text-white' : ' text-white'); }
  colorOf(id: string) { return this.people.find(p => p.id === id)?.color ?? 'bg-brand'; }
  onScroll() { const el = this.scroller!.nativeElement; this.away = el.scrollHeight - el.scrollTop - el.clientHeight > 120; }
  down(): void { this.away = false; const el = this.scroller?.nativeElement; if (el) el.scrollTop = el.scrollHeight; }
  jump(id: string) {
    const i = this.active.messages.findIndex(m => m.id === id); if (i < 0) { this.toast.err('That message is no longer in this chat.'); return; }
    this.limit = Math.max(this.limit, this.active.messages.length - i + 10); this.flash = id;
    if (typeof matchMedia === 'function' && !matchMedia('(min-width: 1280px)').matches) this.panel = '';
    setTimeout(() => document.getElementById('msg-' + id)?.scrollIntoView({ block: 'center' })); setTimeout(() => { if (this.flash === id) this.flash = ''; }, 1800);
  }

  // ---- Menus
  openMenu(e: MouseEvent, x: { m?: Message; c?: Conversation }) {
    e.preventDefault(); e.stopPropagation(); if (x.m?.raw.sys) return;
    const h = x.m ? 430 : 330, b = (e.currentTarget as HTMLElement).getBoundingClientRect(), px = e.clientX || b.left, py = e.clientY || b.bottom; // a key press has no mouse position
    this.emojiOpen = this.attachOpen = false; this.menu = { ...x, x: Math.max(8, Math.min(px, innerWidth - 268)), y: Math.max(8, Math.min(py, innerHeight - h)) };
  }
  @HostListener('document:click') closeMenus() { this.emojiOpen = this.attachOpen = false; this.menu = null; }
  @HostListener('document:keydown.escape') onEscape() {
    if (this.viewer) this.viewer = null; else if (this.menu || this.emojiOpen || this.attachOpen) this.closeMenus(); else if (this.dialog) this.dialog = null;
    else if (this.newMessageModal) this.closeNewMessage(); else if (this.editing) this.cancelEdit(); else if (this.active.reply) this.active.reply = undefined; else this.panel = '';
  }
  reply(m: Message) { this.menu = null; this.cancelEdit(); this.active.reply = m; this.focus(); }
  react(m: Message, emoji: string) { this.menu = null; this.act(() => this.chat.react(this.active.id, m.id, emoji)); }
  star(m: Message, c = this.active) { this.menu = null; this.act(() => this.chat.star(c.id, m.id)); }
  vote(m: Message, i: number) { this.act(() => this.chat.vote(this.active.id, m.id, i)); }
  async copy(m: Message) { this.menu = null; try { await navigator.clipboard.writeText(m.text ?? ''); this.toast.ok('Message copied.'); } catch { this.toast.err('Copying is blocked in this browser.'); } }
  canEdit(m: Message) { return this.canSend && this.chat.canEdit(m.raw); }
  startEdit(m: Message) { this.menu = null; this.keptDraft = this.active.draft ?? ''; this.active.reply = undefined; this.editing = m; this.active.draft = m.text; this.focus(); }
  cancelEdit() { if (!this.editing) return; this.editing = null; this.active.draft = this.keptDraft; setTimeout(() => this.grow()); }
  askDelete(m: Message) { this.menu = null; this.dialog = { kind: 'delete', m, title: 'Delete this message?' }; }
  canDeleteForAll(m: Message) { return !!this.active.raw && this.chat.canDeleteForAll(this.active.raw, m.raw); }
  deleteMessage(m: Message, everyone: boolean) { this.dialog = null; if (this.editing?.id === m.id) this.cancelEdit(); this.act(() => everyone ? this.chat.deleteForAll(this.active.id, m.id) : this.chat.deleteForMe(this.active.id, m.id)); }
  openForward(m: Message) { this.menu = null; this.selectedRecipients = []; this.newRecipientSearch = ''; this.dialog = { kind: 'forward', m, title: 'Forward to' }; }
  /** Chats first, then people without a chat yet. */
  get targets() {
    const q = this.newRecipientSearch.trim().toLowerCase(), chats = this.conversations.filter(c => c.raw && this.chat.canSend(c.raw));
    return [...chats.map(c => ({ id: c.id, to: c.to, name: c.name, info: c.info ?? '', color: c.color })), ...this.people.filter(p => !this.conversations.some(c => c.to === p.id && c.raw)).map(p => ({ id: this.chat.directId(p.id), to: p.id as string | undefined, name: p.name, info: p.role, color: p.color }))].filter(t => t.name.toLowerCase().includes(q));
  }
  forward() {
    const m = this.dialog!.m!.raw, to = this.targets; this.newRecipientSearch = ''; const picked = [...new Set([...to, ...this.targets])].filter((t, i, l) => this.selectedRecipients.includes(t.id) && l.findIndex(x => x.id === t.id) === i);
    if (!picked.length) return;
    const p = m.poll && { q: m.poll.q, options: m.poll.options, multi: m.poll.multi };
    if (this.act(() => picked.forEach(t => this.chat.send(t.id, { text: m.text, file: m.file, poll: p, fwd: true }, t.to)))) this.toast.ok(`Forwarded to ${picked.length === 1 ? picked[0].name : picked.length + ' chats'}.`);
    this.dialog = null; this.selectedRecipients = []; if (!this.away) setTimeout(() => this.down());
  }
  showSeen(m: Message) { this.menu = null; this.dialog = { kind: 'info', m, title: 'Message info' }; }
  seen(m: Message) { return this.chat.seenBy(this.active.raw!, m.raw); }

  // ---- Writing
  get canSend() { return !this.active.raw || this.chat.canSend(this.active.raw); }
  get whyNot() { const r = this.active.raw; return !r ? '' : !this.chat.inside(r) ? 'You are no longer in this group.' : r.group ? 'Only group admins can send messages.' : 'This person is no longer active.'; }
  private focus() { setTimeout(() => { this.box?.nativeElement.focus(); this.grow(); }); }
  /** The message box grows with the text, up to about five lines. Only after that does it show a scroll bar. */
  grow() { const el = this.box?.nativeElement; if (!el) return; el.style.height = 'auto'; const h = el.scrollHeight + el.offsetHeight - el.clientHeight; el.style.height = Math.min(h, 128) + 'px'; el.style.overflowY = h > 128 ? 'auto' : 'hidden'; }
  insert(s: string) {
    const el = this.box?.nativeElement, text = this.active.draft ?? '', from = el?.selectionStart ?? text.length, to = el?.selectionEnd ?? from;
    this.active.draft = text.slice(0, from) + s + text.slice(to);
    setTimeout(() => { el?.focus(); el?.setSelectionRange(from + s.length, from + s.length); this.grow(); });
  }
  onMessageEnter(event: KeyboardEvent): void {
    if (event.shiftKey || event.isComposing || this.mention?.matches.length) return; // Enter chooses a name while the @ list is open
    event.preventDefault(); this.send();
  }
  /** Saves to one conversation and shows any problem. Returns false if it was not saved. */
  private post(c: Conversation, body: ChatBody): boolean {
    if (this.signedInElsewhere()) return false;
    this.attachmentError = '';
    const r = c.reply; try { this.chat.send(c.id, { ...body, reply: r && { id: r.id, from: r.from, text: this.brief(r).slice(0, 200) } }, c.to); } catch (e: any) { this.attachmentError = e.message; return false; }
    c.reply = undefined; this.newFrom = ''; this.refresh(); return true;
  }
  send(): void {
    const c = this.active, text = c.draft?.trim();
    if (this.editing) { const m = this.editing; if (text && this.act(() => this.chat.edit(c.id, m.id, text))) { this.cancelEdit(); this.focus(); } return; }
    if (c.pending?.length) { void this.sendFiles(); return; }
    if (!text) return;
    if (text.length > LONG) { void this.sendLong(c, text); return; }
    if (!this.post(c, { text })) return;
    c.draft = ''; void this.signalR.sendMessage(c.id, text); this.settle();
  }
  /** Very long text goes as a text file, because saved messages share a small space with the rest of the app. */
  private async sendLong(c: Conversation, text: string) {
    if (this.busy || this.signedInElsewhere()) return;
    if (await this.saveAndPost(c, new File([text], 'Long message.txt', { type: 'text/plain' }), 'Saving a long message...')) { c.draft = ''; this.toast.ok('The text was very long, so it was sent as a text file.'); if (c === this.active) this.settle(); }
  }
  private async saveAndPost(c: Conversation, file: File, label: string, text?: string, secs?: number): Promise<boolean> {
    this.busy = label; let saved: ChatFile;
    try { saved = await this.chat.saveFile(file, secs); } catch (e: any) { this.attachmentError = e.message; return false; } finally { this.busy = ''; }
    if (this.post(c, { file: saved, text })) return true;
    this.chat.dropFile(saved.id); return false;
  }

  // ---- Files
  attach(e: Event): void { const input = e.target as HTMLInputElement, files = Array.from(input.files ?? []); input.value = ''; this.attachOpen = false; this.addFiles(files); }
  addFiles(files: File[]) {
    if (!files.length || !this.canSend || this.signedInElsewhere()) return;
    this.cancelEdit(); this.attachmentError = files.some(f => !f.size) ? 'Empty files were left out.' : '';
    this.active.pending = [...(this.active.pending ?? []), ...files.filter(f => f.size).map(file => { const kind = kindOf(file); return { file, kind, url: kind === 'image' ? URL.createObjectURL(file) : '', size: fileSize(file.size) }; })]; this.focus();
  }
  unpick(p: Pending) { if (p.url) URL.revokeObjectURL(p.url); this.active.pending = this.active.pending?.filter(x => x !== p); }
  dropPending(c: Conversation) { c.pending?.forEach(p => p.url && URL.revokeObjectURL(p.url)); c.pending = undefined; }
  paste(e: ClipboardEvent) { const files = Array.from(e.clipboardData?.files ?? []); if (files.length) { e.preventDefault(); this.addFiles(files); } }
  dragOver(e: DragEvent) { if (!this.canSend || !e.dataTransfer?.types.includes('Files')) return; e.preventDefault(); this.dragging = true; }
  drop(e: DragEvent) { e.preventDefault(); this.dragging = false; this.addFiles(Array.from(e.dataTransfer?.files ?? [])); }
  /** The typed text becomes the caption of the first file. Files that could not be saved stay in the tray. */
  private async sendFiles() {
    const c = this.active, all = c.pending ?? []; if (this.busy) return;
    for (const [i, p] of all.entries()) {
      if (!await this.saveAndPost(c, p.file, `Saving ${p.file.name}${all.length > 1 ? ` (${i + 1} of ${all.length})` : ''}...`, c.draft)) return;
      c.draft = ''; if (p.url) URL.revokeObjectURL(p.url); c.pending = c.pending?.filter(x => x !== p);
    }
    if (c === this.active) this.settle();
  }
  async download(f: ChatFile): Promise<void> {
    const blob = await this.chat.loadFile(f.id).catch(() => undefined);
    if (!blob) { this.toast.err('That file is no longer in this browser.'); return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = f.name; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000); // a very large file needs time to start
  }

  // ---- Voice messages
  async record() {
    if (this.rec || this.busy || this.signedInElsewhere()) return; this.attachmentError = ''; const c = this.active;
    let stream: MediaStream; try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch { this.attachmentError = 'The microphone is not available. Allow it in the browser and try again.'; return; }
    if (c !== this.active || typeof MediaRecorder === 'undefined') { stream.getTracks().forEach(t => t.stop()); return; }
    const r = new MediaRecorder(stream), chunks: Blob[] = [], rec = { secs: 0, stop: (_: boolean) => {} }, timer = setInterval(() => rec.secs++, 1000); let keep = false;
    r.addEventListener('dataavailable', e => chunks.push(e.data));
    r.addEventListener('stop', () => { // addEventListener, so Angular updates the screen
      clearInterval(timer); stream.getTracks().forEach(t => t.stop()); if (this.rec === rec) this.rec = null; if (!keep || !chunks.length) return;
      const type = (r.mimeType || 'audio/webm').split(';')[0], ext = type.includes('mp4') ? 'm4a' : type.includes('ogg') ? 'ogg' : 'webm';
      void this.saveAndPost(c, new File(chunks, `Voice message.${ext}`, { type }), 'Saving the voice message...', undefined, Math.max(1, rec.secs)).then(ok => { if (ok && c === this.active) this.settle(); });
    });
    rec.stop = send => { keep = send; if (r.state !== 'inactive') r.stop(); }; r.start(); this.rec = rec;
  }
  clock(s: number) { return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }

  // ---- Polls
  openPoll() { this.attachOpen = false; this.poll = { q: '', options: ['', ''], multi: false }; this.pollError = ''; this.dialog = { kind: 'poll', title: 'Create a poll' }; }
  byIndex(i: number) { return i; }
  sendPoll() {
    const options = this.poll.options.map(o => o.trim()).filter(Boolean), q = this.poll.q.trim();
    this.pollError = !q ? 'Write a question.' : options.length < 2 ? 'Add at least two options.' : new Set(options.map(o => o.toLowerCase())).size < options.length ? 'Two options are the same.' : ''; if (this.pollError) return;
    this.dialog = null; if (this.post(this.active, { poll: { q, options, multi: this.poll.multi } })) this.settle();
  }
  pollView(m: Message) {
    const p = m.raw.poll!, votes = Object.entries(p.votes).filter(([, v]) => v.length);
    return p.options.map((text, i) => { const who = votes.filter(([, v]) => v.includes(i)).map(([id]) => id); return { text, count: who.length, pct: votes.length ? Math.round(who.length / votes.length * 100) : 0, mine: who.includes(this.uid), names: who.map(id => this.name(id)).join(', ') }; });
  }
  voters(m: Message) { return Object.values(m.raw.poll!.votes).filter(v => v.length).length; }

  // ---- Side panel
  openPanel(p: 'info' | 'search' | 'starred') { this.menu = null; this.panel = this.panel === p ? '' : p; this.find = ''; this.infoEdit = false; this.stick(); }
  get found() { const q = this.find.trim().toLowerCase(); return q ? this.active.messages.filter(m => !m.raw.sys && !m.raw.gone && (this.brief(m) + ' ' + (m.file?.name ?? '')).toLowerCase().includes(q)).reverse().slice(0, 100) : []; }
  get starredList() { return this.conversations.flatMap(c => c.messages.filter(m => m.starred).map(m => ({ id: m.id, c, m }))).sort((a, b) => b.m.raw.at - a.m.raw.at); }
  openStarred(x: { c: Conversation; m: Message }) { if (x.c !== this.active) this.open(x.c); setTimeout(() => this.jump(x.m.id), 50); }
  get media() { return this.active.messages.filter(m => m.kind === 'image' || m.kind === 'video').reverse().slice(0, 12); }
  get docs() { return this.active.messages.filter(m => m.kind === 'file' || m.kind === 'audio' && m.file!.secs === undefined).reverse().slice(0, 20); }
  get inside() { return !!this.active.raw && this.chat.inside(this.active.raw); }
  get admin() { return !!this.active.raw && this.inside && this.chat.isAdmin(this.active.raw); }
  get canEditInfo() { return !!this.active.raw && this.chat.canEditInfo(this.active.raw); }
  get members() { const r = this.active.raw!; return this.active.memberIds.map(id => ({ id, name: this.name(id), color: this.colorOf(id), info: this.people.find(p => p.id === id)?.role ?? '', admin: r.id !== 'all' && this.chat.isAdmin(r, id) })).sort((a, b) => +(b.id === this.uid) - +(a.id === this.uid) || +b.admin - +a.admin || a.name.localeCompare(b.name)); }
  editInfo() { this.infoEdit = true; this.infoName = this.active.name; this.infoAbout = this.active.raw?.about ?? ''; }
  saveInfo() { if (this.act(() => this.chat.setInfo(this.active.id, { name: this.infoName, about: this.infoAbout }))) this.infoEdit = false; }
  async pickPhoto(e: Event, forNew = false) {
    const input = e.target as HTMLInputElement, file = input.files?.[0], c = this.active; input.value = ''; if (!file) return;
    try { const photo = await squarePhoto(file, 128); if (forNew) this.newGroupPhoto = photo; else this.act(() => this.chat.setInfo(c.id, { photo })); } catch { this.toast.err('This picture could not be opened.'); }
  }
  removePhoto() { this.act(() => this.chat.setInfo(this.active.id, { photo: '' })); }
  setRule(rule: 'adminsSend' | 'adminsEdit', on: boolean) { this.act(() => this.chat.setRule(this.active.id, rule, on)); }
  setAdmin(id: string, on: boolean) { this.act(() => this.chat.setAdmin(this.active.id, id, on)); }
  askKick(p: { id: string; name: string }) { this.ask(`Remove ${p.name}?`, `${p.name} will not see new messages in ${this.active.name}.`, 'Remove', () => this.act(() => this.chat.removeMember(this.active.id, p.id))); }
  openAdd() { this.selectedRecipients = []; this.newRecipientSearch = ''; this.dialog = { kind: 'add', title: 'Add members' }; }
  get addable() { return this.recipients.filter(p => !this.active.memberIds.includes(p.id)); }
  addMembers() { const ids = this.selectedRecipients; this.dialog = null; this.selectedRecipients = []; this.act(() => this.chat.addMembers(this.active.id, ids)); }

  // ---- New chat and new group
  get recipients() {
    const term = this.newRecipientSearch.trim().toLowerCase();
    return this.people.filter(p => !term || `${p.name} ${p.role} ${p.department}`.toLowerCase().includes(term));
  }
  openNewMessage(): void { this.newMessageMode = 'direct'; this.newRecipientSearch = this.newGroupName = this.newGroupAbout = this.newGroupPhoto = ''; this.selectedRecipients = []; this.newMessageModal = true; }
  closeNewMessage(): void { this.newMessageModal = false; }
  setNewMessageMode(mode: 'direct' | 'group'): void { this.newMessageMode = mode; this.selectedRecipients = []; }
  toggleRecipient(id: string): void { this.selectedRecipients = this.selectedRecipients.includes(id) ? this.selectedRecipients.filter(n => n !== id) : [...this.selectedRecipients, id]; }
  startDirectMessage(to: string): void {
    const id = this.chat.directId(to), person = this.people.find(p => p.id === to)!;
    let conversation = this.conversations.find(c => c.id === id);
    if (!conversation) {
      conversation = { id, to, name: person.name, group: false, last: 'New conversation', unread: 0, color: person.color, photo: this.tenant.user(to)?.photo, info: [person.role, person.department].filter(Boolean).join(' · '), participantNames: [this.myName, person.name], memberIds: [this.uid, to], messages: [] };
      this.conversations.unshift(conversation);
    }
    this.newMessageModal = false; this.dialog = null; this.open(conversation);
  }
  createGroup(): void {
    if (this.signedInElsewhere()) { this.newMessageModal = false; return; }
    let id: string;
    try { id = this.chat.createGroup(this.newGroupName, this.selectedRecipients, this.newGroupAbout, this.newGroupPhoto); } catch (e: any) { this.toast.err(e.message); return; }
    this.refresh(); this.filter = 'all'; this.search = ''; this.showArchived = false; this.newMessageModal = false;
    this.open(this.conversations.find(c => c.id === id)!);
  }
  startMeeting(): void {
    const meeting = this.meetingService.add({
      title: this.active.group ? `${this.active.name} meeting` : `Meeting with ${this.active.name}`,
      time: new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' }).format(new Date()),
      who: this.active.group ? this.active.name : 'Direct meeting'
    }, this.active.memberIds);
    void this.router.navigate(['/meetings'], { queryParams: { join: meeting.id } });
  }
  private time(at: number): string { return new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' }).format(at); }
  private day(at: number): string {
    const d = new Date(at), y = new Date(); if (d.toDateString() === y.toDateString()) return 'Today';
    y.setDate(y.getDate() - 1); return d.toDateString() === y.toDateString() ? 'Yesterday' : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  }
}
