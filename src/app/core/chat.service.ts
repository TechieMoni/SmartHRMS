import { Injectable, inject } from '@angular/core';
import { AuthService } from './auth.service';
import { CompanyStore } from './company-store';
import { tx } from './files-db';
import { TenantService } from './tenant.service';

export interface ChatFile { id: string; name: string; size: string; }
export interface ChatMessage { id: string; from: string; text?: string; file?: ChatFile; at: number; }
/** `read` holds, for each person, the time of the last message they have seen. */
export interface Chat { id: string; name: string; group: boolean; members: string[]; createdAt: number; messages: ChatMessage[]; read: Record<string, number>; }
const KEEP = 500;

/** Chat saved in this browser, separately for each company. A server must apply the same membership rules. */
@Injectable({ providedIn: 'root' })
export class ChatService {
  private store = inject(CompanyStore); private auth = inject(AuthService); private tenant = inject(TenantService);
  private get me() { return this.auth.currentUser?.id ?? ''; }
  private colleague(id: string) { return this.tenant.users(this.auth.companyId).some(u => u.id === id && u.active); }

  /** Read fresh every time, so another tab's messages are never overwritten. */
  private all(): Chat[] {
    const list = this.store.read<Chat[]>('chat', []);
    return list.some(c => c.id === 'all') ? list : [...list, { id: 'all', name: 'All Company', group: true, members: [], createdAt: 0, messages: [], read: {} }];
  }
  private belongs(c: Chat) { return c.id === 'all' || c.members.includes(this.me); }
  private save(list: Chat[]) {
    try { this.store.write('chat', list); } catch { throw new Error('This browser has no space left, so the message was not saved.'); }
  }

  /** Only the conversations the signed-in person belongs to. */
  mine(): Chat[] { return this.auth.can('chat') ? this.all().filter(c => this.belongs(c)) : []; }
  unreadIn(c: Chat) { return c.messages.filter(m => m.from !== this.me && m.at > (c.read[this.me] ?? 0)).length; }
  unread() { return this.mine().reduce((n, c) => n + this.unreadIn(c), 0); }
  directId(other: string) { return 'd:' + [this.me, other].sort().join(':'); }

  /** `to` is the other person; a direct chat is only created by its first message. */
  send(id: string, body: { text?: string; file?: ChatFile }, to?: string) {
    const text = body.text?.trim(); if (!text && !body.file) return;
    this.add(id, { from: this.me, text, file: body.file }, to);
  }
  /** A message delivered by the live server. */
  receive(id: string, sender: string, text: string) {
    const from = this.tenant.users(this.auth.companyId).find(u => u.name === sender)?.id;
    const chat = this.mine().find(c => c.id === id);
    if (!from || from === this.me || !chat || chat.messages.some(m => m.from === from && m.text === text && Date.now() - m.at < 5000)) return;
    this.add(id, { from, text });
  }
  private add(id: string, m: Omit<ChatMessage, 'id' | 'at'>, to?: string) {
    const list = this.all(); let c = list.find(x => x.id === id);
    if (!this.auth.can('chat')) throw new Error('Your role does not allow this.');
    if (!c && to && id === this.directId(to) && this.colleague(to)) list.push(c = { id, name: '', group: false, members: [this.me, to], createdAt: Date.now(), messages: [], read: {} });
    if (!c || !this.belongs(c)) throw new Error('You are not in this conversation.');
    // Always later than the previous message, so "read up to" is exact
    c.messages.push({ ...m, id: this.store.id(), at: Math.max(Date.now(), (c.messages[c.messages.length - 1]?.at ?? 0) + 1) });
    const old = c.messages.splice(0, Math.max(0, c.messages.length - KEEP));
    this.save(list);
    old.forEach(x => x.file && tx('readwrite', s => s.delete(this.fileKey(x.file!.id))).catch(() => {}));
  }

  createGroup(name: string, members: string[]): string {
    if (!this.auth.can('chat')) throw new Error('Your role does not allow this.');
    name = name.trim(); members = [...new Set(members)].filter(m => m !== this.me && this.colleague(m));
    if (!name || !members.length) throw new Error('Enter a group name and choose at least one person.');
    const id = this.store.id(); this.save([...this.all(), { id, name, group: true, members: [this.me, ...members], createdAt: Date.now(), messages: [], read: {} }]);
    return id;
  }
  markRead(id: string) {
    const list = this.all(), c = list.find(x => x.id === id);
    if (!c || !this.belongs(c) || !this.unreadIn(c)) return;
    c.read[this.me] = c.messages[c.messages.length - 1].at;
    try { this.save(list); } catch { /* stays unread */ }
  }

  private fileKey(id: string) { return `${this.auth.companyId}:chat-${id}`; }
  async saveFile(file: File): Promise<ChatFile> {
    const id = this.store.id(); await tx('readwrite', s => s.put(file, this.fileKey(id)));
    return { id, name: file.name, size: Math.ceil(file.size / 1024) + ' KB' };
  }
  loadFile(id: string): Promise<Blob | undefined> { return tx<Blob | undefined>('readonly', s => s.get(this.fileKey(id))); }
}
