import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../core/auth.service';
import { DEFAULTS, Settings, SettingsService } from '../core/settings.service';
import { TenantService } from '../core/tenant.service';
import { ToastService } from '../core/toast.service';

@Component({ standalone: true, imports: [CommonModule, FormsModule], templateUrl: './settings.component.html' })
export class SettingsComponent {
  private svc = inject(SettingsService); private toast = inject(ToastService); private tenant = inject(TenantService); private auth = inject(AuthService);
  tabs = ['Company', 'Working time', 'Leave policy', 'Payroll', 'Holidays']; tab = 'Company';
  s: Settings = structuredClone(this.svc.get()); saved = JSON.stringify(this.s); fe: Record<string, string> = {};
  days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']; types = Object.keys(this.s.quotas);
  company = this.tenant.companies.find(c => c.id === this.auth.companyId); name = this.company?.name ?? ''; people = this.tenant.users(this.auth.companyId).length;
  hd = { date: '', name: '' }; year = new Date().getFullYear();
  get dirty() { return JSON.stringify(this.s) !== this.saved || this.name.trim() !== (this.company?.name ?? ''); }
  get workHours() { const m = (t: string) => +t.slice(0, 2) * 60 + +t.slice(3, 5); return Math.max(0, (m(this.s.workEnd) - m(this.s.workStart)) / 60); }
  get lateAfter() { const [h, m] = this.s.workStart.split(':').map(Number), t = h * 60 + m + (+this.s.graceMinutes || 0); return `${String(Math.floor(t / 60) % 24).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`; }
  get weekdays() { return this.days.filter((_, i) => !this.s.weeklyOff.includes(i)).join(', '); }
  get holidays() { return [...this.s.holidays].sort((a, b) => a.date.localeCompare(b.date)); }
  toggleOff(d: number) { this.s.weeklyOff = this.s.weeklyOff.includes(d) ? this.s.weeklyOff.filter(x => x !== d) : [...this.s.weeklyOff, d]; }
  addHoliday() {
    this.fe['hd'] = '';
    if (!this.hd.date || this.hd.name.trim().length < 2) { this.fe['hd'] = 'Enter a date and a holiday name.'; return; }
    if (this.s.holidays.some(h => h.date === this.hd.date)) { this.fe['hd'] = 'That date is already a holiday.'; return; }
    this.s.holidays = [...this.s.holidays, { date: this.hd.date, name: this.hd.name.trim() }]; this.hd = { date: '', name: '' };
  }
  removeHoliday(d: string) { this.s.holidays = this.s.holidays.filter(h => h.date !== d); }
  reset() { if (!window.confirm('Reset working time, leave policy and payroll settings to defaults? Holidays are kept.')) return; this.s = { ...structuredClone(DEFAULTS), holidays: this.s.holidays }; this.fe = {}; }
  discard() { this.s = JSON.parse(this.saved); this.name = this.company?.name ?? ''; this.fe = {}; }
  save() {
    this.fe = {}; const s = this.s;
    if (this.name.trim().length < 2) this.fe['name'] = 'Enter the company name.';
    if (!s.workStart || !s.workEnd) this.fe['hours'] = 'Enter both start and end times.'; else if (s.workEnd <= s.workStart) this.fe['hours'] = 'End time must be after start time.';
    if (!(s.graceMinutes >= 0 && s.graceMinutes <= 120)) this.fe['grace'] = 'Enter 0 to 120 minutes.';
    if (s.weeklyOff.length > 3) this.fe['off'] = 'Choose at most 3 weekly off days.';
    for (const t of this.types) if (!Number.isInteger(+s.quotas[t]) || +s.quotas[t] < 0 || +s.quotas[t] > 60) this.fe['q' + t] = 'Whole days, 0 to 60.';
    if (!(s.minNoticeDays >= 0 && s.minNoticeDays <= 60)) this.fe['notice'] = 'Enter 0 to 60 days.';
    if (!(s.maxConsecutive >= 1 && s.maxConsecutive <= 90)) this.fe['max'] = 'Enter 1 to 90 days.';
    if (!(s.payDay >= 1 && s.payDay <= 28)) this.fe['payDay'] = 'Enter a day from 1 to 28.';
    if (!(s.pfCeiling > 0)) this.fe['pf'] = 'Enter an amount above 0.'; if (!(s.esiLimit > 0)) this.fe['esi'] = 'Enter an amount above 0.'; if (!(s.ptMonthly >= 0)) this.fe['pt'] = 'Enter 0 or more.';
    const bad = Object.keys(this.fe); if (bad.length) { this.tab = ['name'].some(k => this.fe[k]) ? 'Company' : ['hours', 'grace', 'off'].some(k => this.fe[k]) ? 'Working time' : ['notice', 'max'].some(k => this.fe[k]) || this.types.some(t => this.fe['q' + t]) ? 'Leave policy' : 'Payroll'; this.toast.err('Please fix the highlighted fields.'); return; }
    try {
      this.tenant.renameCompany(this.name);
      this.svc.save({ ...s, graceMinutes: +s.graceMinutes, minNoticeDays: +s.minNoticeDays, maxConsecutive: +s.maxConsecutive, payDay: +s.payDay, pfCeiling: +s.pfCeiling, esiLimit: +s.esiLimit, ptMonthly: +s.ptMonthly, quotas: Object.fromEntries(this.types.map(t => [t, +s.quotas[t]])) });
      this.s = structuredClone(this.svc.get()); this.saved = JSON.stringify(this.s); this.company = this.tenant.companies.find(c => c.id === this.auth.companyId); this.toast.ok('Settings saved. They apply from now on.');
    } catch (e: any) { this.toast.err(e.message); }
  }
}
