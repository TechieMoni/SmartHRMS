import { Injectable, inject } from '@angular/core';
import { AuditService } from './audit.service';
import { AuthService } from './auth.service';
import { CompanyStore } from './company-store';

export interface Settings { workStart: string; workEnd: string; graceMinutes: number; weeklyOff: number[]; quotas: Record<string, number>; pfCeiling: number; esiLimit: number; ptMonthly: number; }
export const DEFAULTS: Settings = { workStart: '09:00', workEnd: '18:00', graceMinutes: 15, weeklyOff: [0, 6], quotas: { Casual: 12, Sick: 10, Earned: 18, 'Comp-off': 2 }, pfCeiling: 15000, esiLimit: 21000, ptMonthly: 200 };

/** Company policy. Leave, Attendance and Payroll all read from here. */
@Injectable({ providedIn: 'root' })
export class SettingsService {
  private store = inject(CompanyStore); private auth = inject(AuthService); private audit = inject(AuditService);
  get(): Settings { const s = this.store.read<Partial<Settings>>('settings', {}); return { ...DEFAULTS, ...s, quotas: { ...DEFAULTS.quotas, ...(s.quotas ?? {}) } }; }
  save(s: Settings) {
    if (!this.auth.can('settings')) throw new Error('Your role does not allow this.');
    this.store.write('settings', s); this.audit.log('Settings updated', `Hours ${s.workStart}-${s.workEnd}, grace ${s.graceMinutes} min`);
  }
}
