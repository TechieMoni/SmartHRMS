import { Component, inject } from '@angular/core';
import { AuthService } from '../core/auth.service';
import { CompanyStore } from '../core/company-store';
import { LeaveService } from '../core/leave.service';
import { NotificationService } from '../core/notification.service';
import { SettingsService } from '../core/settings.service';
import { TenantService } from '../core/tenant.service';

interface Shift { id: string; name: string; start: string; end: string; }
interface Day { iso: string; name: string; date: string; num: number; off: boolean; holiday: string; past: boolean; }
/** How many --shift-N colours styles.css has. They repeat after that. */
const COLORS = 5;
const iso = (d: Date) => d.toLocaleDateString('en-CA');
const mins = (t: string) => +t.slice(0, 2) * 60 + +t.slice(3, 5);

@Component({ selector: 'app-shifts', templateUrl: './shifts.component.html' })
export class ShiftsComponent {
  auth = inject(AuthService); private tenant = inject(TenantService); private store = inject(CompanyStore); private leave = inject(LeaveService); private notes = inject(NotificationService); private settings = inject(SettingsService);
  me = this.auth.currentUser!;
  company = this.tenant.companies.find(c => c.id === this.auth.companyId)?.name ?? '';
  shifts = this.store.read<Shift[]>('shifts', [{ id: 'm', name: 'Morning', start: '09:00', end: '18:00' }, { id: 'e', name: 'Evening', start: '14:00', end: '23:00' }, { id: 'n', name: 'Night', start: '22:00', end: '07:00' }]);
  roster = this.store.read<Record<string, string>>('roster2', {});
  private leaves = this.leave.company().filter(l => l.status === 'Approved');
  view: 'Week' | 'Month' = 'Week'; private anchor = new Date(); title = ''; error = ''; saved = ''; editing = ''; f = { name: '', start: '09:00', end: '18:00' };
  today = iso(new Date());
  /** Month view: the shift that a click puts on a day. '' clears the day. */
  brush = this.shifts[0]?.id ?? '';

  days = this.buildDays();
  rows = [this.tenant.user(this.me.id)!, ...this.tenant.scope()].filter(u => u?.active);
  /** Moves by a week or a month. 0 goes back to today. */
  move(n: number) {
    const a = this.anchor; this.anchor = !n ? new Date() : this.view === 'Month' ? new Date(a.getFullYear(), a.getMonth() + n, 1) : new Date(a.getFullYear(), a.getMonth(), a.getDate() + n * 7);
    this.days = this.buildDays(); this.error = this.saved = '';
  }
  show(v: 'Week' | 'Month') {
    if (v === this.view) return;
    // From the current month, the week view opens on this week
    const now = new Date(), a = this.anchor; if (v === 'Week' && a.getMonth() === now.getMonth() && a.getFullYear() === now.getFullYear()) this.anchor = now;
    this.view = v; this.days = this.buildDays(); this.error = this.saved = '';
  }
  private buildDays(): Day[] {
    const a = this.anchor, month = this.view === 'Month', first = month ? new Date(a.getFullYear(), a.getMonth(), 1) : new Date(a.getFullYear(), a.getMonth(), a.getDate() - (a.getDay() + 6) % 7), count = month ? new Date(a.getFullYear(), a.getMonth() + 1, 0).getDate() : 7, weeklyOff = this.settings.get().weeklyOff;
    const days = Array.from({ length: count }, (_, i) => { const d = new Date(first); d.setDate(first.getDate() + i); const holiday = this.settings.holidayName(iso(d)); return { iso: iso(d), name: d.toLocaleDateString('en-US', { weekday: 'short' }), date: d.toLocaleDateString('en-US', { day: 'numeric', month: 'short' }), num: d.getDate(), holiday, off: weeklyOff.includes(d.getDay()) || !!holiday, past: iso(d) < this.today }; });
    this.title = month ? first.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : `${days[0].date} to ${days[6].date}, ${days[6].iso.slice(0, 4)}`; return days;
  }
  get canPlan() { return this.rows.some(u => this.canEdit(u.id)); }
  get canDefine() { return this.auth.can('employees.manage'); }
  canEdit(id: string) { return id === this.me.id ? this.canDefine : this.auth.can('leave.approve') && this.tenant.scope().some(u => u.id === id); }
  /** Background and text colour of a shift. Inline, so the dark theme's input colours do not replace half of it. */
  color(id: string) { const n = this.shifts.findIndex(s => s.id === id); return n < 0 ? {} : { 'background-color': `var(--shift-${n % COLORS})`, color: `var(--shift-${n % COLORS}-on)` }; }
  /** Short name for the month view: M, or Mo when another shift also starts with M. */
  code(id: string) { const s = this.shifts.find(x => x.id === id); return !s ? '' : s.name.slice(0, this.shifts.some(x => x !== s && x.name[0]?.toLowerCase() === s.name[0]?.toLowerCase()) ? 2 : 1); }
  nameOf(id: string) { return this.shifts.find(s => s.id === id)?.name ?? ''; }
  paint(id: string, d: Day) { this.set(id, d, this.cell(id, d.iso) === this.brush ? '' : this.brush); }
  tip(u: { id: string; name: string }, d: Day) { return `${u.name}, ${this.label(d)}: ${this.onLeave(u.id, d.iso) ? 'On leave' : this.nameOf(this.cell(u.id, d.iso)) || d.holiday || (d.off ? 'Off' : 'No shift set')}`; }
  cell(id: string, d: string) { return this.roster[id + ':' + d] ?? ''; }
  onLeave(id: string, d: string) { return this.leaves.some(l => l.userId === id && l.from <= d && d <= l.to); }
  locked(id: string, d: { iso: string; past: boolean }) { return !this.canEdit(id) || d.past || this.onLeave(id, d.iso); }
  /** Planned hours, without days on leave. */
  hours(id: string) { return Math.round(this.days.filter(d => !this.onLeave(id, d.iso)).reduce((n, d) => { const s = this.shifts.find(x => x.id === this.cell(id, d.iso)); return n + (s ? (mins(s.end) - mins(s.start) + 1440) % 1440 : 0); }, 0) / 6) / 10; }
  cover(d: string, sid: string) { return this.rows.filter(u => this.cell(u.id, d) === sid && !this.onLeave(u.id, d)).length; }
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
    this.days.filter(d => !d.off && !this.locked(id, d)).forEach(d => { next[id + ':' + d.iso] = sid; n++; });
    if (n) { this.roster = next; this.save(); this.tell(id, `Your shifts for ${this.view === 'Month' ? this.title : 'the week of ' + this.label(this.days[0])} were updated.`); }
  }
  copyLast() {
    // A month is copied from 28 days before, so every weekday keeps its shift
    const next = { ...this.roster }, last = `last ${this.view.toLowerCase()}`; let n = 0;
    for (const u of this.rows) for (const d of this.days) {
      if (this.locked(u.id, d)) continue;
      const prev = new Date(d.iso + 'T00:00'); prev.setDate(prev.getDate() - (this.view === 'Month' ? 28 : 7));
      const v = next[u.id + ':' + iso(prev)]; if (v) { next[u.id + ':' + d.iso] = v; n++; }
    }
    this.roster = next; this.save(); this.error = ''; this.saved = n ? `Copied ${n} ${n === 1 ? 'shift' : 'shifts'} from ${last}.` : `There was nothing to copy from ${last}.`;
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
    this.shifts = this.shifts.filter(x => x.id !== s.id); if (this.brush === s.id) this.brush = this.shifts[0]?.id ?? ''; this.save();
  }
}
