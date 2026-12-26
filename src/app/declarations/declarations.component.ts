import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../core/auth.service';
import { TenantService } from '../core/tenant.service';
import { ToastService } from '../core/toast.service';
import { TalentApi } from '../core/talent.service';

interface Decl { uid: string; fy: string; regime: 'Old' | 'New'; c80: number; rent: number; loan: number; nps: number; med: number; status: 'Draft' | 'Submitted' | 'Approved' | 'Returned'; note?: string; }
const CAPS: Record<string, [number, string]> = { c80: [150000, 'Section 80C'], loan: [200000, 'Home loan interest'], nps: [50000, 'NPS (80CCD 1B)'], med: [100000, 'Medical insurance'] };

@Component({ standalone: true, imports: [CommonModule, FormsModule], templateUrl: './declarations.component.html' })
export class DeclarationsComponent {
  private talent = inject(TalentApi); private auth = inject(AuthService); private tenant = inject(TenantService); private toast = inject(ToastService);
  fy = (() => { const d = new Date(), y = d.getMonth() >= 3 ? d.getFullYear() : d.getFullYear() - 1; return `${y}-${String(y + 1).slice(2)}`; })();
  review = this.auth.can('payroll.manage'); me = this.auth.currentUser!.id; tab = 'My declaration'; tabs = this.review ? ['My declaration', 'Review'] : ['My declaration'];
  fe: Record<string, string> = {}; note: Record<string, string> = {};
  f: Decl = { uid: this.me, fy: this.fy, regime: 'New', c80: 0, rent: 0, loan: 0, nps: 0, med: 0, status: 'Draft' };
  caps = CAPS; keys = Object.keys(CAPS);
  constructor() { void this.refresh(); }
  get all(): Decl[] { return (this.talent.declarations ?? []).map(d => this.map(d)); }
  get editable() { return this.f.status === 'Draft' || this.f.status === 'Returned'; }
  get queue() { return this.all.filter(d => d.fy === this.fy && d.status === 'Submitted'); }
  who(id: string) { return this.tenant.user(id)?.name ?? ''; }
  total(d: Decl) { return d.regime === 'Old' ? d.c80 + d.loan + d.nps + d.med : 0; }
  private map(d: any): Decl {
    return { uid: d.userId ?? d.uid, fy: d.fy, regime: d.regime, c80: d.c80 ?? 0, rent: d.rent ?? 0, loan: d.loan ?? 0, nps: d.nps ?? 0, med: d.med ?? 0, status: d.status, note: d.note };
  }
  private async refresh() {
    await this.talent.loadDeclarations();
    if (this.talent.declaration) this.f = this.map(this.talent.declaration);
  }
  async submit() {
    this.fe = {}; const f = this.f;
    for (const k of this.keys) { const v = +(f as any)[k]; if (!(v >= 0)) this.fe[k] = 'Enter 0 or more.'; else if (f.regime === 'Old' && v > CAPS[k][0]) this.fe[k] = `Maximum ₹${CAPS[k][0].toLocaleString('en-IN')}.`; }
    if (!(+f.rent >= 0)) this.fe['rent'] = 'Enter 0 or more.';
    if (Object.keys(this.fe).length) { this.toast.err('Please fix the highlighted fields.'); return; }
    try { await this.talent.submitDeclaration(f); await this.refresh(); this.toast.ok('Declaration submitted for review.'); }
    catch (e: any) { this.toast.err(e.message); }
  }
  async decide(d: Decl, status: 'Approved' | 'Returned') {
    const n = (this.note[d.uid] ?? '').trim();
    if (status === 'Returned' && !n) { this.toast.err('Add a note explaining what to correct.'); return; }
    try { await this.talent.decideDeclaration(d.uid, status === 'Approved', n); this.toast.ok(`Declaration ${status.toLowerCase()}.`); }
    catch (e: any) { this.toast.err(e.message); }
  }
}
