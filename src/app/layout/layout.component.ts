import { Component, HostListener, OnDestroy, inject } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { AuthService } from '../core/auth.service';
import { ChatService } from '../core/chat.service';
import { MetricsService } from '../core/metrics.service';
import { Note, NotificationService } from '../core/notification.service';
import { Hit, SearchService } from '../core/search.service';
import { ThemeService } from '../core/theme.service';
import { TenantService } from '../core/tenant.service';
import { ToastService } from '../core/toast.service';
import { MENU } from '../core/rbac';

interface NavItem { label: string; icon: string; link?: string; badge?: string; group: string; }

@Component({ selector: 'app-layout', templateUrl: './layout.component.html' })
export class LayoutComponent implements OnDestroy {
  auth = inject(AuthService); tenant = inject(TenantService); toast = inject(ToastService); theme = inject(ThemeService); private metrics = inject(MetricsService); private chat = inject(ChatService); private notes = inject(NotificationService); private searcher = inject(SearchService);
  private router = inject(Router);
  drawerOpen = false;
  user = this.auth.currentUser;
  /** Read each time, so a new profile photo shows at once. */
  get photo() { return this.auth.currentUser?.photo; }
  nav: NavItem[] = MENU.filter(m => this.auth.can(m.key)).map(m => ({ ...m, link: '/' + m.key }));
  collapsed: Record<string, boolean> = (() => { try { return JSON.parse(localStorage.getItem('smart_hrms_nav') ?? '{}'); } catch { return {}; } })();
  toggle(g: string) { this.collapsed = { ...this.collapsed, [g]: !this.collapsed[g] }; localStorage.setItem('smart_hrms_nav', JSON.stringify(this.collapsed)); }
  q = ''; hits: Hit[] = []; active = 0; searchOpen = false; bellOpen = false; unread = 0; recent: Note[] = [];
  onSearch(v: string) { this.q = v; this.hits = this.searcher.run(v); this.active = 0; this.searchOpen = !!v.trim(); this.bellOpen = false; }
  onKey(e: KeyboardEvent) {
    if (e.key === 'ArrowDown') { e.preventDefault(); this.active = Math.min(this.hits.length - 1, this.active + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); this.active = Math.max(0, this.active - 1); }
    else if (e.key === 'Enter' && this.hits[this.active]) { e.preventDefault(); this.go(this.hits[this.active]); }
    else if (e.key === 'Escape') { this.closeAll(); (e.target as HTMLElement).blur(); }
  }
  go(h: Hit) { this.closeAll(); this.q = ''; this.hits = []; void this.router.navigate([h.link], { queryParams: h.q }); }
  toggleBell() { this.bellOpen = !this.bellOpen; this.searchOpen = false; this.refreshNotes(); }
  private refreshNotes() { this.unread = this.notes.unread(); this.recent = this.notes.mine().slice(0, 6); }
  openNote(n: Note) { this.notes.markRead(n.id); this.bellOpen = false; this.refreshNotes(); void this.router.navigateByUrl(n.link); }
  readAll() { this.notes.markRead(); this.refreshNotes(); }
  @HostListener('document:click') closeAll() { this.searchOpen = false; this.bellOpen = false; }
  @HostListener('document:keydown', ['$event']) shortcut(e: KeyboardEvent) {
    const t = e.target as HTMLElement, typing = ['INPUT', 'TEXTAREA', 'SELECT'].includes(t?.tagName) || t?.isContentEditable;
    if ((e.key === '/' && !typing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) { e.preventDefault(); document.getElementById('global-search')?.focus(); }
    if (e.key === 'Escape') this.closeAll();
  }
  private timer = setInterval(() => this.badges(), 3000);
  private sub = this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe(() => this.badges());
  private noteSub = this.notes.changed.subscribe(() => { this.refreshNotes(); this.nav.filter(n => n.link === '/notifications').forEach(n => n.badge = this.unread ? String(this.unread) : undefined); });
  constructor() { this.badges(); }
  /** Counts come from MetricsService, the same source as the Dashboard and Analytics. */
  private badges() {
    const c: Record<string, number> = { chat: this.chat.unread(), approvals: this.metrics.approvalsPending(), notifications: this.metrics.unread(), helpdesk: this.metrics.openTickets() };
    this.refreshNotes();
    this.nav.forEach(n => { const v = c[(n.link ?? '').slice(1)]; n.badge = v ? String(v) : undefined; });
  }
  ngOnDestroy() { window.removeEventListener('beforeinstallprompt', this.onInstall); clearInterval(this.timer); this.sub.unsubscribe(); this.noteSub.unsubscribe(); }
  installEvt: any = null;
  private onInstall = (e: Event) => { e.preventDefault(); this.installEvt = e; };
  private hook = window.addEventListener('beforeinstallprompt', this.onInstall);
  async install() { if (!this.installEvt) return; await this.installEvt.prompt(); this.installEvt = null; }
  /** The Companies screen always lists every company, so choosing one there has no effect. */
  get picksCompany() { return this.auth.isSuper && !this.router.url.startsWith('/companies'); }
  switchCompany(id: string) { this.auth.switchCompany(id); location.reload(); }
  logout() { this.auth.logout(); void this.router.navigate(['/auth']); }
}
