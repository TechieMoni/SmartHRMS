import { Component, ElementRef, OnDestroy, OnInit, ViewChild, inject } from '@angular/core';
import { AuthService } from '../core/auth.service';
import { TenantService } from '../core/tenant.service';
import { Subscription } from 'rxjs';
import { ChatService, ChatConversationView } from '../core/chat.service';
import { Router } from '@angular/router';
import { MeetingService } from '../core/meeting.service';

interface Message { me: boolean; sender: string; text?: string; file?: { name: string; size: string }; time: string; }
interface Conversation { id: string; name: string; group: boolean; online?: boolean; last: string; unread: number; color: string; participantNames: string[]; messages: Message[]; }

@Component({ selector: 'app-chat', templateUrl: './chat.component.html' })
export class ChatComponent implements OnInit, OnDestroy {
  private auth = inject(AuthService); private tenant = inject(TenantService); private chat = inject(ChatService);
  myName = this.auth.currentUser?.name ?? '';
  others = this.tenant.users(this.auth.companyId).filter(u => u.id !== this.auth.currentUser?.id && u.active).map((u, i) => ({
    id: u.id, name: u.name, role: u.title || this.tenant.role(u.roleId)?.name || '', department: u.dept || '', online: false, color: ['bg-rose', 'bg-brand', 'bg-mint', 'bg-sun'][i % 4] }));
  @ViewChild('scroller') scroller!: ElementRef<HTMLElement>;
  filter: 'all' | 'groups' | 'direct' = 'all';
  draft = '';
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
  active: Conversation = { id: '', name: 'Messages', group: true, last: 'No messages yet', unread: 0, color: 'bg-mint', participantNames: [this.myName], messages: [] };

  people = this.others;

  constructor(private meetingService: MeetingService, private router: Router) {}

  ngOnInit(): void {
    this.chat.connect();
    this.subscriptions.add(this.chat.connected$.subscribe(value => this.connected = value));
    this.subscriptions.add(this.chat.incoming$.subscribe(message => {
      const conversation = this.conversations.find(c => c.id === message.conversationId);
      if (!conversation) return;
      conversation.messages.push({ me: false, sender: message.sender, text: message.text, time: this.currentTime() });
      conversation.last = message.text;
      if (conversation !== this.active) conversation.unread++;
      setTimeout(() => this.down());
    }));
    void this.refresh();
  }

  ngOnDestroy(): void { this.subscriptions.unsubscribe(); this.chat.disconnect(); }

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

  async open(c: Conversation) { this.active = c; c.unread = 0; this.showThread = true; this.chat.subscribe(c.id); await this.chat.markRead(c.id); setTimeout(() => this.down()); }

  onMessageEnter(event: KeyboardEvent): void {
    if (event.shiftKey) return;
    event.preventDefault();
    this.send();
  }

  async send(): Promise<void> {
    const text = this.draft.trim();
    if (!text || !this.active.id) return;
    this.draft = '';
    try {
      await this.chat.send(this.active.id, text);
      this.active.messages.push({ me: true, sender: 'You', text, time: this.currentTime() });
      this.active.last = text;
    } catch { this.draft = text; }
    setTimeout(() => this.down());
  }

  async attach(e: Event): Promise<void> {
    this.attachmentError = '';
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      this.attachmentError = 'The file must be smaller than 10 MB.';
      input.value = '';
      return;
    }
    try {
      await this.chat.attach(this.active.id, file);
      this.active.messages.push({ me: true, sender: 'You', file: { name: file.name, size: Math.ceil(file.size / 1024) + ' KB' }, time: this.currentTime() });
      this.active.last = 'Sent an attachment';
    } catch (err: any) { this.attachmentError = err.message; }
    input.value = '';
    setTimeout(() => this.down());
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
  toggleRecipient(name: string): void {
    this.selectedRecipients = this.selectedRecipients.includes(name)
      ? this.selectedRecipients.filter(n => n !== name)
      : [...this.selectedRecipients, name];
  }
  async startDirectMessage(personName: string): Promise<void> {
    const person = this.people.find(p => p.name === personName);
    if (!person) return;
    const conversation = await this.chat.openDirect(person.id);
    this.conversations = [conversation, ...this.conversations.filter(c => c.id !== conversation.id)];
    this.active = conversation;
    this.newMessageModal = false;
    this.showThread = true;
    this.chat.subscribe(conversation.id);
  }

  openNewGroup(): void { this.openNewMessage(); this.setNewMessageMode('group'); }
  closeNewGroup(): void { this.closeNewMessage(); }

  async createGroup(): Promise<void> {
    const name = this.newGroupName.trim();
    if (!name || this.selectedRecipients.length === 0) return;
    const memberIds = this.selectedRecipients.map(n => this.people.find(p => p.name === n)?.id).filter(Boolean) as string[];
    const conversation = await this.chat.openGroup(name, memberIds);
    this.conversations.unshift(conversation);
    this.active = conversation;
    this.filter = 'groups';
    this.newMessageModal = false;
    this.groupModal = false;
    this.showThread = true;
    this.chat.subscribe(conversation.id);
  }

  startMeeting(): void {
    const participantNames = [this.myName, ...this.active.participantNames]
      .filter((name, index, all) => all.indexOf(name) === index);

    const meeting = this.meetingService.add({
      title: this.active.group ? `${this.active.name} meeting` : `Meeting with ${this.active.name}`,
      time: new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' }).format(new Date()),
      who: this.active.group ? this.active.name : 'Direct meeting'
    });

    meeting.participantNames = participantNames;
    meeting.attendees = participantNames.length;
    meeting.location = 'Online';
    void this.meetingService.save(meeting).then(() => {
      const saved = this.meetingService.findByTitle(meeting.title);
      void this.router.navigate(['/meetings'], { queryParams: { join: saved?.id || meeting.id } });
    });
  }
  private async refresh() {
    this.conversations = await this.chat.conversations();
    this.conversations.forEach(c => this.chat.subscribe(c.id));
    if (this.conversations[0]) this.active = this.conversations[0];
  }
  private currentTime(): string {
    return new Intl.DateTimeFormat('en-US', {
      hour: 'numeric', minute: '2-digit', second: '2-digit'
    }).format(new Date());
  }

  private down(): void { const el = this.scroller?.nativeElement; if (el) el.scrollTop = el.scrollHeight; }

  filterCount(filter: 'all' | 'groups' | 'direct'): number {
    if (filter === 'all') return this.conversations.length;
    return this.conversations.filter(c => filter === 'groups' ? c.group : !c.group).length;
  }
}
