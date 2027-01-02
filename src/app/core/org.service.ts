import { Injectable, inject } from '@angular/core';
import { AuditService } from './audit.service';
import { AuthService } from './auth.service';
import { CompanyStore } from './company-store';

export interface Dept { name: string; headId?: string; desc?: string; }

@Injectable({ providedIn: 'root' })
export class OrgService {
  private store = inject(CompanyStore); private auth = inject(AuthService); private audit = inject(AuditService);
  depts() { return this.store.read<Dept[]>('depts', []); }
  desigs() { return this.store.read<string[]>('desigs', []); }
  private need() { if (!this.auth.can('employees.manage')) throw new Error('Your role does not allow this.'); }
  /** New departments and titles typed elsewhere are added to the master lists automatically. */
  ensure(dept?: string, title?: string) {
    const d = dept?.trim(), t = title?.trim();
    if (d && !this.depts().some(x => x.name.toLowerCase() === d.toLowerCase())) this.store.write('depts', [...this.depts(), { name: d }]);
    if (t && !this.desigs().some(x => x.toLowerCase() === t.toLowerCase())) this.store.write('desigs', [...this.desigs(), t]);
  }
  addDept(name: string) { this.need(); const n = name.trim(); if (!n) throw new Error('Enter a department name.'); if (this.depts().some(d => d.name.toLowerCase() === n.toLowerCase())) throw new Error('That department already exists.'); this.ensure(n); this.audit.log('Department added', n); }
  addDesig(name: string) { this.need(); const n = name.trim(); if (!n) throw new Error('Enter a designation.'); if (this.desigs().some(d => d.toLowerCase() === n.toLowerCase())) throw new Error('That designation already exists.'); this.ensure(undefined, n); this.audit.log('Designation added', n); }
  replaceDept(old: string, d: Dept) { this.need(); this.store.write('depts', this.depts().map(x => x.name === old ? d : x)); }
  replaceDesig(old: string, name: string) { this.need(); this.store.write('desigs', this.desigs().map(x => x === old ? name : x)); }
  setHead(name: string, headId: string) { this.need(); this.store.write('depts', this.depts().map(d => d.name === name ? { ...d, headId: headId || undefined } : d)); this.audit.log('Department head set', name); }
  removeDept(name: string, used: number) { this.need(); if (used) throw new Error(`${used} people are in ${name}. Move them first.`); this.store.write('depts', this.depts().filter(d => d.name !== name)); this.audit.log('Department removed', name); }
  removeDesig(name: string, used: number) { this.need(); if (used) throw new Error(`${used} people hold ${name}. Move them first.`); this.store.write('desigs', this.desigs().filter(d => d !== name)); this.audit.log('Designation removed', name); }
}
