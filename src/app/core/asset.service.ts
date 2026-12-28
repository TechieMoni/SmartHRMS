import { Injectable, inject } from '@angular/core';
import { ActivityService } from './activity.service';
import { AuditService } from './audit.service';
import { AuthService } from './auth.service';
import { CompanyStore } from './company-store';
import { NotificationService } from './notification.service';
import { TenantService } from './tenant.service';

export interface Asset { id: string; tag: string; type: string; name: string; serial: string; status: 'Available' | 'Assigned' | 'Retired'; assignedTo?: string; since?: string; }
export const ASSET_TYPES = ['Laptop', 'Phone', 'Monitor', 'Access card', 'Furniture', 'Other'];

@Injectable({ providedIn: 'root' })
export class AssetService {
  private store = inject(CompanyStore); private activity = inject(ActivityService); private auth = inject(AuthService); private tenant = inject(TenantService); private notes = inject(NotificationService); private audit = inject(AuditService);
  private rows() { return this.store.read<Asset[]>('assets', []); }
  private need() { if (!this.auth.can('employees.manage')) throw new Error('Your role does not allow this.'); }
  mine() { return this.rows().filter(a => a.assignedTo === this.auth.currentUser?.id); }
  all() { this.need(); return this.rows(); }
  assignedTo(uid: string) { this.need(); return this.rows().filter(a => a.assignedTo === uid).length; }
  add(tag: string, type: string, name: string, serial: string) {
    this.need(); tag = tag.trim();
    if (!tag || !name.trim()) throw new Error('Enter an asset tag and a name.');
    if (this.rows().some(a => a.tag.toLowerCase() === tag.toLowerCase())) throw new Error('That asset tag already exists.');
    this.store.write('assets', [...this.rows(), { id: this.store.id(), tag, type, name: name.trim(), serial: serial.trim(), status: 'Available' }]); this.audit.log('Asset added', `${tag} ${name.trim()}`);
  }
  private set(id: string, fn: (a: Asset) => Asset) { this.store.write('assets', this.rows().map(a => a.id === id ? fn(a) : a)); }
  assign(id: string, uid: string) {
    this.need(); const a = this.rows().find(x => x.id === id);
    if (!a || a.status !== 'Available') throw new Error('Only available assets can be assigned.');
    if (!this.tenant.users(this.auth.companyId).some(u => u.id === uid && u.active)) throw new Error('Choose an active employee.');
    this.set(id, x => ({ ...x, status: 'Assigned', assignedTo: uid, since: new Date().toLocaleDateString('en-CA') }));
    this.notes.push(uid, `${a.name} (${a.tag}) was assigned to you.`, '/assets'); this.activity.log(uid, 'asset', 'Asset assigned', `${a.name} (${a.tag})`); this.audit.log('Asset assigned', `${a.tag} to ${this.tenant.user(uid)?.name}`);
  }
  giveBack(id: string) { this.need(); const a = this.rows().find(x => x.id === id); this.set(id, x => ({ ...x, status: 'Available', assignedTo: undefined, since: undefined })); this.audit.log('Asset returned', a?.tag ?? ''); }
  retire(id: string) { this.need(); const a = this.rows().find(x => x.id === id); if (a?.status === 'Assigned') throw new Error('Return the asset before retiring it.'); this.set(id, x => ({ ...x, status: 'Retired' })); this.audit.log('Asset retired', a?.tag ?? ''); }
}
