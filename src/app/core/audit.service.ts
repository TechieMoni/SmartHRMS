import { Injectable, inject } from '@angular/core';
import { AuthService } from './auth.service';
import { CompanyStore } from './company-store';

export interface AuditEntry { id: string; at: number; userId: string; name: string; action: string; detail: string; }

@Injectable({ providedIn: 'root' })
export class AuditService {
  private store = inject(CompanyStore); private auth = inject(AuthService);
  log(action: string, detail = '') {
    const me = this.auth.currentUser;
    this.store.write('audit', [{ id: this.store.id(), at: Date.now(), userId: me?.id ?? '', name: me?.name ?? 'System', action, detail }, ...this.store.read<AuditEntry[]>('audit', [])].slice(0, 1000));
  }
  list() { if (!this.auth.can('audit')) throw new Error('Your role cannot read the audit log.'); return this.store.read<AuditEntry[]>('audit', []); }
}
