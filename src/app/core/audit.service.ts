import { Injectable, inject } from '@angular/core';
import { AuthService } from './auth.service';
import { ApiService } from './api.service';
import { environment } from '../../environments/environment';

export interface AuditEntry { id: string; at: number; userId: string; name: string; action: string; detail: string; }

@Injectable({ providedIn: 'root' })
export class AuditService {
  private auth = inject(AuthService); private api = inject(ApiService);
  private cache: AuditEntry[] = [];
  log(action: string, detail = '') {
    if (!environment.useMockData) return;
    void this.api.post('/audit', { action, detail }).then(() => this.hydrate());
  }
  async hydrate() {
    if (!this.auth.can('audit')) { this.cache = []; return; }
    const rows = await this.api.get<any[]>('/audit').catch(() => []);
    this.cache = (rows ?? []).map(a => ({ id: a.id, at: Date.parse(a.at), userId: a.userId, name: a.name, action: a.action, detail: a.detail }));
  }
  list() { if (!this.auth.can('audit')) throw new Error('Your role cannot read the audit log.'); return this.cache; }
}
