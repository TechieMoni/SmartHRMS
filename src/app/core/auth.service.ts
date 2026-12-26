import { Injectable, Injector, inject } from '@angular/core';
import { Observable, from, throwError } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';
import { TenantService } from './tenant.service';
import { ALWAYS, User } from './rbac';
import { ApiService } from './api.service';
import { SessionHydrate } from './session-hydrate';

export interface AuthUser { id: string; name: string; email: string; companyCode: string; role: string; initials: string; }

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly key = 'smart_hrms_session';
  private injector = inject(Injector);
  private api = inject(ApiService);
  private get tenant() { return this.injector.get(TenantService); }
  private get hydrate() { return this.injector.get(SessionHydrate); }
  private cached: AuthUser | null = null;
  private perms: string[] = [];
  private role = '';
  private superAdmin = false;
  private currentCompanyId = '';

  login(companyCode: string, email: string, password: string): Observable<AuthUser> {
    return from(this.api.post<any>('/auth/login', { companyCode, email, password })).pipe(
      switchMap(data => from(this.accept(data)).pipe(map(() => this.currentUser!))),
      catchError(err => throwError(() => new Error(this.api.message(err) || 'Company, email or password is incorrect, or the account is disabled.')))
    );
  }
  loginWithMicrosoft(): Observable<AuthUser> { return throwError(() => new Error('Microsoft sign-in is not set up yet.')); }

  establishSession(user: AuthUser) {
    const session = this.session;
    localStorage.setItem(this.key, JSON.stringify({ ...session, userId: user.id, companyId: this.currentCompanyId || session.companyId }));
    this.cached = user;
  }
  logout() {
    if (this.session.token) this.api.post('/auth/logout').catch(() => undefined);
    localStorage.removeItem(this.key);
    this.cached = null;
    this.perms = [];
  }

  async restore() {
    if (!this.session.token) return;
    try {
      const me = await this.api.get<any>('/auth/me');
      this.applyUser(me);
      await this.hydrate.run();
    } catch {
      this.logout();
    }
  }

  private async accept(data: any) {
    localStorage.setItem(this.key, JSON.stringify({
      userId: data.user.id,
      companyId: data.user.companyId,
      token: data.accessToken,
      refreshToken: data.refreshToken
    }));
    this.applyUser(data.user);
    await this.hydrate.run();
  }

  applyUser(u: any) {
    this.cached = { id: u.id, name: u.name, email: u.email, companyCode: u.companyCode, role: u.role, initials: u.initials };
    this.perms = u.permissions ?? [];
    this.role = u.roleId;
    this.superAdmin = u.roleId === 'super' || u.role === 'Super Admin';
    this.currentCompanyId = u.companyId;
    const session = this.session;
    localStorage.setItem(this.key, JSON.stringify({ ...session, userId: u.id, companyId: u.companyId, name: u.name }));
  }

  private get session(): { userId: string; companyId: string; token?: string; refreshToken?: string } {
    try { return JSON.parse(localStorage.getItem(this.key) ?? '{}'); } catch { return { userId: '', companyId: '' }; }
  }
  get currentUser(): AuthUser | null { return this.cached; }
  get isAuthenticated() { return !!this.cached && !!this.session.token; }
  get isSuper() { return this.superAdmin; }
  get companyId(): string { return this.currentCompanyId || this.session.companyId; }
  async switchCompany(id: string) {
    if (!this.isSuper) return;
    const data = await this.api.post<any>('/auth/switch-company', { companyId: id });
    await this.accept(data);
  }
  get permissions(): string[] { return this.perms; }
  can(key: string) { return !!this.cached && (ALWAYS.includes(key) || this.perms.includes(key)); }
  covers(permissions: string[] = []) { return permissions.every(p => this.can(p)); }
}
