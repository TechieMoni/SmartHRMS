import { Injectable, inject } from '@angular/core';
import { ActivityService } from './activity.service';
import { AuditService } from './audit.service';
import { AuthService } from './auth.service';
import { NotificationService } from './notification.service';
import { TenantService } from './tenant.service';
import { ApiService } from './api.service';

export interface Asset { id: string; tag: string; type: string; name: string; serial: string; status: 'Available' | 'Assigned' | 'Retired'; assignedTo?: string; since?: string; }
export const ASSET_TYPES = ['Laptop', 'Phone', 'Monitor', 'Access card', 'Furniture', 'Other'];

@Injectable({ providedIn: 'root' })
export class AssetService {
  private auth = inject(AuthService); private tenant = inject(TenantService); private notes = inject(NotificationService); private audit = inject(AuditService); private api = inject(ApiService);
  private cache: Asset[] = [];
  private need() { if (!this.auth.can('employees.manage')) throw new Error('Your role does not allow this.'); }
  async hydrate() {
    const rows = this.auth.can('employees.manage') ? await this.api.get<any[]>('/assets').catch(() => []) : await this.api.get<any[]>('/assets/mine').catch(() => []);
    this.cache = (rows ?? []).map(a => ({ id: a.id, tag: a.serialNo || (a.displayId != null ? String(a.displayId) : a.id.slice(0, 8)), type: a.type, name: a.name, serial: a.serialNo ?? '', status: a.status, assignedTo: a.assignedTo }));
  }
  mine() { return this.cache.filter(a => a.assignedTo === this.auth.currentUser?.id); }
  all() { this.need(); return this.cache; }
  assignedTo(uid: string) { return this.cache.filter(a => a.assignedTo === uid).length; }
  async add(tag: string, type: string, name: string, serial: string) {
    this.need();
    await this.api.post('/assets', { type, name, serialNo: serial || tag });
    await this.hydrate();
  }
  async assign(id: string, uid: string) { this.need(); await this.api.post(`/assets/${id}/assign`, { userId: uid }); await this.hydrate(); }
  async giveBack(id: string) { this.need(); await this.api.post(`/assets/${id}/return`); await this.hydrate(); }
  async retire(id: string) { this.need(); await this.api.post(`/assets/${id}/retire`); await this.hydrate(); }
}
