import { Injectable, inject } from '@angular/core';
import { AuditService } from './audit.service';
import { AuthService } from './auth.service';
import { ApiService } from './api.service';

export interface Dept { id?: string; name: string; headId?: string; desc?: string; }

@Injectable({ providedIn: 'root' })
export class OrgService {
  private api = inject(ApiService); private auth = inject(AuthService); private audit = inject(AuditService);
  private deptCache: Dept[] = [];
  private desigCache: string[] = [];
  depts() { return this.deptCache; }
  desigs() { return this.desigCache; }
  private need() { if (!this.auth.can('employees.manage')) throw new Error('Your role does not allow this.'); }
  async hydrate() {
    const [depts, desigs] = await Promise.all([
      this.api.get<any[]>('/departments').catch(() => []),
      this.api.get<any[]>('/designations').catch(() => [])
    ]);
    this.deptCache = (depts ?? []).map(d => ({ id: d.id, name: d.name, headId: d.headUserId }));
    this.desigCache = (desigs ?? []).map(d => d.name);
  }
  ensure(dept?: string, title?: string) {
    const d = dept?.trim(), t = title?.trim();
    if (d && !this.depts().some(x => x.name.toLowerCase() === d.toLowerCase())) void this.api.post('/departments', { name: d }).then(() => this.hydrate());
    if (t && !this.desigs().some(x => x.toLowerCase() === t.toLowerCase())) void this.api.post('/designations', { name: t }).then(() => this.hydrate());
  }
  async addDept(name: string) { this.need(); await this.api.post('/departments', { name }); await this.hydrate(); this.audit.log('Department added', name); }
  async addDesig(name: string) { this.need(); await this.api.post('/designations', { name }); await this.hydrate(); this.audit.log('Designation added', name); }
  async setHead(name: string, headId: string) {
    this.need();
    const d = this.depts().find(x => x.name === name);
    if (d?.id) await this.api.patch(`/departments/${d.id}/head`, { headUserId: headId });
    await this.hydrate();
  }
  async removeDept(name: string, used: number) {
    this.need(); if (used) throw new Error(`${used} people are in ${name}. Move them first.`);
    const d = this.depts().find(x => x.name === name);
    if (d?.id) await this.api.delete(`/departments/${d.id}`);
    await this.hydrate();
  }
  async removeDesig(name: string, used: number) {
    this.need(); if (used) throw new Error(`${used} people hold ${name}. Move them first.`);
    const list = await this.api.get<any[]>('/designations');
    const d = list.find(x => x.name === name);
    if (d) await this.api.delete(`/designations/${d.id}`);
    await this.hydrate();
  }
}
