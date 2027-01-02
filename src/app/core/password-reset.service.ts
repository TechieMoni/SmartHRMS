import { Injectable, inject } from '@angular/core';
import { AuthService } from './auth.service';
import { User } from './rbac';
import { TenantService } from './tenant.service';

interface Pending { userId: string; hash: string; expires: number; }
const KEY = 'smart_hrms_password_resets', MINUTES = 30;

/**
 * Password reset links. Nothing sends them yet: "Forgot password?" only shows a message.
 * To add email later, call createLink() and email the result. On a live site a server must create, check and send the link.
 */
@Injectable({ providedIn: 'root' })
export class PasswordResetService {
  private tenant = inject(TenantService); private auth = inject(AuthService);

  /** A one-time link for an active account, or undefined. Do not tell the visitor which, or they could test for accounts. */
  async createLink(companyCode: string, email: string): Promise<{ to: string; name: string; path: string } | undefined> {
    const user = this.tenant.account(companyCode, email); if (!user) return undefined;
    const token = this.newToken(), entry: Pending = { userId: user.id, hash: await this.hash(token), expires: Date.now() + MINUTES * 60000 };
    this.save([...this.pending().filter(p => p.userId !== user.id), entry]); // A new link replaces the old one
    return { to: user.email, name: user.name, path: '/reset-password#token=' + token };
  }

  /** The account a link belongs to, or undefined when it is wrong, used or too old. */
  async check(token: string): Promise<{ user: User; companyCode: string; companyName: string } | undefined> {
    if (!/^[A-Za-z0-9_-]{43}$/.test(token)) return undefined;
    const hash = await this.hash(token), entry = this.pending().find(p => p.hash === hash), user = entry && this.tenant.user(entry.userId);
    const company = this.tenant.companies.find(c => c.id === user?.companyId);
    if (!user?.active || (user.companyId && !company?.active)) return undefined;
    return { user, companyCode: company?.code ?? 'platform', companyName: company?.name ?? 'Platform' };
  }
  async reset(token: string, next: string): Promise<void> {
    const found = await this.check(token); if (!found) throw new Error('This link has expired or was already used.');
    this.tenant.replaceForgottenPassword(found.user.id, next);
    this.save(this.pending().filter(p => p.userId !== found.user.id));
    this.auth.logout();
  }

  private newToken() { return btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(32)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, ''); }
  /** Only a hash is stored, so the saved data cannot be turned back into a link. */
  private async hash(token: string) { return [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(token)))].map(b => b.toString(16).padStart(2, '0')).join(''); }
  private pending(): Pending[] { try { return (JSON.parse(localStorage.getItem(KEY) ?? '[]') as Pending[]).filter(p => p.expires > Date.now()); } catch { return []; } }
  private save(list: Pending[]) { localStorage.setItem(KEY, JSON.stringify(list)); }
}
