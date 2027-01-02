import { Injectable, inject } from '@angular/core';
import { AuthService } from './auth.service';

/** Per-company browser storage for the demo. Replace with API calls. */
@Injectable({ providedIn: 'root' })
export class CompanyStore {
  private auth = inject(AuthService);
  private k(name: string) { return `smart_hrms_${this.auth.companyId}_${name}`; }
  read<T>(name: string, fallback: T): T { try { return JSON.parse(localStorage.getItem(this.k(name)) ?? '') as T; } catch { return fallback; } }
  write(name: string, value: unknown) { localStorage.setItem(this.k(name), JSON.stringify(value)); }
  id() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 5); }
}
