import { Injectable, inject } from '@angular/core';
import { AuthService } from './auth.service';
import { CompanyStore } from './company-store';

export interface Note { id: string; userId: string; text: string; link: string; at: number; read: boolean; }

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private store = inject(CompanyStore); private auth = inject(AuthService);
  private all() { return this.store.read<Note[]>('notes', []); }
  push(userId: string, text: string, link: string) {
    this.store.write('notes', [{ id: this.store.id(), userId, text, link, at: Date.now(), read: false }, ...this.all()].slice(0, 500));
  }
  mine() { return this.all().filter(n => n.userId === this.auth.currentUser?.id); }
  unread() { return this.mine().filter(n => !n.read).length; }
  markRead(id?: string) {
    const me = this.auth.currentUser?.id;
    this.store.write('notes', this.all().map(n => n.userId === me && (!id || n.id === id) ? { ...n, read: true } : n));
  }
  clear() { this.store.write('notes', this.all().filter(n => n.userId !== this.auth.currentUser?.id)); }
}
