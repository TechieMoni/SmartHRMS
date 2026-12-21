import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../core/auth.service';
import { TenantService } from '../core/tenant.service';
import { MENU } from '../core/rbac';

interface NavItem { label: string; icon: string; link?: string; badge?: string; }

@Component({ selector: 'app-layout', templateUrl: './layout.component.html' })
export class LayoutComponent {
  auth = inject(AuthService); tenant = inject(TenantService);
  private router = inject(Router);
  drawerOpen = false;
  user = this.auth.currentUser;
  nav: NavItem[] = MENU.filter(m => this.auth.can(m.key)).map(m => ({ ...m, link: '/' + m.key }));
  switchCompany(id: string) { this.auth.switchCompany(id); location.reload(); }
  logout() { this.auth.logout(); void this.router.navigate(['/auth']); }
}
