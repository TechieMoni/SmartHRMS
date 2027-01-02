import { Injectable, inject } from '@angular/core';
import { AuthService } from './auth.service';
import { CompanyStore } from './company-store';
import { tx } from './files-db';
import { mentionedIds } from './mention.component';
import { NotificationService } from './notification.service';
import { TenantService } from './tenant.service';

export interface ChatFile { id: string; name: string; size: string; type?: string; /** Length of a voice message in seconds. */ secs?: number; }
export interface ChatPoll { q: string; options: string[]; multi: boolean; /** Chosen option numbers of each person. */ votes: Record<string, number[]>; }
export interface ChatQuote { id: string; from: string; text: string; }
export interface ChatMessage {
  id: string; from: string; text?: string; file?: ChatFile; poll?: ChatPoll; at: number;
  /** "Someone left" and similar. People are written as {user id}. */ sys?: boolean;
  reply?: ChatQuote; fwd?: boolean; edited?: boolean; /** Who deleted it for everyone. */ gone?: string;
  /** People who deleted it only for themselves. */ hide?: string[]; star?: string[]; react?: Record<string, string>;
}
export type ChatFlag = 'pinned' | 'muted' | 'archived' | 'marked';
/** `read` holds, for each person, the time of the last message they have seen. */
export interface Chat {
  id: string; name: string; group: boolean; members: string[]; createdAt: number; messages: ChatMessage[]; read: Record<string, number>;
  admins?: string[]; about?: string; photo?: string; adminsSend?: boolean; adminsEdit?: boolean;
  /** Per person: when they joined, left, or last cleared the chat. They only see messages inside those times. */
  joined?: Record<string, number>; left?: Record<string, number>; cleared?: Record<string, number>;
  /** People who set each option, and people who deleted the chat from their list. */
  pinned?: string[]; muted?: string[]; archived?: string[]; marked?: string[]; removed?: string[];
}
export interface ChatBody { text?: string; file?: ChatFile; poll?: { q: string; options: string[]; multi: boolean }; reply?: ChatQuote; fwd?: boolean; }
const KEEP = 500, EDIT_MS = 15 * 60000;
const toggle = (l: string[] | undefined, id: string) => l?.includes(id) ? l.filter(x => x !== id) : [...(l ?? []), id];
export const fileSize = (b: number) => b >= 1073741824 ? `${(b / 1073741824).toFixed(1)} GB` : b >= 1048576 ? `${(b / 1048576).toFixed(1)} MB` : `${Math.ceil(b / 1024)} KB`;

/** Chat saved in this browser, separately for each company. A server must apply the same membership rules. */
@Injectable({ providedIn: 'root' })
export class ChatService {
  private store = inject(CompanyStore); private auth = inject(AuthService); private tenant = inject(TenantService); private notes = inject(NotificationService);
  private get me() { return this.auth.currentUser?.id ?? ''; }
  private staff() { return this.tenant.users(this.auth.companyId).filter(u => u.active); }
  private colleague(id: string) { return this.staff().some(u => u.id === id); }

  /** Read fresh every time, so another tab's messages are never overwritten. */
  private all(): Chat[] {
    const list = this.store.read<Chat[]>('chat', []);
    return list.some(c => c.id === 'all') ? list : [...list, { id: 'all', name: 'All Company', group: true, members: [], createdAt: 0, messages: [], read: {} }];
  }
  private save(list: Chat[]) {
    try { this.store.write('chat', list); } catch { throw new Error('This browser has no space left, so the change was not saved.'); }
  }
  /** Changes one chat on the latest saved copy. `fn` returns ids of files that may no longer be needed. */
  private change(id: string, fn: (c: Chat) => string[] | void) {
    if (!this.auth.can('chat')) throw new Error('Your role does not allow this.');
    const list = this.all(), c = list.find(x => x.id === id);
    if (!c || !this.knows(c)) throw new Error('You are not in this conversation.');
    const drop = fn(c) ?? []; this.save(list); this.dropFiles(drop, list);
  }
  private message(c: Chat, mid: string) {
    const m = this.visible(c).find(x => x.id === mid && !x.sys && !x.gone); if (!m) throw new Error('This message is no longer there.'); return m;
  }
  /** Forwarded messages share one file, so it is deleted only when no message uses it. */
  private dropFiles(ids: string[], list = this.all()) {
    const used = ids.length ? new Set(list.flatMap(c => c.messages.map(m => m.file?.id))) : new Set<string | undefined>();
    ids.filter(id => !used.has(id)).forEach(id => tx('readwrite', s => s.delete(this.fileKey(id))).catch(() => {}));
  }

  // ---- Who may see and do what
  inside(c: Chat) { return c.id === 'all' || c.members.includes(this.me); }
  private knows(c: Chat) { return this.inside(c) || !!c.left?.[this.me]; }
  isAdmin(c: Chat, id = this.me): boolean { return c.id === 'all' ? id === this.me && this.auth.can('employees.manage') : c.group && (c.admins ?? c.members.slice(0, 1)).includes(id); }
  canSend(c: Chat) { return this.inside(c) && (c.group ? !c.adminsSend || this.isAdmin(c) : c.members.every(m => m === this.me || this.colleague(m))); }
  canEditInfo(c: Chat) { return c.group && this.inside(c) && (this.isAdmin(c) || c.id !== 'all' && !c.adminsEdit); }
  canEdit(m: ChatMessage) { return m.from === this.me && !!m.text && !m.gone && !m.sys && Date.now() - m.at < EDIT_MS; }
  memberIds(c: Chat) { return c.id === 'all' ? this.staff().map(u => u.id) : c.members; }
  has(c: Chat, f: ChatFlag) { return !!c[f]?.includes(this.me); }
  private visible(c: Chat) {
    const me = this.me, from = Math.max(c.joined?.[me] ?? 0, (c.cleared?.[me] ?? -1) + 1), to = c.left?.[me] ?? Infinity;
    return c.messages.filter(m => m.at >= from && m.at <= to && !m.hide?.includes(me));
  }

  /** Only the conversations the signed-in person belongs to or has left, with the messages they may see. */
  mine(): Chat[] { return this.auth.can('chat') ? this.all().filter(c => this.knows(c) && !c.removed?.includes(this.me)).map(c => ({ ...c, messages: this.visible(c) })) : []; }
  unreadIn(c: Chat) { return this.visible(c).filter(m => m.from !== this.me && !m.sys && !m.gone && m.at > (c.read[this.me] ?? 0)).length; }
  /** For the menu badge. Muted and archived chats are left out. */
  unread() { return this.mine().filter(c => !this.has(c, 'muted') && !this.has(c, 'archived')).reduce((n, c) => n + (this.unreadIn(c) || +this.has(c, 'marked')), 0); }
  /** People, other than the sender, who have and have not opened this message. */
  seenBy(c: Chat, m: ChatMessage) {
    const who = this.memberIds(c).filter(id => id !== m.from && (c.joined?.[id] ?? 0) <= m.at);
    return { yes: who.filter(id => (c.read[id] ?? 0) >= m.at), no: who.filter(id => (c.read[id] ?? 0) < m.at) };
  }
  directId(other: string) { return 'd:' + [this.me, other].sort().join(':'); }

  // ---- Sending
  /** `to` is the other person; a direct chat is only created by its first message. */
  send(id: string, body: ChatBody, to?: string) {
    const text = body.text?.trim() || undefined, p = body.poll;
    if (!text && !body.file && !p) return;
    this.add(id, { from: this.me, text, file: body.file, poll: p && { ...p, votes: {} }, reply: body.reply, fwd: body.fwd || undefined }, to);
    const c = text?.includes('@') ? this.all().find(x => x.id === id) : undefined; if (!c?.group) return;
    const people = this.memberIds(c).map(i => ({ id: i, name: this.tenant.user(i)?.name ?? '', info: '' }));
    mentionedIds(text!, people).filter(i => i !== this.me).forEach(i => this.notes.push(i, `${this.auth.currentUser?.name} mentioned you in ${c.name}.`, '/chat'));
  }
  /** A message delivered by the live server. */
  receive(id: string, sender: string, text: string) {
    const from = this.staff().find(u => u.name === sender)?.id;
    const chat = this.mine().find(c => c.id === id);
    if (!from || from === this.me || !chat || chat.messages.some(m => m.from === from && m.text === text && Date.now() - m.at < 5000)) return;
    this.add(id, { from, text });
  }
  private add(id: string, m: Omit<ChatMessage, 'id' | 'at'>, to?: string) {
    const list = this.all(); let c = list.find(x => x.id === id);
    if (!this.auth.can('chat')) throw new Error('Your role does not allow this.');
    if (!c && to && id === this.directId(to) && this.colleague(to)) list.push(c = { id, name: '', group: false, members: [this.me, to], createdAt: Date.now(), messages: [], read: {} });
    if (!c || !this.inside(c)) throw new Error('You are not in this conversation.');
    if (m.from === this.me && !this.canSend(c)) throw new Error(c.group ? 'Only group admins can send messages here.' : 'This person is no longer active.');
    const drop = this.append(c, m); this.save(list); this.dropFiles(drop, list);
  }
  /** Adds a message and returns the files of old messages that made room for it. */
  private append(c: Chat, m: Omit<ChatMessage, 'id' | 'at'>): string[] {
    // Always later than the previous message, so "read up to" is exact
    c.messages.push({ ...m, id: this.store.id(), at: Math.max(Date.now(), (c.messages[c.messages.length - 1]?.at ?? 0) + 1) });
    c.removed = []; // a chat someone deleted comes back with a new message
    return c.messages.splice(0, Math.max(0, c.messages.length - KEEP)).flatMap(x => x.file?.id ?? []);
  }
  private log(c: Chat, text: string, from = this.me) { const drop = this.append(c, { from, text, sys: true }); return { drop, at: c.messages[c.messages.length - 1].at }; }

  // ---- One message
  edit(id: string, mid: string, text: string) {
    text = text.trim(); if (!text) throw new Error('Write a message first.');
    this.change(id, c => {
      const m = this.message(c, mid); if (!this.canEdit(m) || !this.canSend(c)) throw new Error('A message can be edited only by its sender, within 15 minutes.');
      if (m.text !== text) { m.text = text; m.edited = true; this.quotes(c, mid, text); }
    });
  }
  private quotes(c: Chat, mid: string, text: string) { c.messages.forEach(x => { if (x.reply?.id === mid) x.reply = { ...x.reply, text: text.slice(0, 200) }; }); }
  deleteForMe(id: string, mid: string) { this.change(id, c => { const m = this.visible(c).find(x => x.id === mid); if (m) m.hide = [...(m.hide ?? []), this.me]; }); }
  canDeleteForAll(c: Chat, m: ChatMessage) { return !m.sys && !m.gone && this.inside(c) && (m.from === this.me || this.isAdmin(c)); }
  deleteForAll(id: string, mid: string) {
    this.change(id, c => {
      const m = this.message(c, mid); if (!this.canDeleteForAll(c, m)) throw new Error('Only the sender or a group admin can delete this for everyone.');
      const file = m.file?.id; m.gone = this.me; delete m.text; delete m.file; delete m.poll; delete m.react; delete m.reply; delete m.star;
      this.quotes(c, mid, 'This message was deleted'); return file ? [file] : [];
    });
  }
  react(id: string, mid: string, emoji: string) {
    this.change(id, c => { const m = this.message(c, mid); if (!this.inside(c)) throw new Error('You are no longer in this group.'); const r = { ...(m.react ?? {}) }; if (r[this.me] === emoji) delete r[this.me]; else r[this.me] = emoji; m.react = r; });
  }
  star(id: string, mid: string) { this.change(id, c => { const m = this.message(c, mid); m.star = toggle(m.star, this.me); }); }
  vote(id: string, mid: string, option: number) {
    this.change(id, c => {
      const p = this.message(c, mid).poll; if (!p?.options[option] || !this.inside(c)) throw new Error('You cannot vote here.');
      const had = p.votes[this.me] ?? []; p.votes[this.me] = had.includes(option) ? had.filter(x => x !== option) : p.multi ? [...had, option] : [option];
    });
  }

  // ---- One chat, only for the signed-in person
  flag(id: string, f: ChatFlag) { this.change(id, c => { c[f] = toggle(c[f], this.me); }); }
  markRead(id: string) {
    const c = this.mine().find(x => x.id === id);
    if (!c || !this.unreadIn(c) && !this.has(c, 'marked')) return;
    try { this.change(id, x => { x.read[this.me] = Math.max(x.read[this.me] ?? 0, c.messages[c.messages.length - 1]?.at ?? 0); x.marked = x.marked?.filter(i => i !== this.me); }); } catch { /* stays unread */ }
  }
  clear(id: string) { this.change(id, c => { c.cleared = { ...c.cleared, [this.me]: c.messages[c.messages.length - 1]?.at ?? 0 }; }); }
  /** Takes a direct chat, or a group already left, out of this person's list. */
  remove(id: string) {
    this.change(id, c => {
      if (c.group && this.inside(c)) throw new Error('Leave the group first.');
      c.cleared = { ...c.cleared, [this.me]: c.messages[c.messages.length - 1]?.at ?? 0 };
      if (c.group) delete c.left![this.me]; else c.removed = [...(c.removed ?? []), this.me];
    });
  }

  // ---- Groups
  createGroup(name: string, members: string[], about = '', photo = ''): string {
    if (!this.auth.can('chat')) throw new Error('Your role does not allow this.');
    name = name.trim(); members = [...new Set(members)].filter(m => m !== this.me && this.colleague(m));
    if (!name || !members.length) throw new Error('Enter a group name and choose at least one person.');
    const c: Chat = { id: this.store.id(), name, group: true, members: [this.me, ...members], admins: [this.me], about: about.trim(), photo, createdAt: Date.now(), messages: [], read: {} };
    this.log(c, 'created this group'); this.save([...this.all(), c]);
    return c.id;
  }
  private groupChange(id: string, fn: (c: Chat) => string[] | void, admin = true) {
    this.change(id, c => {
      if (!c.group || !this.inside(c) || admin && !this.isAdmin(c)) throw new Error('Only group admins can do this.');
      return fn(c);
    });
  }
  private notAll(c: Chat) { if (c.id === 'all') throw new Error('Everyone in the company is always in this group.'); }
  addMembers(id: string, ids: string[]) {
    this.groupChange(id, c => {
      this.notAll(c); const add = [...new Set(ids)].filter(i => this.colleague(i) && !c.members.includes(i)); if (!add.length) return;
      c.admins ??= c.members.slice(0, 1); c.members = [...c.members, ...add];
      const l = this.log(c, `added ${add.map(i => `{${i}}`).join(', ')}`);
      add.forEach(i => { c.joined = { ...c.joined, [i]: l.at }; if (c.left) delete c.left[i]; });
      return l.drop;
    });
  }
  removeMember(id: string, who: string) {
    this.groupChange(id, c => { this.notAll(c); if (who === this.me || !c.members.includes(who)) return; return this.takeOut(c, who, `removed {${who}}`); });
  }
  leave(id: string) { this.groupChange(id, c => { this.notAll(c); return this.takeOut(c, this.me, 'left'); }, false); }
  private takeOut(c: Chat, who: string, text: string) {
    const admins = (c.admins ?? c.members.slice(0, 1)).filter(a => a !== who), l = this.log(c, text);
    c.members = c.members.filter(m => m !== who); c.left = { ...c.left, [who]: l.at }; c.admins = admins;
    if (admins.length || !c.members.length) return l.drop;
    c.admins = [c.members[0]]; return [...l.drop, ...this.log(c, 'is now a group admin', c.members[0]).drop]; // a group always has an admin
  }
  setAdmin(id: string, who: string, on: boolean) {
    this.groupChange(id, c => {
      this.notAll(c); const now = c.admins ?? c.members.slice(0, 1); if (!c.members.includes(who) || now.includes(who) === on) return;
      if (!on && now.length === 1) throw new Error('A group needs at least one admin. Make someone else an admin first.');
      c.admins = on ? [...now, who] : now.filter(a => a !== who); return this.log(c, on ? `made {${who}} a group admin` : `removed {${who}} as group admin`).drop;
    });
  }
  setInfo(id: string, v: { name?: string; about?: string; photo?: string }) {
    this.groupChange(id, c => {
      if (!this.canEditInfo(c)) throw new Error('Only group admins can change this.');
      const drop: string[] = [], name = v.name?.trim();
      if (v.name !== undefined && !name) throw new Error('Enter a group name.');
      if (name && name !== c.name) { this.notAll(c); c.name = name; drop.push(...this.log(c, `changed the group name to "${name}"`).drop); }
      if (v.about !== undefined && v.about.trim() !== (c.about ?? '')) { c.about = v.about.trim(); drop.push(...this.log(c, 'changed the group description').drop); }
      if (v.photo !== undefined && v.photo !== (c.photo ?? '')) { c.photo = v.photo; drop.push(...this.log(c, v.photo ? 'changed the group photo' : 'removed the group photo').drop); }
      return drop;
    }, false);
  }
  setRule(id: string, rule: 'adminsSend' | 'adminsEdit', on: boolean) {
    this.groupChange(id, c => { if (!!c[rule] === on) return; c[rule] = on; return this.log(c, `now lets ${on ? 'only admins' : 'everyone'} ${rule === 'adminsSend' ? 'send messages' : 'change the group info'}`).drop; });
  }

  // ---- Files
  private fileKey(id: string) { return `${this.auth.companyId}:chat-${id}`; }
  /** No size limit of our own. The browser decides how much disk space this site may use. */
  async saveFile(file: File, secs?: number): Promise<ChatFile> {
    const id = this.store.id(), key = this.fileKey(id);
    const e = typeof navigator === 'undefined' ? undefined : await navigator.storage?.estimate?.().catch(() => undefined), free = e?.quota ? e.quota - (e.usage ?? 0) : Infinity;
    if (file.size > free) throw new Error(`${file.name} is ${fileSize(file.size)}, but this browser has only ${fileSize(Math.max(0, free))} free.`);
    try { await tx('readwrite', s => s.put(file, key)); } catch { throw new Error(`${file.name} could not be saved. This browser may have no space left.`); }
    return { id, name: file.name, size: fileSize(file.size), type: file.type, secs };
  }
  dropFile(id: string) { this.dropFiles([id]); }
  loadFile(id: string): Promise<Blob | undefined> { return tx<Blob | undefined>('readonly', s => s.get(this.fileKey(id))); }
}
