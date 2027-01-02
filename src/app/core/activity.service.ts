import { Injectable, inject } from '@angular/core';
import { AuthService } from './auth.service';
import { CompanyStore } from './company-store';

export interface Activity { id: string; uid: string; at: number; kind: string; title: string; detail: string; }

/** What each person did or what happened to them, with the real time it happened. */
@Injectable({ providedIn: 'root' })
export class ActivityService {
  private store = inject(CompanyStore); private auth = inject(AuthService);
  private all() { return this.store.read<Activity[]>('activity', []); }
  log(uid: string, kind: string, title: string, detail = '', at = Date.now()) {
    this.store.write('activity', [{ id: this.store.id(), uid, at, kind, title, detail }, ...this.all()].sort((a, b) => b.at - a.at).slice(0, 600));
  }
  /** My own feed only. */
  mine(limit = 15) { const me = this.auth.currentUser?.id; return this.all().filter(a => a.uid === me).slice(0, limit); }
  count() { return this.mine(1000).length; }
  /** One-time import of history that existed before the feed did. */
  backfill(items: Omit<Activity, 'id' | 'uid'>[]) {
    const me = this.auth.currentUser!.id, flags = this.store.read<Record<string, boolean>>('activityBackfill', {});
    if (flags[me]) return; this.store.write('activityBackfill', { ...flags, [me]: true });
    this.store.write('activity', [...items.map(i => ({ ...i, id: this.store.id(), uid: me })), ...this.all()].sort((a, b) => b.at - a.at).slice(0, 600));
  }
}
