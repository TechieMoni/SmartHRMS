import { Injectable, inject } from '@angular/core';
import { AuthService } from './auth.service';
import { CompanyStore } from './company-store';
import { LeaveService } from './leave.service';
import { NotificationService } from './notification.service';
import { TenantService } from './tenant.service';
import { SettingsService } from './settings.service';

export interface Rec { in?: string; out?: string; }
export interface Reg { id: string; userId: string; date: string; category: string; in: string; out: string; reason: string; status: 'Pending' | 'Approved' | 'Rejected'; decidedBy?: string; }
const GRACE = 15;
const mins = (t: string) => +t.slice(0, 2) * 60 + +t.slice(3, 5);
export const isoDate = (d: Date) => d.toLocaleDateString('en-CA');
export const hm = (d = new Date()) => d.toTimeString().slice(0, 5);
export const dur = (m: number) => `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m`;

/** One record per person per day. Rules live here; the API must repeat them. */
@Injectable({ providedIn: 'root' })
export class AttendanceService {
  private store = inject(CompanyStore); private auth = inject(AuthService); private tenant = inject(TenantService);
  private leave = inject(LeaveService); private settings = inject(SettingsService); private notes = inject(NotificationService);
  private get me() { return this.auth.currentUser!.id; }
  private recs() { return this.store.read<Record<string, Rec>>('att', {}); }
  private regs() { return this.store.read<Reg[]>('regs', []); }
  rec(uid: string, date: string): Rec { return this.recs()[uid + ':' + date] ?? {}; }
  private put(uid: string, date: string, r: Rec) { this.store.write('att', { ...this.recs(), [uid + ':' + date]: r }); }

  /** Days before a person's first visit are not counted as absent. */
  start(uid: string) {
    const s = this.store.read<Record<string, string>>('attStart', {});
    if (!s[uid]) { s[uid] = this.tenant.user(uid)?.joinDate || isoDate(new Date()); this.store.write('attStart', s); }
    return s[uid];
  }
  shiftStart(uid: string, date: string) {
    const id = this.store.read<Record<string, string>>('roster2', {})[uid + ':' + date];
    return this.store.read<{ id: string; start: string }[]>('shifts', []).find(s => s.id === id)?.start ?? this.settings.get().workStart;
  }
  rostered(uid: string, date: string) { return !!this.store.read<Record<string, string>>('roster2', {})[uid + ':' + date]; }
  onLeave(uid: string, date: string) { return this.leave.company().some(l => l.userId === uid && l.status === 'Approved' && l.from <= date && date <= l.to); }
  minutes(r: Rec) { return r.in && r.out ? Math.max(0, mins(r.out) - mins(r.in)) : 0; }

  status(uid: string, date: string): string {
    const today = isoDate(new Date()), r = this.rec(uid, date), dow = new Date(date + 'T00:00').getDay();
    if (date < this.start(uid)) return '';
    if (r.in && (r.out || date === today)) return mins(r.in) > mins(this.shiftStart(uid, date)) + this.settings.get().graceMinutes ? 'Late' : 'Present';
    if (this.onLeave(uid, date)) return 'Leave';
    if (this.settings.get().weeklyOff.includes(dow) && !this.rostered(uid, date)) return 'Weekend';
    return date > today ? 'Scheduled' : date === today ? 'Scheduled' : 'Absent';
  }

  checkIn() {
    const d = isoDate(new Date());
    if (this.auth.isSuper) throw new Error('Super Admin does not clock in.');
    if (this.rec(this.me, d).out) throw new Error('You have already completed today’s attendance.');
    if (this.rec(this.me, d).in) throw new Error('You have already checked in today.');
    if (this.onLeave(this.me, d)) throw new Error('You are on approved leave today.');
    this.start(this.me); this.put(this.me, d, { in: hm() });
  }
  checkOut() {
    const d = isoDate(new Date()), r = this.rec(this.me, d);
    if (!r.in) throw new Error('Check in first.');
    if (r.out) throw new Error('You have already checked out today.');
    this.put(this.me, d, { ...r, out: hm() });
  }

  myRegs() { return this.regs().filter(r => r.userId === this.me); }
  reg(uid: string, date: string) { return this.regs().find(r => r.userId === uid && r.date === date); }
  request(date: string, category: string, tin: string, tout: string, reason: string) {
    if (!category) throw new Error('Select a regularization category.');
    if (!tin || !tout) throw new Error('Enter punch-in and punch-out time.');
    if (mins(tout) <= mins(tin)) throw new Error('Punch-out must be after punch-in.');
    if (!reason.trim()) throw new Error('Please provide a reason for regularization.');
    if (date > isoDate(new Date())) throw new Error('You cannot regularize a future date.');
    if (this.regs().some(r => r.userId === this.me && r.date === date && r.status !== 'Rejected')) throw new Error('A request for this day already exists.');
    this.store.write('regs', [...this.regs(), { id: this.store.id(), userId: this.me, date, category, in: tin, out: tout, reason: reason.trim(), status: 'Pending' }]);
    const boss = this.tenant.user(this.me)?.managerId;
    (boss ? [boss] : this.tenant.users(this.auth.companyId).filter(u => u.active && u.id !== this.me && ['admin', 'hr'].includes(u.roleId)).map(u => u.id))
      .forEach(id => this.notes.push(id, `${this.auth.currentUser?.name} asked to regularize ${date}.`, '/approvals'));
  }
  queue() {
    if (!this.auth.can('leave.approve')) return [];
    const ids = this.tenant.scope().map(u => u.id);
    return this.regs().filter(r => ids.includes(r.userId));
  }
  decide(id: string, status: 'Approved' | 'Rejected') {
    const r = this.queue().find(x => x.id === id && x.status === 'Pending');
    if (!r) return;
    this.store.write('regs', this.regs().map(x => x.id === id ? { ...x, status, decidedBy: this.me } : x));
    if (status === 'Approved') this.put(r.userId, r.date, { in: r.in, out: r.out });
    this.notes.push(r.userId, `Your regularization for ${r.date} was ${status.toLowerCase()}.`, '/attendance');
  }
}
