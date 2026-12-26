import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SettingsService, Settings } from '../core/settings.service';
import { ToastService } from '../core/toast.service';

@Component({ standalone: true, imports: [CommonModule, FormsModule], templateUrl: './settings.component.html' })
export class SettingsComponent {
  private svc = inject(SettingsService); private toast = inject(ToastService);
  s: Settings = structuredClone(this.svc.get()); fe: Record<string, string> = {}; error = '';
  days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  types = Object.keys(this.s.quotas);
  toggleOff(d: number) { this.s.weeklyOff = this.s.weeklyOff.includes(d) ? this.s.weeklyOff.filter(x => x !== d) : [...this.s.weeklyOff, d]; }
  async save() {
    this.fe = {}; const s = this.s;
    if (!s.workStart || !s.workEnd) this.fe['hours'] = 'Enter both start and end times.'; else if (s.workEnd <= s.workStart) this.fe['hours'] = 'End time must be after start time.';
    if (!(s.graceMinutes >= 0 && s.graceMinutes <= 120)) this.fe['grace'] = 'Enter 0 to 120 minutes.';
    if (s.weeklyOff.length > 3) this.fe['off'] = 'Choose at most 3 weekly off days.';
    for (const t of this.types) if (!Number.isInteger(+s.quotas[t]) || +s.quotas[t] < 0 || +s.quotas[t] > 60) this.fe['q' + t] = 'Whole days, 0 to 60.';
    if (!(s.pfCeiling > 0)) this.fe['pf'] = 'Enter an amount above 0.'; if (!(s.esiLimit > 0)) this.fe['esi'] = 'Enter an amount above 0.'; if (!(s.ptMonthly >= 0)) this.fe['pt'] = 'Enter 0 or more.';
    if (Object.keys(this.fe).length) { this.toast.err('Please fix the highlighted fields.'); return; }
    try { await this.svc.save({ ...s, graceMinutes: +s.graceMinutes, pfCeiling: +s.pfCeiling, esiLimit: +s.esiLimit, ptMonthly: +s.ptMonthly, quotas: Object.fromEntries(this.types.map(t => [t, +s.quotas[t]])) }); this.toast.ok('Settings saved. They apply from now on.'); }
    catch (e: any) { this.toast.err(e.message); }
  }
}
