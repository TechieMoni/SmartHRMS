import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Subscription } from 'rxjs';
import { SignalRService } from '../core/signalr.service';
import { Router } from '@angular/router';
import { MeetingService } from '../core/meeting.service';

interface Message { me: boolean; sender: string; text?: string; file?: { name: string; size: string }; time: string; }
interface Conversation { id: number; name: string; group: boolean; online?: boolean; last: string; unread: number; color: string; participantNames: string[]; messages: Message[]; }

@Component({ selector: 'app-chat', templateUrl: './chat.component.html' })
export class ChatComponent implements OnInit, OnDestroy {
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

  conversations: Conversation[] = [
    { id: 1, name: 'Engineering', group: true, last: 'Deploy is done', unread: 3, color: 'bg-brand', participantNames: ['Vimal Dhanajeyan', 'Rahul Menon', 'Divya R'], messages: [
      { me: false, sender: 'Rahul', text: 'Build passed on staging.', time: '10:02' },
      { me: true, sender: 'You', text: 'Great, release at 5?', time: '10:04' },
      { me: false, sender: 'Divya', file: { name: 'release-notes.pdf', size: '240 KB' }, time: '10:06' } ] },
    { id: 2, name: 'Priya S', group: false, online: true, last: 'Sent the leave form', unread: 1, color: 'bg-rose', participantNames: ['Vimal Dhanajeyan', 'Priya S'], messages: [
      { me: false, sender: 'Priya', text: 'Sent the leave form for approval.', time: '09:40' } ] },
    { id: 3, name: 'All Company', group: true, last: 'Holiday on 25 Dec', unread: 0, color: 'bg-mint', participantNames: ['Vimal Dhanajeyan', 'Priya Sharma', 'Rahul Menon', 'Sneha Iyer', 'Karthik V', 'Divya R', 'Meera Nair'], messages: [
      { me: false, sender: 'HR', text: 'Reminder: office is closed on 25 Dec.', time: 'Yesterday' } ] },
    { id: 4, name: 'Karthik V', group: false, online: false, last: 'Thanks!', unread: 0, color: 'bg-sun', participantNames: ['Vimal Dhanajeyan', 'Karthik V'], messages: [
      { me: true, sender: 'You', text: 'Payslip is ready.', time: 'Mon' }, { me: false, sender: 'Karthik', text: 'Thanks!', time: 'Mon' } ] }
  ];
  active = this.conversations[0];

  people = [
    { name: 'Priya Sharma', role: 'UI Designer', department: 'Design', online: true, color: 'bg-rose' },
    { name: 'Rahul Menon', role: 'Backend Developer', department: 'Engineering', online: true, color: 'bg-brand' },
    { name: 'Sneha Iyer', role: 'HR Executive', department: 'People', online: false, color: 'bg-mint' },
    { name: 'Karthik V', role: 'Accountant', department: 'Finance', online: false, color: 'bg-sun' },
    { name: 'Divya R', role: 'QA Engineer', department: 'Engineering', online: true, color: 'bg-mint' }
  ];

  constructor(private signalR: SignalRService, private meetingService: MeetingService, private router: Router) {}

  ngOnInit(): void {
    void this.signalR.connect();
    this.subscriptions.add(this.signalR.connected$.subscribe(value => this.connected = value));
    this.subscriptions.add(this.signalR.message$.subscribe(message => {
      const conversation = this.conversations.find(c => c.id === message.conversationId);
      if (!conversation) return;
      conversation.messages.push({ me: false, sender: message.sender, text: message.text, time: this.currentTime() });
      conversation.last = message.text;
      if (conversation !== this.active) conversation.unread++;
      setTimeout(() => this.down());
    }));
  }

  ngOnDestroy(): void { this.subscriptions.unsubscribe(); }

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

  open(c: Conversation) { this.active = c; c.unread = 0; this.showThread = true; setTimeout(() => this.down()); }

  onMessageEnter(event: KeyboardEvent): void {
    if (event.shiftKey) return;
    event.preventDefault();
    this.send();
  }

  send(): void {
    const text = this.draft.trim();
    if (!text) return;
    this.active.messages.push({ me: true, sender: 'You', text, time: this.currentTime() });
    this.active.last = text;
    this.draft = '';
    void this.signalR.sendMessage(this.active.id, text);
    setTimeout(() => this.down());
  }

  attach(e: Event): void {
    this.attachmentError = '';
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      this.attachmentError = 'The file must be smaller than 10 MB.';
      input.value = '';
      return;
    }
    this.active.messages.push({ me: true, sender: 'You', file: { name: file.name, size: Math.ceil(file.size / 1024) + ' KB' }, time: this.currentTime() });
    this.active.last = 'Sent an attachment';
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
  startDirectMessage(personName: string): void {
    let conversation = this.conversations.find(c => !c.group && c.name === personName);
    if (!conversation) {
      const person = this.people.find(p => p.name === personName);
      conversation = { id: Date.now(), name: personName, group: false, online: person?.online, last: 'New conversation', unread: 0, color: person?.color || 'bg-brand', participantNames: ['Vimal Dhanajeyan', personName], messages: [] };
      this.conversations.unshift(conversation);
    }
    this.active = conversation;
    this.newMessageModal = false;
    this.showThread = true;
  }

  openNewGroup(): void { this.openNewMessage(); this.setNewMessageMode('group'); }
  closeNewGroup(): void { this.closeNewMessage(); }

  createGroup(): void {
    const name = this.newGroupName.trim();
    if (!name || this.selectedRecipients.length === 0) return;
    const conversation: Conversation = {
      id: Date.now(), name, group: true,
      last: `${this.selectedRecipients.length} members added`, unread: 0,
      color: 'bg-brand', participantNames: ['Vimal Dhanajeyan', ...this.selectedRecipients], messages: []
    };
    this.conversations.unshift(conversation);
    this.active = conversation;
    this.filter = 'groups';
    this.newMessageModal = false;
    this.groupModal = false;
    this.showThread = true;
  }

  startMeeting(): void {
    const participantNames = ['Vimal Dhanajeyan', ...this.active.participantNames]
      .filter((name, index, all) => all.indexOf(name) === index);

    const meeting = this.meetingService.add({
      title: this.active.group ? `${this.active.name} meeting` : `Meeting with ${this.active.name}`,
      time: new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' }).format(new Date()),
      who: this.active.group ? this.active.name : 'Direct meeting'
    });

    meeting.participantNames = participantNames;
    meeting.attendees = participantNames.length;
    meeting.location = 'Online';
    this.meetingService.setMeetings([meeting, ...this.meetingService.meetings.filter(item => item.id !== meeting.id)]);

    void this.router.navigate(['/meetings'], { queryParams: { join: meeting.id } });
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
