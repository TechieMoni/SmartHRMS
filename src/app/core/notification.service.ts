import { Injectable, inject } from '@angular/core';
import { Subject } from 'rxjs';
import { AuthService } from './auth.service';
import { CompanyStore } from './company-store';

export interface Note { id: string; userId: string; text: string; link: string; at: number; read: boolean; }

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private store = inject(CompanyStore); private auth = inject(AuthService);
  /** Fires when the signed-in person's notifications change, also from another tab. */
  readonly changed = new Subject<void>();
  constructor() { if (typeof window !== 'undefined') window.addEventListener('storage', e => { if (e.key?.endsWith('_notes')) this.changed.next(); }); }
  private all() { return this.store.read<Note[]>('notes', []); }
  push(userId: string, text: string, link: string) {
    this.store.write('notes', [{ id: this.store.id(), userId, text, link, at: Date.now(), read: false }, ...this.all()].slice(0, 500));
    if (userId === this.auth.currentUser?.id) this.changed.next();
  }
  mine() { return this.all().filter(n => n.userId === this.auth.currentUser?.id); }
  unread() { return this.mine().filter(n => !n.read).length; }
  markRead(id?: string) {
    const me = this.auth.currentUser?.id;
    this.store.write('notes', this.all().map(n => n.userId === me && (!id || n.id === id) ? { ...n, read: true } : n));
    this.changed.next();
  }
  markUnread(id: string) { this.store.write('notes', this.all().map(n => n.id === id && n.userId === this.auth.currentUser?.id ? { ...n, read: false } : n)); this.changed.next(); }
  remove(id: string) { this.store.write('notes', this.all().filter(n => n.id !== id || n.userId !== this.auth.currentUser?.id)); this.changed.next(); }
  /** Puts back a notification that was just deleted, in its old place. */
  restore(note: Note) {
    if (note.userId !== this.auth.currentUser?.id || this.all().some(n => n.id === note.id && n.userId === note.userId)) return;
    this.store.write('notes', [...this.all(), note].sort((a, b) => b.at - a.at)); this.changed.next();
  }
  clear() { this.store.write('notes', this.all().filter(n => n.userId !== this.auth.currentUser?.id)); this.changed.next(); }
}
