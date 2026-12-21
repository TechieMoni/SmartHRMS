import { Injectable, inject } from '@angular/core';
import { Observable, delay, of, throwError } from 'rxjs';
import { TenantService } from './tenant.service';
import { ALWAYS, User } from './rbac';

export interface AuthUser { id: string; name: string; email: string; companyCode: string; role: string; initials: string; }

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly key = 'smart_hrms_session';
  private tenant = inject(TenantService);

  login(companyCode: string, email: string, password: string): Observable<AuthUser> {
    const u = this.tenant.find(companyCode, email, password);
    return u ? of(this.toAuth(u, companyCode.trim().toLowerCase())).pipe(delay(400))
      : throwError(() => new Error('Company, email or password is incorrect, or the account is disabled.'));
  }
  loginWithMicrosoft(): Observable<AuthUser> { return throwError(() => new Error('Microsoft sign-in is not set up yet.')); }

  establishSession(user: AuthUser) {
    const companyId = this.tenant.user(user.id)?.companyId ?? this.tenant.companies[0]?.id;
    localStorage.setItem(this.key, JSON.stringify({ userId: user.id, companyId, token: 'mock-jwt-token' }));
  }
  logout() { localStorage.removeItem(this.key); }

  /** Read from the store every time, so disabling a user or company takes effect. */
  private get account(): User | undefined {
    const u = this.tenant.user(this.session.userId);
    if (!u?.active) return undefined;
    return u.companyId && !this.tenant.companies.find(c => c.id === u.companyId)?.active ? undefined : u;
  }
  private get session(): { userId: string; companyId: string } {
    try { return JSON.parse(localStorage.getItem(this.key) ?? '{}'); } catch { return { userId: '', companyId: '' }; }
  }
  get currentUser(): AuthUser | null {
    const u = this.account;
    return u ? this.toAuth(u, this.tenant.companies.find(c => c.id === u.companyId)?.code ?? 'platform') : null;
  }
  get isAuthenticated() { return !!this.account; }
  get isSuper() { return this.account?.roleId === 'super'; }
  /** Company being worked in. Only Super Admin can switch. */
  get companyId(): string { return this.account?.companyId ?? this.session.companyId; }
  switchCompany(id: string) {
    if (this.isSuper) localStorage.setItem(this.key, JSON.stringify({ ...this.session, companyId: id }));
  }
  get permissions(): string[] { return this.tenant.role(this.account?.roleId ?? '')?.permissions ?? []; }
  can(key: string) { return !!this.account && (ALWAYS.includes(key) || this.permissions.includes(key)); }
  /** Nobody can grant or manage more access than they hold. */
  covers(permissions: string[] = []) { return permissions.every(p => this.can(p)); }

  private toAuth(u: User, companyCode: string): AuthUser {
    return { id: u.id, name: u.name, email: u.email, companyCode, role: this.tenant.role(u.roleId)?.name ?? '',
      initials: u.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() };
  }
}
