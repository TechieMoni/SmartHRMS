import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../core/auth.service';
import { ASSET_TYPES, Asset, AssetService } from '../core/asset.service';
import { TenantService } from '../core/tenant.service';
import { ToastService } from '../core/toast.service';

@Component({ standalone: true, imports: [CommonModule, FormsModule], templateUrl: './assets.component.html' })
export class AssetsComponent {
  private svc = inject(AssetService); private toast = inject(ToastService); private tenant = inject(TenantService); auth = inject(AuthService);
  types = ASSET_TYPES; manage = this.auth.can('employees.manage'); tab = this.manage ? 'Register' : 'My assets'; tabs = this.manage ? ['Register', 'My assets'] : ['My assets'];
  open = false; error = ''; fe: Record<string, string> = {}; f = { tag: '', type: 'Laptop', name: '', serial: '' }; q = '';
  people = this.manage ? this.tenant.users(this.auth.companyId).filter(u => u.active) : [];
  mine = this.svc.mine(); all: Asset[] = this.manage ? this.svc.all() : [];
  pick: Record<string, string> = {};
  constructor() { this.build(); }
  sel = 'All'; cards: { label: string; count: number; key: string; tone: string }[] = [];
  get shown() { return this.all.filter(a => (this.sel === 'All' || a.status === this.sel) && (a.tag + a.name + a.serial).toLowerCase().includes(this.q.toLowerCase())); }
  get shownMine() { return this.mine.filter(a => this.sel === 'All' || a.type === this.sel); }
  pickCard(key: string) { this.sel = this.sel === key && key !== 'All' ? 'All' : key; this.tab = this.manage ? 'Register' : 'My assets'; }
  private build() {
    const tone = ['bg-brand text-white', 'bg-mint text-ink', 'bg-sun text-ink', 'bg-white text-ink border border-ink/10'], c = (s: string) => this.all.filter(a => a.status === s).length;
    this.cards = this.manage
      ? [{ label: 'Total assets', count: this.all.length, key: 'All', tone: tone[0] }, { label: 'Assigned', count: c('Assigned'), key: 'Assigned', tone: tone[1] }, { label: 'Available', count: c('Available'), key: 'Available', tone: tone[2] }, { label: 'Retired', count: c('Retired'), key: 'Retired', tone: tone[3] }]
      : [{ label: 'My assets', count: this.mine.length, key: 'All', tone: tone[0] }, ...[...new Set(this.mine.map(a => a.type))].slice(0, 3).map((t, i) => ({ label: t + 's', count: this.mine.filter(a => a.type === t).length, key: t, tone: tone[i + 1] }))];
  }
  who(id?: string) { return this.tenant.user(id ?? '')?.name ?? ''; }
  private refresh() { this.mine = this.svc.mine(); this.all = this.manage ? this.svc.all() : []; this.build(); }
  private async act(fn: () => void | Promise<void>, ok: string) { try { await fn(); this.toast.ok(ok); } catch (e: any) { this.toast.err(e.message); } this.refresh(); }
  async add() {
    this.fe = {}; this.error = '';
    if (!this.f.tag.trim()) this.fe['tag'] = 'Enter the asset tag.'; if (!this.f.name.trim()) this.fe['name'] = 'Enter the asset name.';
    if (Object.keys(this.fe).length) { this.error = 'Please fix the highlighted fields.'; return; }
    try { await this.svc.add(this.f.tag, this.f.type, this.f.name, this.f.serial); this.open = false; this.f = { tag: '', type: 'Laptop', name: '', serial: '' }; this.toast.ok('Asset added.'); this.refresh(); }
    catch (e: any) { if (/tag/i.test(e.message)) this.fe['tag'] = e.message; else this.error = e.message; }
  }
  assign(a: Asset) { if (!this.pick[a.id]) { this.toast.err('Choose an employee first.'); return; } this.act(() => this.svc.assign(a.id, this.pick[a.id]), 'Asset assigned.'); }
  giveBack(a: Asset) { this.act(() => this.svc.giveBack(a.id), 'Asset returned to stock.'); }
  retire(a: Asset) { this.act(() => this.svc.retire(a.id), 'Asset retired.'); }
}
