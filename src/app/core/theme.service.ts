import { Injectable } from '@angular/core';

export type ThemeMode = 'light' | 'dark' | 'system';

/** Light, dark or follow-the-device. The choice is remembered in this browser. */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private key = 'smart_hrms_theme';
  mode: ThemeMode = (['light', 'dark'].includes(localStorage.getItem(this.key) ?? '') ? localStorage.getItem(this.key) : 'system') as ThemeMode;
  private mq = typeof matchMedia === 'function' ? matchMedia('(prefers-color-scheme: dark)') : null;
  constructor() { this.apply(); this.mq?.addEventListener?.('change', () => { if (this.mode === 'system') this.apply(); }); }
  get dark() { return this.mode === 'dark' || (this.mode === 'system' && !!this.mq?.matches); }
  set(mode: ThemeMode) { this.mode = mode; mode === 'system' ? localStorage.removeItem(this.key) : localStorage.setItem(this.key, mode); this.apply(); }
  toggle() { this.set(this.dark ? 'light' : 'dark'); }
  private apply() { document.documentElement.classList.toggle('dark', this.dark); }
}
