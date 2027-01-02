import { Injectable, inject } from '@angular/core';
import { ActivityService } from './activity.service';
import { AuthService } from './auth.service';
import { CompanyStore } from './company-store';
import { LeaveService } from './leave.service';
import { NotificationService } from './notification.service';
import { TenantService } from './tenant.service';
import { SettingsService } from './settings.service';

export interface Rec { in?: string; out?: string; }
export interface Reg { id: string; userId: string; date: string; category: string; in: string; out: string; reason: string; status: 'Pending' | 'Approved' | 'Rejected'; decidedBy?: string; note?: string; }
const GRACE = 15;
const mins = (t: string) => +t.slice(0, 2) * 60 + +t.slice(3, 5);
export const isoDate = (d: Date) => d.toLocaleDateString('en-CA');
export const hm = (d = new Date()) => d.toTimeString().slice(0, 5);
export const dur = (m: number) => `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m`;

/** 529 -> "08:49". Nothing to show is "-". */
export const clock = (m: number) => { const v = Math.round(m); return v > 0 ? `${String(Math.floor(v / 60)).padStart(2, '0')}:${String(v % 60).padStart(2, '0')}` : '-'; };

/** One record per person per day. Rules live here; the API must repeat them. */
@Injectable({ providedIn: 'root' })
export class AttendanceService {
  private store = inject(CompanyStore); private activity = inject(ActivityService); private auth = inject(AuthService); private tenant = inject(TenantService);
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
  /** The rostered shift for that day, or the company hours from Settings. */
  shift(uid: string, date: string) {
    const id = this.store.read<Record<string, string>>('roster2', {})[uid + ':' + date];
    const s = this.store.read<{ id: string; name: string; start: string; end: string }[]>('shifts', []).find(s => s.id === id), c = this.settings.get();
    return { name: s?.name ?? 'General', start: s?.start ?? c.workStart, end: s?.end ?? c.workEnd };
  }
  shiftStart(uid: string, date: string) { return this.shift(uid, date).start; }
  /** Length of that day's shift in minutes, including shifts that end after midnight. */
  shiftMinutes(uid: string, date: string) { const s = this.shift(uid, date); return (mins(s.end) - mins(s.start) + 1440) % 1440 || 540; }
  rostered(uid: string, date: string) { return !!this.store.read<Record<string, string>>('roster2', {})[uid + ':' + date]; }
  onLeave(uid: string, date: string) { return this.leave.company().some(l => l.userId === uid && l.status === 'Approved' && l.from <= date && date <= l.to); }
  minutes(r: Rec) { return r.in && r.out ? Math.max(0, mins(r.out) - mins(r.in)) : 0; }

  /** A past day with a punch-in but no punch-out: the hours are unknown. */
  missingOut(uid: string, date: string) { const r = this.rec(uid, date); return !!r.in && !r.out && date < isoDate(new Date()); }
  /** A weekly off or holiday with no shift rostered. */
  private rest(uid: string, date: string) { return !this.rostered(uid, date) && (this.settings.isHoliday(date) || this.settings.get().weeklyOff.includes(new Date(date + 'T00:00').getDay())); }
  private leaveOn(uid: string, date: string) { return this.leave.company().find(l => l.userId === uid && l.status === 'Approved' && l.from <= date && date <= l.to); }
  /** Worked minutes against that day's shift. Null when the day does not count: still to come, still running, off, on leave or no punch-out. */
  balance(uid: string, date: string) {
    const today = isoDate(new Date()), r = this.rec(uid, date), s = this.status(uid, date);
    if (date > today || !s || (r.in && !r.out) || (!r.in && s !== 'Absent')) return null;
    const off = this.leaveOn(uid, date), rest = this.rest(uid, date);
    const sh = this.shift(uid, date), target = rest ? 0 : Math.round(this.shiftMinutes(uid, date) * (off ? (off.halfDay ? 0.5 : 0) : 1)), worked = this.minutes(r);
    return { shift: rest ? 'Day off' : `${sh.name}, ${sh.start}–${sh.end}`, target, worked, diff: worked - target };
  }

  /** One day in full, in minutes. Today runs until check-out. Shortfall and excess wait for the final figure. */
  day(uid: string, date: string) {
    const r = this.rec(uid, date), s = this.status(uid, date), sh = this.shift(uid, date), b = this.balance(uid, date), live = !!r.in && !r.out && date === isoDate(new Date());
    const out = r.out ?? (live ? hm() : undefined), start = mins(sh.start), end = start + this.shiftMinutes(uid, date), works = !this.rest(uid, date);
    // Breaks are not recorded yet: there is one punch-in and one punch-out a day
    const total = this.minutes({ in: r.in, out }), breaks = 0;
    return { in: r.in, out: r.out, live, status: s, late: r.in && s === 'Late' ? mins(r.in) - start : 0, early: r.in && r.out && works && !this.leaveOn(uid, date) ? Math.max(0, end - mins(r.out)) : 0,
      total, breaks, actual: total - breaks, inShift: r.in && out && works ? Math.max(0, Math.min(mins(out), end) - Math.max(mins(r.in), start)) : 0, short: Math.max(0, -(b?.diff ?? 0)), excess: Math.max(0, b?.diff ?? 0) };
  }
  /** Totals from one date to another. Days to come and an unfinished today are left out. */
  period(uid: string, from: string, to: string) {
    const today = isoDate(new Date()), first = this.start(uid), p = { working: 0, present: 0, leave: 0, holidays: 0, absent: 0, exceptions: 0, late: 0, early: 0 }, done: { in: number; out: number; total: number; actual: number }[] = [];
    for (const d = new Date((from > first ? from : first) + 'T00:00'); isoDate(d) <= to && isoDate(d) <= today; d.setDate(d.getDate() + 1)) {
      const date = isoDate(d), x = this.day(uid, date), both = !!x.in && !!x.out; if (date === today && !x.out && x.status !== 'Leave' && x.status !== 'Holiday') continue;
      if (both) done.push({ in: mins(x.in!), out: mins(x.out!), total: x.total, actual: x.actual });
      if (x.late) p.late++; if (x.early) p.early++; if (this.missingOut(uid, date)) p.exceptions++;
      if (this.rest(uid, date)) { if (this.settings.isHoliday(date)) p.holidays++; continue; }
      const off = this.leaveOn(uid, date), away = off ? (off.halfDay ? 0.5 : 1) : 0; p.working++; p.leave += away;
      if (both) p.present += 1 - away; else if (!x.in && x.status === 'Absent') p.absent++;
    }
    const avg = (f: (x: typeof done[0]) => number) => done.length ? done.reduce((n, x) => n + f(x), 0) / done.length : 0;
    return { ...p, avgWork: avg(x => x.total), avgActual: avg(x => x.actual), avgIn: avg(x => x.in), avgOut: avg(x => x.out) };
  }

  status(uid: string, date: string): string {
    const today = isoDate(new Date()), r = this.rec(uid, date), dow = new Date(date + 'T00:00').getDay();
    if (date < this.start(uid)) return '';
    if (r.in && (r.out || date === today)) return mins(r.in) > mins(this.shiftStart(uid, date)) + this.settings.get().graceMinutes ? 'Late' : 'Present';
    if (this.onLeave(uid, date)) return 'Leave';
    if (this.settings.isHoliday(date) && !this.rostered(uid, date)) return 'Holiday';
    if (this.settings.get().weeklyOff.includes(dow) && !this.rostered(uid, date)) return 'Weekend';
    return date > today ? 'Scheduled' : date === today ? 'Scheduled' : 'Absent';
  }

  checkIn() {
    const d = isoDate(new Date());
    if (this.auth.isSuper) throw new Error('Super Admin does not clock in.');
    if (this.rec(this.me, d).out) throw new Error('You have already completed today’s attendance.');
    if (this.rec(this.me, d).in) throw new Error('You have already checked in today.');
    if (this.onLeave(this.me, d)) throw new Error('You are on approved leave today.');
    this.start(this.me); this.put(this.me, d, { in: hm() }); this.activity.log(this.me, 'in', 'Checked in', `at ${hm()}`);
  }
  checkOut() {
    const d = isoDate(new Date()), r = this.rec(this.me, d);
    if (!r.in) throw new Error('Check in first.');
    if (r.out) throw new Error('You have already checked out today.');
    this.put(this.me, d, { ...r, out: hm() }); this.activity.log(this.me, 'out', 'Checked out', `at ${hm()}, worked ${dur(Math.max(0, mins(hm()) - mins(r.in!)))}`);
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
    this.activity.log(this.me, 'reg', 'Regularization requested', `${date}: ${category}`);
    const boss = this.tenant.user(this.me)?.managerId;
    (boss ? [boss] : this.tenant.users(this.auth.companyId).filter(u => u.active && u.id !== this.me && ['admin', 'hr'].includes(u.roleId)).map(u => u.id))
      .forEach(id => this.notes.push(id, `${this.auth.currentUser?.name} asked to regularize ${date}.`, '/approvals'));
  }
  queue() {
    if (!this.auth.can('leave.approve')) return [];
    const ids = this.tenant.scope().map(u => u.id);
    return this.regs().filter(r => ids.includes(r.userId));
  }
  decide(id: string, status: 'Approved' | 'Rejected', note = '') {
    if (status === 'Rejected' && !note.trim()) throw new Error('Give a reason for rejecting.'); note = note.trim();
    const r = this.queue().find(x => x.id === id && x.status === 'Pending');
    if (!r) return;
    this.store.write('regs', this.regs().map(x => x.id === id ? { ...x, status, decidedBy: this.me, note: note || undefined } : x));
    if (status === 'Approved') this.put(r.userId, r.date, { in: r.in, out: r.out });
    this.notes.push(r.userId, `Your regularization for ${r.date} was ${status.toLowerCase()}.${note ? ` ${status === 'Rejected' ? 'Reason' : 'Note'}: ${note}` : ''}`, '/attendance');
    this.activity.log(r.userId, 'reg', `Regularization ${status.toLowerCase()}`, r.date);
  }
}
