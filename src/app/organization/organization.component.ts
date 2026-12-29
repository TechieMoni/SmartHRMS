import { ActivatedRoute } from '@angular/router';
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../core/auth.service';
import { OrgService } from '../core/org.service';
import { TenantService } from '../core/tenant.service';
import { ToastService } from '../core/toast.service';
import { User } from '../core/rbac';

interface Node { user: User; role: string; kids: Node[]; }
const CHIPS = ['bg-brand-soft text-brand', 'bg-mint/30 text-ink', 'bg-sun/45 text-ink', 'bg-rose/20 text-rose'];
const BARS = ['bg-brand', 'bg-mint', 'bg-sun', 'bg-rose'];

@Component({
  standalone: true, imports: [CommonModule, FormsModule], templateUrl: './organization.component.html',
  styles: [`.tree ul{display:flex;justify-content:center;padding-top:22px;position:relative}
    .tree li{list-style:none;text-align:center;position:relative;padding:22px 8px 0}
    .tree li::before,.tree li::after{content:'';position:absolute;top:0;right:50%;border-top:2px solid var(--tree-line, rgba(88,61,230,.2));width:50%;height:22px}
    .tree li::after{right:auto;left:50%;border-left:2px solid var(--tree-line, rgba(88,61,230,.2))}
    .tree li:only-child::before,.tree li:only-child::after{display:none}.tree li:only-child{padding-top:0}
    .tree li:first-child::before,.tree li:last-child::after{border:0 none}
    .tree li:last-child::before{border-right:2px solid var(--tree-line, rgba(88,61,230,.2));border-radius:0 12px 0 0}.tree li:first-child::after{border-radius:12px 0 0 0}
    .tree ul ul::before{content:'';position:absolute;top:0;left:50%;border-left:2px solid var(--tree-line, rgba(88,61,230,.2));height:22px}
    .tree>ul{padding-top:0}.tree>ul>li{padding-top:0}.tree>ul>li::before,.tree>ul>li::after{display:none}`]
})
export class OrganizationComponent {
  private org = inject(OrgService); private tenant = inject(TenantService); private auth = inject(AuthService); private toast = inject(ToastService);
  tab = 'Org chart'; tabs = ['Org chart', 'Departments', 'Designations']; nd = ''; ng = ''; error = ''; zoom = 1; collapsed: Record<string, boolean> = {}; opened: Record<string, boolean> = {}; q = inject(ActivatedRoute).snapshot.queryParamMap.get('q') ?? '';
  people = this.tenant.users(this.auth.companyId).filter(u => u.active);
  get canEdit() { return this.auth.can('employees.manage'); }
  depts = this.org.depts(); desigs = this.org.desigs();
  tree = this.build();
  private build(): Node[] {
    const ids = new Set(this.people.map(p => p.id)), mk = (u: User): Node => ({ user: u, role: u.title || this.tenant.role(u.roleId)?.name || '', kids: this.people.filter(c => c.managerId === u.id).map(mk) });
    return this.people.filter(p => !p.managerId || !ids.has(p.managerId)).map(mk);
  }
  get managers() { return this.people.filter(p => this.people.some(c => c.managerId === p.id)).length; }
  get unassigned() { return this.people.filter(p => !p.dept).length; }
  chip(d?: string) { return d ? CHIPS[[...d].reduce((n, c) => n + c.charCodeAt(0), 0) % 4] : 'bg-paper text-ink/50'; }
  bar(i: number) { return BARS[i % 4]; }
  members(kind: 'dept' | 'title', v?: string) { return this.people.filter(p => (kind === 'dept' ? p.dept : p.title) === v); }
  none() { return this.people.filter(p => !p.dept); }
  head(id?: string) { return this.tenant.user(id ?? '')?.name ?? ''; }
  match(u: User) { return !!this.q && u.name.toLowerCase().includes(this.q.toLowerCase()); }
  private async act(fn: () => void | Promise<void>, ok: string) { this.error = ''; try { await fn(); this.toast.ok(ok); } catch (e: any) { this.error = e.message; this.toast.err(e.message); } this.depts = this.org.depts(); this.desigs = this.org.desigs(); }
  // ----- edit drawer (rename, head, members)
  drawer: { kind: 'dept' | 'title'; old: string } | null = null; ef = { name: '', headId: '', desc: '' }; ee = ''; addPick = ''; adding = false; mode = '' as '' | 'dept' | 'title'; sq = '';
  get dq() { return this.depts.filter(d => d.name.toLowerCase().includes(this.sq.toLowerCase())); }
  get tq() { return this.desigs.filter(d => d.toLowerCase().includes(this.sq.toLowerCase())); }
  get dmembers() { return this.drawer ? this.members(this.drawer.kind, this.drawer.old) : []; }
  get dcandidates() { return this.drawer ? this.people.filter(p => (this.drawer!.kind === 'dept' ? p.dept : p.title) !== this.drawer!.old) : []; }
  edit(kind: 'dept' | 'title', name: string) { const d = this.depts.find(x => x.name === name); this.drawer = { kind, old: name }; this.ef = { name, headId: d?.headId ?? '', desc: d?.desc ?? '' }; this.ee = ''; this.addPick = ''; }
  newItem(kind: 'dept' | 'title') { this.mode = kind; this.nd = this.ng = ''; this.error = ''; }
  async saveEdit() {
    if (!this.drawer) return; this.ee = '';
    try { this.drawer.kind === 'dept' ? await this.tenant.saveDept(this.drawer.old, this.ef) : await this.tenant.saveDesig(this.drawer.old, this.ef.name); const n = this.ef.name.trim(); this.refreshAll(); this.drawer = { ...this.drawer, old: n }; this.toast.ok('Saved.'); }
    catch (e: any) { this.ee = e.message; }
  }
  async addMember() {
    if (!this.drawer || !this.addPick) { this.ee = 'Choose a person to add.'; return; }
    this.ee = ''; try { await this.tenant.updateEmployee(this.addPick, this.drawer.kind === 'dept' ? { dept: this.drawer.old } : { title: this.drawer.old }); this.addPick = ''; this.refreshAll(); this.toast.ok('Person added.'); } catch (e: any) { this.ee = e.message; }
  }
  async removeMember(uid: string) {
    if (!this.drawer) return; this.ee = '';
    try { await this.tenant.updateEmployee(uid, this.drawer.kind === 'dept' ? { dept: '' } : { title: '' }); this.refreshAll(); this.toast.ok('Person removed.'); } catch (e: any) { this.ee = e.message; }
  }
  private refreshAll() { this.people = this.tenant.users(this.auth.companyId).filter(u => u.active); this.depts = this.org.depts(); this.desigs = this.org.desigs(); this.tree = this.build(); }
  addDept() { this.act(async () => { await this.org.addDept(this.nd); this.nd = ''; this.mode = ''; }, 'Department added.'); }
  addDesig() { this.act(async () => { await this.org.addDesig(this.ng); this.ng = ''; this.mode = ''; }, 'Designation added.'); }
  setHead(n: string, id: string) { this.act(() => this.org.setHead(n, id), 'Department head updated.'); }
  rmDept(n: string) { this.act(() => this.org.removeDept(n, this.members('dept', n).length), 'Department removed.'); }
  rmDesig(n: string) { this.act(() => this.org.removeDesig(n, this.members('title', n).length), 'Designation removed.'); }
  flip(id: string) { this.collapsed = { ...this.collapsed, [id]: !this.collapsed[id] }; }
  all(open: boolean) { const c: Record<string, boolean> = {}; if (!open) this.people.forEach(p => { if (this.people.some(k => k.managerId === p.id)) c[p.id] = true; }); this.collapsed = c; }
  zoomBy(n: number) { this.zoom = Math.min(1.4, Math.max(0.5, Math.round((this.zoom + n) * 10) / 10)); }
  toggle(k: string) { this.opened = { ...this.opened, [k]: !this.opened[k] }; }
}
