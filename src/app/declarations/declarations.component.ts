import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuditService } from '../core/audit.service';
import { AuthService } from '../core/auth.service';
import { CompanyStore } from '../core/company-store';
import { NotificationService } from '../core/notification.service';
import { TenantService } from '../core/tenant.service';
import { ToastService } from '../core/toast.service';

interface Decl { uid: string; fy: string; regime: 'Old' | 'New'; c80: number; rent: number; loan: number; nps: number; med: number; status: 'Draft' | 'Submitted' | 'Approved' | 'Returned'; note?: string; }
const CAPS: Record<string, [number, string]> = { c80: [150000, 'Section 80C'], loan: [200000, 'Home loan interest'], nps: [50000, 'NPS (80CCD 1B)'], med: [100000, 'Medical insurance'] };

@Component({ standalone: true, imports: [CommonModule, FormsModule], templateUrl: './declarations.component.html' })
export class DeclarationsComponent {
  private store = inject(CompanyStore); private auth = inject(AuthService); private tenant = inject(TenantService); private toast = inject(ToastService); private notes = inject(NotificationService); private audit = inject(AuditService);
  fy = (() => { const d = new Date(), y = d.getMonth() >= 3 ? d.getFullYear() : d.getFullYear() - 1; return `${y}-${String(y + 1).slice(2)}`; })();
  review = this.auth.can('payroll.manage'); me = this.auth.currentUser!.id; tab = 'My declaration'; tabs = this.review ? ['My declaration', 'Review'] : ['My declaration'];
  all: Decl[] = this.store.read<Decl[]>('decl', []); fe: Record<string, string> = {}; note: Record<string, string> = {};
  f: Decl = { ...(this.all.find(d => d.uid === this.me && d.fy === this.fy) ?? { uid: this.me, fy: this.fy, regime: 'New', c80: 0, rent: 0, loan: 0, nps: 0, med: 0, status: 'Draft' }) } as Decl;
  caps = CAPS; keys = Object.keys(CAPS);
  get editable() { return this.f.status === 'Draft' || this.f.status === 'Returned'; }
  get queue() { return this.all.filter(d => d.fy === this.fy && d.status === 'Submitted'); }
  who(id: string) { return this.tenant.user(id)?.name ?? ''; }
  total(d: Decl) { return d.regime === 'Old' ? d.c80 + d.loan + d.nps + d.med : 0; }
  private put(d: Decl) { this.all = [...this.all.filter(x => !(x.uid === d.uid && x.fy === d.fy)), d]; this.store.write('decl', this.all); }
  submit() {
    this.fe = {}; const f = this.f;
    for (const k of this.keys) { const v = +(f as any)[k]; if (!(v >= 0)) this.fe[k] = 'Enter 0 or more.'; else if (f.regime === 'Old' && v > CAPS[k][0]) this.fe[k] = `Maximum ₹${CAPS[k][0].toLocaleString('en-IN')}.`; }
    if (!(+f.rent >= 0)) this.fe['rent'] = 'Enter 0 or more.';
    if (Object.keys(this.fe).length) { this.toast.err('Please fix the highlighted fields.'); return; }
    this.f = { ...f, status: 'Submitted', note: undefined }; this.put(this.f);
    this.tenant.users(this.auth.companyId).filter(u => u.active && u.id !== this.me && ['admin', 'hr'].includes(u.roleId)).forEach(u => this.notes.push(u.id, `${this.auth.currentUser?.name} submitted a tax declaration.`, '/declarations'));
    this.toast.ok('Declaration submitted for review.');
  }
  decide(d: Decl, status: 'Approved' | 'Returned') {
    const n = (this.note[d.uid] ?? '').trim();
    if (status === 'Returned' && !n) { this.toast.err('Add a note explaining what to correct.'); return; }
    this.put({ ...d, status, note: n || undefined }); this.notes.push(d.uid, `Your tax declaration was ${status.toLowerCase()}.`, '/declarations');
    this.audit.log(`Tax declaration ${status.toLowerCase()}`, this.who(d.uid)); this.toast.ok(`Declaration ${status.toLowerCase()}.`);
  }
}
