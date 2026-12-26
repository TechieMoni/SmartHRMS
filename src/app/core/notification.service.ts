import { Injectable, inject } from '@angular/core';
import { AuthService } from './auth.service';
import { ApiService } from './api.service';

export interface Note { id: string; userId: string; text: string; link: string; at: number; read: boolean; }

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private auth = inject(AuthService); private api = inject(ApiService);
  private cache: Note[] = [];
  async hydrate() {
    const rows = await this.api.get<any[]>('/notifications').catch(() => []);
    this.cache = (rows ?? []).map(n => ({ id: n.id, userId: n.userId, text: n.title || n.body, link: n.body || '/notifications', at: Date.parse(n.at), read: n.readFlag }));
  }
  push(_userId: string, _text: string, _link: string) { /* server creates notifications */ }
  mine() { return this.cache.filter(n => n.userId === this.auth.currentUser?.id); }
  unread() { return this.mine().filter(n => !n.read).length; }
  async markRead(id?: string) {
    if (id) await this.api.post(`/notifications/${id}/read`);
    else await this.api.post('/notifications/read-all');
    await this.hydrate();
  }
  async clear() { await this.api.delete('/notifications'); await this.hydrate(); }
}
