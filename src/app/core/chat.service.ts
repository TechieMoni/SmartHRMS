import { Injectable, NgZone, inject } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';
import { environment } from '../../environments/environment';
import { ApiService } from './api.service';
import { AuthService } from './auth.service';
import { TenantService } from './tenant.service';

export interface ChatMessageView { me: boolean; sender: string; text?: string; file?: { name: string; size: string }; time: string; }
export interface ChatConversationView {
  id: string; name: string; group: boolean; online?: boolean; last: string; unread: number; color: string;
  participantNames: string[]; memberIds: string[]; messages: ChatMessageView[];
}

@Injectable({ providedIn: 'root' })
export class ChatService {
  private api = inject(ApiService);
  private auth = inject(AuthService);
  private tenant = inject(TenantService);
  private zone = inject(NgZone);
  readonly connected$ = new BehaviorSubject<boolean>(false);
  readonly incoming$ = new Subject<{ conversationId: string; sender: string; text: string }>();
  private socket?: WebSocket;
  private colors = ['bg-rose', 'bg-brand', 'bg-mint', 'bg-sun'];

  async conversations(): Promise<ChatConversationView[]> {
    const rows = await this.api.get<any[]>('/chat/conversations').catch(() => []);
    const list: ChatConversationView[] = [];
    for (const [i, row] of (rows ?? []).entries()) list.push(await this.toView(row, i));
    return list;
  }

  async openDirect(userId: string) {
    const row = await this.api.post<any>('/chat/conversations/direct', { userId });
    return this.toView(row, 0);
  }

  async openGroup(name: string, memberIds: string[]) {
    const row = await this.api.post<any>('/chat/conversations/group', { name, memberIds });
    return this.toView(row, 0);
  }

  async send(id: string, text: string) {
    await this.api.post(`/chat/conversations/${id}/messages`, { text });
  }

  async attach(id: string, file: File) {
    await this.api.upload(`/chat/conversations/${id}/attachments`, file);
  }

  async markRead(id: string) { await this.api.post(`/chat/conversations/${id}/read`).catch(() => undefined); }

  connect() {
    if (environment.useMockData) { this.connected$.next(true); return; }
    if (this.socket && (this.socket.readyState === WebSocket.OPEN || this.socket.readyState === WebSocket.CONNECTING)) return;
    const url = environment.hubUrl.replace(/^http/, 'ws');
    try {
      this.socket = new WebSocket(url);
      this.socket.onopen = () => {
        this.socket?.send('CONNECT\naccept-version:1.1,1.2\nheart-beat:0,0\n\n\0');
      };
      this.socket.onmessage = (ev) => this.zone.run(() => this.onFrame(String(ev.data)));
      this.socket.onclose = () => this.zone.run(() => this.connected$.next(false));
      this.socket.onerror = () => this.zone.run(() => this.connected$.next(false));
    } catch {
      this.connected$.next(false);
    }
  }

  subscribe(conversationId: string) {
    if (this.socket?.readyState !== WebSocket.OPEN) return;
    this.socket.send(`SUBSCRIBE\nid:chat-${conversationId}\ndestination:/topic/chat/${conversationId}\n\n\0`);
  }

  disconnect() { this.socket?.close(); this.socket = undefined; this.connected$.next(false); }

  private onFrame(raw: string) {
    if (raw.startsWith('CONNECTED')) { this.connected$.next(true); return; }
    if (!raw.startsWith('MESSAGE')) return;
    const body = raw.split('\n\n')[1]?.replace(/\0$/, '') ?? '';
    try {
      const msg = JSON.parse(body);
      const sender = this.tenant.user(msg.senderId)?.name ?? 'Someone';
      this.incoming$.next({ conversationId: msg.conversationId, sender, text: msg.text });
    } catch { /* ignore malformed frames */ }
  }

  private async toView(row: any, i: number): Promise<ChatConversationView> {
    const me = this.auth.currentUser?.id ?? '';
    const memberIds: string[] = row.memberIds ?? [];
    const names = memberIds.map(id => this.tenant.user(id)?.name).filter(Boolean) as string[];
    const other = memberIds.find(id => id !== me);
    const group = row.kind === 'group';
    const messages = await this.api.get<any[]>(`/chat/conversations/${row.id}/messages`).catch(() => []);
    const mapped = (messages ?? []).map(m => this.mapMsg(m, me));
    const last = mapped.at(-1);
    return {
      id: row.id,
      name: group ? (row.name || 'Group') : (this.tenant.user(other ?? '')?.name ?? 'Chat'),
      group,
      last: last?.text || last?.file?.name || 'No messages yet',
      unread: 0,
      color: this.colors[i % 4],
      participantNames: names,
      memberIds,
      messages: mapped
    };
  }

  private mapMsg(m: any, me: string): ChatMessageView {
    const mine = m.senderId === me;
    return {
      me: mine,
      sender: mine ? 'You' : (this.tenant.user(m.senderId)?.name ?? 'Someone'),
      text: m.attachmentId ? undefined : m.text,
      file: m.attachmentId ? { name: m.text, size: '' } : undefined,
      time: m.at ? new Date(m.at).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }) : ''
    };
  }
}
