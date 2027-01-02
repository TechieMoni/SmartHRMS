import { Injectable, inject } from '@angular/core';
import { ActivityService } from './activity.service';
import { AuditService } from './audit.service';
import { AuthService } from './auth.service';
import { CompanyStore } from './company-store';
import { tx } from './files-db';
import { NotificationService } from './notification.service';
import { TenantService } from './tenant.service';

/** The file itself is kept in the browser's file storage; this is only its description. */
export interface AssetFile { id: string; name: string; bytes: number; type: string; at: number; by: string; }
export interface Asset { files?: AssetFile[]; id: string; tag: string; type: string; name: string; serial: string; status: 'Available' | 'Assigned' | 'Retired'; assignedTo?: string; since?: string; }
export const ASSET_TYPES = ['Laptop', 'Phone', 'Monitor', 'Access card', 'Furniture', 'Other'];

@Injectable({ providedIn: 'root' })
export class AssetService {
  private store = inject(CompanyStore); private activity = inject(ActivityService); private auth = inject(AuthService); private tenant = inject(TenantService); private notes = inject(NotificationService); private audit = inject(AuditService);
  private rows() { return this.store.read<Asset[]>('assets', []); }
  private need() { if (!this.auth.can('employees.manage')) throw new Error('Your role does not allow this.'); }
  mine() { return this.rows().filter(a => a.assignedTo === this.auth.currentUser?.id); }
  all() { this.need(); return this.rows(); }
  assignedTo(uid: string) { this.need(); return this.rows().filter(a => a.assignedTo === uid).length; }
  /** Returns the new asset's id, so files can be attached to it. */
  add(tag: string, type: string, name: string, serial: string): string {
    this.need(); tag = tag.trim();
    if (!tag || !name.trim()) throw new Error('Enter an asset tag and a name.');
    if (this.rows().some(a => a.tag.toLowerCase() === tag.toLowerCase())) throw new Error('That asset tag already exists.');
    const id = this.store.id(); this.store.write('assets', [...this.rows(), { id, tag, type, name: name.trim(), serial: serial.trim(), status: 'Available' }]); this.audit.log('Asset added', `${tag} ${name.trim()}`);
    return id;
  }
  private fileKey(fid: string) { return `${this.auth.companyId}:asset-${fid}`; }
  async attach(id: string, file: File) {
    this.need(); if (!file.size) throw new Error(`${file.name} is empty.`);
    const fid = this.store.id(), key = this.fileKey(fid), by = this.auth.currentUser!.id;
    try { await tx('readwrite', s => s.put(file, key)); } catch { throw new Error(`${file.name} could not be saved. This browser may have no space left.`); }
    const a = this.rows().find(x => x.id === id);
    if (!a) { tx('readwrite', s => s.delete(key)).catch(() => {}); throw new Error('This asset no longer exists.'); }
    this.set(id, x => ({ ...x, files: [...(x.files ?? []), { id: fid, name: file.name, bytes: file.size, type: file.type, at: Date.now(), by }] })); this.audit.log('Asset file added', `${a.tag}: ${file.name}`);
  }
  /** For HR and admins, and for the person who has the asset now. */
  async file(id: string, fid: string): Promise<Blob | undefined> {
    const a = this.rows().find(x => x.id === id);
    if (!a?.files?.some(f => f.id === fid) || !this.auth.can('employees.manage') && a.assignedTo !== this.auth.currentUser?.id) throw new Error('You cannot open this file.');
    return tx<Blob | undefined>('readonly', s => s.get(this.fileKey(fid)));
  }
  detach(id: string, fid: string) {
    this.need(); const a = this.rows().find(x => x.id === id), f = a?.files?.find(x => x.id === fid); if (!a || !f) return;
    this.set(id, x => ({ ...x, files: x.files?.filter(y => y.id !== fid) })); tx('readwrite', s => s.delete(this.fileKey(fid))).catch(() => {}); this.audit.log('Asset file deleted', `${a.tag}: ${f.name}`);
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
