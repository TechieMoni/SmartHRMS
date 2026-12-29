import { Component, ElementRef, HostListener, OnDestroy, OnInit, ViewChild, inject } from '@angular/core';
import { AuthService } from '../core/auth.service';
import { Chat, ChatFile, ChatService } from '../core/chat.service';
import { TenantService } from '../core/tenant.service';
import { Subscription } from 'rxjs';
import { SignalRService } from '../core/signalr.service';
import { Router } from '@angular/router';
import { MeetingService } from '../core/meeting.service';

interface Message { id: string; me: boolean; sender: string; text?: string; file?: ChatFile; time: string; day: string; }
interface Conversation { id: string; /** The other person in a direct chat. */ to?: string; name: string; group: boolean; online?: boolean; last: string; unread: number; color: string; participantNames: string[]; memberIds: string[]; messages: Message[]; draft?: string; }

@Component({ selector: 'app-chat', templateUrl: './chat.component.html' })
export class ChatComponent implements OnInit, OnDestroy {
  private auth = inject(AuthService); private tenant = inject(TenantService); private chat = inject(ChatService);
  private uid = this.auth.currentUser?.id ?? '';
  myName = this.auth.currentUser?.name ?? '';
  others = this.tenant.users(this.auth.companyId).filter(u => u.id !== this.auth.currentUser?.id && u.active).map((u, i) => ({
    id: u.id, name: u.name, role: u.title || this.tenant.role(u.roleId)?.name || '', department: u.dept || '', online: false, color: ['bg-rose', 'bg-brand', 'bg-mint', 'bg-sun'][i % 4] }));
  @ViewChild('scroller') scroller!: ElementRef<HTMLElement>;
  filter: 'all' | 'groups' | 'direct' = 'all';
  /** True when the reader has scrolled up from the latest message. */
  away = false;
  emojiOpen = false;
  emojis = ['😀', '😂', '😊', '😍', '😎', '🤔', '👍', '👏', '🙏', '💪', '👌', '🤝', '🎉', '🎂', '❤️', '🔥', '⭐', '✅', '👋', '☕', '📌', '📅', '💡', '🚀'];
  starters = ['Hi 👋', 'Good morning!', 'Do you have a minute?'];
  @ViewChild('box') box?: ElementRef<HTMLTextAreaElement>;
  search = '';
  showThread = false;
  connected = false;
  groupModal = false;
  newMessageModal = false;
  newMessageMode: 'direct' | 'group' = 'direct';
  newRecipientSearch = '';
  attachmentError = '';
  newGroupName = '';
  selectedRecipients: string[] = [];
  private subscriptions = new Subscription();

  conversations: Conversation[] = [];
  active!: Conversation;

  people = this.others;

  private signalR = inject(SignalRService); private meetingService = inject(MeetingService); private router = inject(Router);

  constructor() { this.refresh(); this.active = this.conversations[0]; }

  /** Reloads saved chats, keeping drafts and any new direct chat that has no message yet. */
  @HostListener('document:visibilitychange') refresh(): void {
    if (this.signedInElsewhere()) return;
    if (this.active && this.watching) this.chat.markRead(this.active.id);
    const old = this.conversations, when = (c: Chat) => c.messages[c.messages.length - 1]?.at ?? c.createdAt;
    const saved = this.chat.mine().sort((a, b) => when(b) - when(a)).map(c => Object.assign(old.find(o => o.id === c.id) ?? {}, this.view(c)) as Conversation);
    this.conversations = [...old.filter(o => !o.group && !o.messages.length && !saved.includes(o)), ...saved];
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
  private view(c: Chat): Partial<Conversation> {
    const to = c.group ? undefined : c.members.find(m => m !== this.uid), name = (id: string) => this.tenant.user(id)?.name ?? 'Former user';
    const messages = c.messages.map(m => ({ id: m.id, me: m.from === this.uid, sender: name(m.from), text: m.text, file: m.file, time: this.time(m.at), day: this.day(m.at) }));
    const last = messages[messages.length - 1], members = c.id === 'all' ? this.tenant.users(this.auth.companyId).filter(u => u.active).map(u => u.id) : c.members;
    return { id: c.id, to, name: to ? name(to) : c.name, group: c.group, online: false, unread: this.chat.unreadIn(c), messages, participantNames: members.map(name), memberIds: members,
      color: c.id === 'all' ? 'bg-mint' : this.people.find(p => p.id === to)?.color ?? 'bg-brand',
      last: last ? (last.me ? 'You: ' : c.group ? last.sender.split(' ')[0] + ': ' : '') + (last.text ?? last.file?.name ?? '') : c.id === 'all' ? 'No messages yet' : `${members.length - 1} members added` };
  }
  byId(_: number, m: Message) { return m.id; }
  newDay(i: number) { return this.active.messages[i].day !== this.active.messages[i - 1]?.day; }

  ngOnInit(): void {
    void this.signalR.connect();
    this.subscriptions.add(this.signalR.connected$.subscribe(value => this.connected = value));
    this.subscriptions.add(this.signalR.message$.subscribe(message => {
      try { this.chat.receive(message.conversationId, message.sender, message.text); } catch { return; }
      this.refresh(); if (this.active.id === message.conversationId && !this.away) setTimeout(() => this.down());
    }));
  }

  ngOnDestroy(): void { this.subscriptions.unsubscribe(); }

  /** Light avatar colours need dark letters. */
  tint(color: string) { return color + (color === 'bg-mint' || color === 'bg-sun' ? ' text-ink' : ' text-white'); }
  /** Messages in a row from one person sit together, with one name and one time. */
  starts(i: number) { const m = this.active.messages[i], p = this.active.messages[i - 1]; return !p || p.me !== m.me || p.sender !== m.sender || p.day !== m.day; }
  ends(i: number) { const m = this.active.messages[i], n = this.active.messages[i + 1]; return !n || this.starts(i + 1) || n.time !== m.time; }
  onScroll() { const el = this.scroller.nativeElement; this.away = el.scrollHeight - el.scrollTop - el.clientHeight > 120; }
  /** The message box grows with the text, up to about five lines. */
  grow() { const el = this.box?.nativeElement; if (!el) return; el.style.height = 'auto'; el.style.height = Math.min(el.scrollHeight, 128) + 'px'; }
  insert(s: string) {
    const el = this.box?.nativeElement, text = this.active.draft ?? '', from = el?.selectionStart ?? text.length, to = el?.selectionEnd ?? from;
    this.active.draft = text.slice(0, from) + s + text.slice(to); this.emojiOpen = false;
    setTimeout(() => { el?.focus(); el?.setSelectionRange(from + s.length, from + s.length); this.grow(); });
  }
  @HostListener('document:click') closeEmoji() { this.emojiOpen = false; }
  @HostListener('document:keydown.escape') onEscape() { if (this.emojiOpen) this.emojiOpen = false; else this.closeNewMessage(); }

  get list() {
    const term = this.search.trim().toLowerCase();
    return this.conversations.filter(c =>
      (this.filter === 'all' || (this.filter === 'groups' ? c.group : !c.group)) &&
      (!term || c.name.toLowerCase().includes(term) || c.last.toLowerCase().includes(term))
    );
  }

  get recipients() {
    const term = this.newRecipientSearch.trim().toLowerCase();
    return this.people.filter(p =>
      !term || p.name.toLowerCase().includes(term) || p.role.toLowerCase().includes(term) || p.department.toLowerCase().includes(term)
    );
  }

  open(c: Conversation) { this.active = c; this.showThread = true; this.chat.markRead(c.id); this.refresh(); this.settle(); }
  private settle() { this.away = this.emojiOpen = false; setTimeout(() => { this.grow(); this.down(); }); }

  onMessageEnter(event: KeyboardEvent): void {
    if (event.shiftKey || event.isComposing) return;
    event.preventDefault();
    this.send();
  }

  /** Saves to one conversation and shows any problem. Returns false if it was not saved. */
  private post(c: Conversation, body: { text?: string; file?: ChatFile }): boolean {
    if (this.signedInElsewhere()) return false;
    this.attachmentError = '';
    try { this.chat.send(c.id, body, c.to); } catch (e: any) { this.attachmentError = e.message; return false; }
    this.refresh(); return true;
  }
  send(): void {
    const c = this.active, text = c.draft?.trim();
    if (!text || !this.post(c, { text })) return;
    c.draft = '';
    void this.signalR.sendMessage(c.id, text);
    this.settle();
  }

  async attach(e: Event): Promise<void> {
    this.attachmentError = '';
    const input = e.target as HTMLInputElement, c = this.active, file = input.files?.[0];
    if (!file || this.signedInElsewhere()) return;
    input.value = '';
    if (file.size > 10 * 1024 * 1024) { this.attachmentError = 'The file must be smaller than 10 MB.'; return; }
    let saved: ChatFile;
    try { saved = await this.chat.saveFile(file); } catch { this.attachmentError = 'Could not save the file in this browser.'; return; }
    if (this.post(c, { file: saved }) && c === this.active) setTimeout(() => this.down());
  }
  async download(f: ChatFile): Promise<void> {
    const blob = await this.chat.loadFile(f.id).catch(() => undefined);
    if (!blob) { this.attachmentError = 'That file is no longer in this browser.'; return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = f.name; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  openNewMessage(): void {
    this.newMessageMode = 'direct';
    this.newRecipientSearch = '';
    this.newGroupName = '';
    this.selectedRecipients = [];
    this.newMessageModal = true;
  }
  closeNewMessage(): void { this.newMessageModal = false; }
  setNewMessageMode(mode: 'direct' | 'group'): void {
    this.newMessageMode = mode;
    this.selectedRecipients = [];
  }
  toggleRecipient(id: string): void {
    this.selectedRecipients = this.selectedRecipients.includes(id) ? this.selectedRecipients.filter(n => n !== id) : [...this.selectedRecipients, id];
  }
  startDirectMessage(to: string): void {
    const id = this.chat.directId(to), person = this.people.find(p => p.id === to)!;
    let conversation = this.conversations.find(c => c.id === id);
    if (!conversation) {
      conversation = { id, to, name: person.name, group: false, online: person.online, last: 'New conversation', unread: 0, color: person.color, participantNames: [this.myName, person.name], memberIds: [this.uid, to], messages: [] };
      this.conversations.unshift(conversation);
    }
    this.newMessageModal = false;
    this.open(conversation);
  }

  openNewGroup(): void { this.openNewMessage(); this.setNewMessageMode('group'); }
  closeNewGroup(): void { this.closeNewMessage(); }

  createGroup(): void {
    if (this.signedInElsewhere()) { this.newMessageModal = false; return; }
    let id: string;
    try { id = this.chat.createGroup(this.newGroupName, this.selectedRecipients); } catch (e: any) { this.attachmentError = e.message; this.newMessageModal = false; return; }
    this.refresh();
    this.filter = 'groups';
    this.newMessageModal = false;
    this.groupModal = false;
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

  down(): void { this.away = false; const el = this.scroller?.nativeElement; if (el) el.scrollTop = el.scrollHeight; }

  filterCount(filter: 'all' | 'groups' | 'direct'): number {
    if (filter === 'all') return this.conversations.length;
    return this.conversations.filter(c => filter === 'groups' ? c.group : !c.group).length;
  }
}
