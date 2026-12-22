import { Component, inject } from '@angular/core';
import { AuthService } from '../core/auth.service';
import { CompanyStore } from '../core/company-store';
import { LeaveService } from '../core/leave.service';
import { NotificationService } from '../core/notification.service';
import { TenantService } from '../core/tenant.service';

interface Shift { id: string; name: string; start: string; end: string; }
const COLORS = ['bg-brand text-white', 'bg-mint text-ink', 'bg-sun text-ink', 'bg-rose/25 text-ink', 'bg-brand-soft text-brand'];
const iso = (d: Date) => d.toLocaleDateString('en-CA');
const mins = (t: string) => +t.slice(0, 2) * 60 + +t.slice(3, 5);

@Component({ selector: 'app-shifts', templateUrl: './shifts.component.html' })
export class ShiftsComponent {
  auth = inject(AuthService); private tenant = inject(TenantService); private store = inject(CompanyStore); private leave = inject(LeaveService); private notes = inject(NotificationService);
  me = this.auth.currentUser!;
  company = this.tenant.companies.find(c => c.id === this.auth.companyId)?.name ?? '';
  shifts = this.store.read<Shift[]>('shifts', [{ id: 'm', name: 'Morning', start: '09:00', end: '18:00' }, { id: 'e', name: 'Evening', start: '14:00', end: '23:00' }, { id: 'n', name: 'Night', start: '22:00', end: '07:00' }]);
  roster = this.store.read<Record<string, string>>('roster2', {});
  private leaves = this.leave.company().filter(l => l.status === 'Approved');
  week = 0; error = ''; saved = ''; editing = ''; f = { name: '', start: '09:00', end: '18:00' };
  today = iso(new Date());

  days = this.buildDays();
  rows = [this.tenant.user(this.me.id)!, ...this.tenant.scope()].filter(u => u?.active);
  setWeek(n: number) { this.week = n === 0 ? 0 : this.week + n; this.days = this.buildDays(); this.error = this.saved = ''; }
  private buildDays() {
    const n = new Date(); n.setDate(n.getDate() - ((n.getDay() + 6) % 7) + this.week * 7);
    return Array.from({ length: 7 }, (_, i) => { const d = new Date(n); d.setDate(n.getDate() + i); return { iso: iso(d), name: d.toLocaleDateString('en-US', { weekday: 'short' }), date: d.toLocaleDateString('en-US', { day: 'numeric', month: 'short' }), weekend: i > 4, past: iso(d) < this.today }; });
  }
  get canDefine() { return this.auth.can('employees.manage'); }
  canEdit(id: string) { return id === this.me.id ? this.canDefine : this.auth.can('leave.approve') && this.tenant.scope().some(u => u.id === id); }
  color(id: string) { return COLORS[Math.max(0, this.shifts.findIndex(s => s.id === id)) % COLORS.length]; }
  cell(id: string, d: string) { return this.roster[id + ':' + d] ?? ''; }
  onLeave(id: string, d: string) { return this.leaves.some(l => l.userId === id && l.from <= d && d <= l.to); }
  locked(id: string, d: { iso: string; past: boolean }) { return !this.canEdit(id) || d.past || this.onLeave(id, d.iso); }
  hours(id: string) { return Math.round(this.days.reduce((n, d) => { const s = this.shifts.find(x => x.id === this.cell(id, d.iso)); return n + (s ? (mins(s.end) - mins(s.start) + 1440) % 1440 : 0); }, 0) / 6) / 10; }
  cover(d: string, sid: string) { return this.rows.filter(u => this.cell(u.id, d) === sid).length; }
  label(d: { name: string; date: string }) { return `${d.name} ${d.date}`; }
  private save() { this.store.write('roster2', this.roster); this.store.write('shifts', this.shifts); }
  private tell(id: string, text: string) { if (id !== this.me.id) this.notes.push(id, text, '/shifts'); }

  set(id: string, d: { iso: string; past: boolean; name: string; date: string }, v: string) {
    this.error = ''; if (this.locked(id, d)) return;
    this.roster = { ...this.roster, [id + ':' + d.iso]: v }; this.save();
    this.tell(id, `Your shift on ${this.label(d)} is now ${this.shifts.find(s => s.id === v)?.name ?? 'Off'}.`);
  }
  fill(id: string, sid: string) {
    if (!sid) return;
    const next = { ...this.roster }; let n = 0;
    this.days.filter(d => !d.weekend && !this.locked(id, d)).forEach(d => { next[id + ':' + d.iso] = sid; n++; });
    if (n) { this.roster = next; this.save(); this.tell(id, `Your shifts for the week of ${this.label(this.days[0])} were updated.`); }
  }
  copyLast() {
    const next = { ...this.roster }; let n = 0;
    for (const u of this.rows) for (const d of this.days) {
      if (this.locked(u.id, d)) continue;
      const prev = new Date(d.iso + 'T00:00'); prev.setDate(prev.getDate() - 7);
      const v = this.roster[u.id + ':' + iso(prev)]; if (v) { next[u.id + ':' + d.iso] = v; n++; }
    }
    this.roster = next; this.save(); this.error = ''; this.saved = n ? `Copied ${n} shifts from last week.` : 'Last week had nothing to copy.';
  }
  byId = (_: number, u: { id: string }) => u.id;
  byDay = (_: number, d: { iso: string }) => d.iso;
  used(s: Shift) { return Object.values(this.roster).includes(s.id); }
  edit(s: Shift) { this.editing = s.id; this.f = { name: s.name, start: s.start, end: s.end }; }
  saveShift() {
    this.error = this.saved = ''; const n = this.f.name.trim();
    if (!this.canDefine) return;
    if (!n || this.f.start === this.f.end) { this.error = 'Enter a name and different start and end times.'; return; }
    if (this.shifts.some(s => s.id !== this.editing && s.name.toLowerCase() === n.toLowerCase())) { this.error = 'That shift already exists.'; return; }
    this.shifts = this.editing ? this.shifts.map(s => s.id === this.editing ? { ...s, ...this.f, name: n } : s) : [...this.shifts, { id: this.store.id(), ...this.f, name: n }];
    this.save(); this.editing = ''; this.f = { name: '', start: '09:00', end: '18:00' };
  }
  remove(s: Shift) {
    this.error = '';
    if (!this.canDefine) return;
    if (this.used(s)) { this.error = `${s.name} is used in the roster, so it cannot be deleted.`; return; }
    this.shifts = this.shifts.filter(x => x.id !== s.id); this.save();
  }
}
