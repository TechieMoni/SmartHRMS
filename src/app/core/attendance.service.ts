import { Injectable, inject } from '@angular/core';
import { ActivityService } from './activity.service';
import { AuthService } from './auth.service';
import { LeaveService } from './leave.service';
import { NotificationService } from './notification.service';
import { TenantService } from './tenant.service';
import { SettingsService } from './settings.service';
import { ApiService } from './api.service';

export interface Rec { in?: string; out?: string; }
export interface Reg { id: string; userId: string; date: string; category: string; in: string; out: string; reason: string; status: 'Pending' | 'Approved' | 'Rejected'; decidedBy?: string; note?: string; }
const mins = (t: string) => +t.slice(0, 2) * 60 + +t.slice(3, 5);
export const isoDate = (d: Date) => d.toLocaleDateString('en-CA');
export const hm = (d = new Date()) => d.toTimeString().slice(0, 5);
export const dur = (m: number) => `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m`;
/** 529 -> "08:49". Nothing to show is "-". */
export const clock = (m: number) => { const v = Math.round(m); return v > 0 ? `${String(Math.floor(v / 60)).padStart(2, '0')}:${String(v % 60).padStart(2, '0')}` : '-'; };

@Injectable({ providedIn: 'root' })
export class AttendanceService {
  private auth = inject(AuthService); private tenant = inject(TenantService);
  private leave = inject(LeaveService); private settings = inject(SettingsService); private notes = inject(NotificationService); private api = inject(ApiService);
  private recs: Record<string, Rec> = {};
  private statuses: Record<string, string> = {};
  private regsCache: Reg[] = [];
  private get me() { return this.auth.currentUser!.id; }

  async hydrate() {
    const now = new Date();
    const people = this.tenant.users(this.auth.companyId);
    this.recs = {}; this.statuses = {};
    for (const u of people) {
      try {
        const month = await this.api.get<any>(`/attendance/month?userId=${u.id}&year=${now.getFullYear()}&month=${now.getMonth() + 1}`);
        for (const d of month.days ?? []) {
          this.recs[u.id + ':' + d.date] = { in: d.in, out: d.out };
          this.statuses[u.id + ':' + d.date] = d.status;
        }
      } catch { /* employee may not see others */ }
    }
    const mine = await this.api.get<any[]>('/attendance/regularizations/mine').catch(() => []);
    const queue = this.auth.can('leave.approve') ? await this.api.get<any[]>('/attendance/regularizations/queue').catch(() => []) : [];
    this.regsCache = [...(mine ?? []), ...(queue ?? [])].map(r => ({ id: r.id, userId: r.userId, date: r.workDate ?? r.date, category: r.category, in: r.punchIn ?? r.in, out: r.punchOut ?? r.out, reason: r.reason, status: r.status, decidedBy: r.decidedBy, note: r.note }));
  }

  rec(uid: string, date: string): Rec { return this.recs[uid + ':' + date] ?? {}; }
  start(uid: string) { return this.tenant.user(uid)?.joinDate || isoDate(new Date()); }
  shift(_uid: string, _date: string) { const c = this.settings.get(); return { name: 'General', start: c.workStart, end: c.workEnd }; }
  shiftStart(uid: string, date: string) { return this.shift(uid, date).start; }
  shiftMinutes(uid: string, date: string) { const s = this.shift(uid, date); return (mins(s.end) - mins(s.start) + 1440) % 1440 || 540; }
  rostered(_uid: string, _date: string) { return false; }
  onLeave(uid: string, date: string) { return this.leave.company().some(l => l.userId === uid && l.status === 'Approved' && l.from <= date && date <= l.to); }
  minutes(r: Rec) { return r.in && r.out ? Math.max(0, mins(r.out) - mins(r.in)) : 0; }
  missingOut(uid: string, date: string) { const r = this.rec(uid, date); return !!r.in && !r.out && date < isoDate(new Date()); }
  private rest(uid: string, date: string) { return !this.rostered(uid, date) && (this.settings.isHoliday(date) || this.settings.get().weeklyOff.includes(new Date(date + 'T00:00').getDay())); }
  private leaveOn(uid: string, date: string) { return this.leave.company().find(l => l.userId === uid && l.status === 'Approved' && l.from <= date && date <= l.to); }
  balance(uid: string, date: string) {
    const today = isoDate(new Date()), r = this.rec(uid, date), s = this.status(uid, date);
    if (date > today || !s || (r.in && !r.out) || (!r.in && s !== 'Absent')) return null;
    const off = this.leaveOn(uid, date), rest = this.rest(uid, date);
    const sh = this.shift(uid, date), target = rest ? 0 : Math.round(this.shiftMinutes(uid, date) * (off ? (off.halfDay ? 0.5 : 0) : 1)), worked = this.minutes(r);
    return { shift: rest ? 'Day off' : `${sh.name}, ${sh.start}–${sh.end}`, target, worked, diff: worked - target };
  }
  day(uid: string, date: string) {
    const r = this.rec(uid, date), s = this.status(uid, date), sh = this.shift(uid, date), b = this.balance(uid, date), live = !!r.in && !r.out && date === isoDate(new Date());
    const out = r.out ?? (live ? hm() : undefined), start = mins(sh.start), end = start + this.shiftMinutes(uid, date), works = !this.rest(uid, date);
    const total = this.minutes({ in: r.in, out }), breaks = 0;
    return { in: r.in, out: r.out, live, status: s, late: r.in && s === 'Late' ? mins(r.in) - start : 0, early: r.in && r.out && works && !this.leaveOn(uid, date) ? Math.max(0, end - mins(r.out)) : 0,
      total, breaks, actual: total - breaks, inShift: r.in && out && works ? Math.max(0, Math.min(mins(out), end) - Math.max(mins(r.in), start)) : 0, short: Math.max(0, -(b?.diff ?? 0)), excess: Math.max(0, b?.diff ?? 0) };
  }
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
    const cached = this.statuses[uid + ':' + date];
    if (cached) return cached;
    const today = isoDate(new Date()), r = this.rec(uid, date), dow = new Date(date + 'T00:00').getDay();
    if (date < this.start(uid)) return '';
    if (r.in && (r.out || date === today)) return mins(r.in) > mins(this.shiftStart(uid, date)) + this.settings.get().graceMinutes ? 'Late' : 'Present';
    if (this.onLeave(uid, date)) return 'Leave';
    if (this.settings.isHoliday(date) && !this.rostered(uid, date)) return 'Holiday';
    if (this.settings.get().weeklyOff.includes(dow) && !this.rostered(uid, date)) return 'Weekend';
    return date > today ? 'Scheduled' : date === today ? 'Scheduled' : 'Absent';
  }

  async checkIn() { await this.api.post('/attendance/check-in'); await this.hydrate(); }
  async checkOut() { await this.api.post('/attendance/check-out'); await this.hydrate(); }
  myRegs() { return this.regsCache.filter(r => r.userId === this.me); }
  reg(uid: string, date: string) { return this.regsCache.find(r => r.userId === uid && r.date === date); }
  async request(date: string, category: string, tin: string, tout: string, reason: string) {
    await this.api.post('/attendance/regularizations', { date, category, in: tin, out: tout, reason });
    await this.hydrate();
  }
  queue() {
    if (!this.auth.can('leave.approve')) return [];
    const ids = this.tenant.scope().map(u => u.id);
    return this.regsCache.filter(r => ids.includes(r.userId));
  }
  async decide(id: string, status: 'Approved' | 'Rejected', note = '') {
    if (status === 'Rejected' && !note.trim()) throw new Error('Give a reason for rejecting.');
    await this.api.post(`/attendance/regularizations/${id}/${status === 'Approved' ? 'approve' : 'reject'}`, note.trim() ? { note: note.trim() } : {});
    await this.hydrate();
  }
}
