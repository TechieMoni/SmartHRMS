import { Component, OnDestroy, inject } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { AuthService } from '../core/auth.service';
import { MetricsService } from '../core/metrics.service';
import { TenantService } from '../core/tenant.service';
import { ToastService } from '../core/toast.service';
import { MENU } from '../core/rbac';

interface NavItem { label: string; icon: string; link?: string; badge?: string; group: string; }

@Component({ selector: 'app-layout', templateUrl: './layout.component.html' })
export class LayoutComponent implements OnDestroy {
  auth = inject(AuthService); tenant = inject(TenantService); toast = inject(ToastService); private metrics = inject(MetricsService);
  private router = inject(Router);
  drawerOpen = false;
  user = this.auth.currentUser;
  nav: NavItem[] = MENU.filter(m => this.auth.can(m.key)).map(m => ({ ...m, link: '/' + m.key }));
  collapsed: Record<string, boolean> = (() => { try { return JSON.parse(localStorage.getItem('smart_hrms_nav') ?? '{}'); } catch { return {}; } })();
  toggle(g: string) { this.collapsed = { ...this.collapsed, [g]: !this.collapsed[g] }; localStorage.setItem('smart_hrms_nav', JSON.stringify(this.collapsed)); }
  private timer = setInterval(() => this.badges(), 3000);
  private sub = this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe(() => this.badges());
  constructor() { this.badges(); }
  /** Counts come from MetricsService, the same source as the Dashboard and Analytics. */
  private badges() {
    const c: Record<string, number> = { approvals: this.metrics.approvalsPending(), notifications: this.metrics.unread(), helpdesk: this.metrics.openTickets() };
    this.nav.forEach(n => { const v = c[(n.link ?? '').slice(1)]; n.badge = v ? String(v) : undefined; });
  }
  ngOnDestroy() { window.removeEventListener('beforeinstallprompt', this.onInstall); clearInterval(this.timer); this.sub.unsubscribe(); }
  installEvt: any = null;
  private onInstall = (e: Event) => { e.preventDefault(); this.installEvt = e; };
  private hook = window.addEventListener('beforeinstallprompt', this.onInstall);
  async install() { if (!this.installEvt) return; await this.installEvt.prompt(); this.installEvt = null; }
  async switchCompany(id: string) { await this.auth.switchCompany(id); location.reload(); }
  logout() { this.auth.logout(); void this.router.navigate(['/auth']); }
}
