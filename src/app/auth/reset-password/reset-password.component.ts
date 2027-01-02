import { Component, HostListener, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { BrandLogoComponent } from '../../core/brand-logo.component';
import { PasswordResetService } from '../../core/password-reset.service';

/** Opened from a reset link: /reset-password#token=... */
@Component({ standalone: true, imports: [CommonModule, FormsModule, BrandLogoComponent], templateUrl: './reset-password.component.html' })
export class ResetPasswordComponent implements OnInit {
  private resets = inject(PasswordResetService); private router = inject(Router);
  private token = '';
  state: 'checking' | 'form' | 'invalid' | 'done' = 'checking';
  email = ''; companyCode = ''; companyName = '';
  password = ''; again = ''; show = false; saving = false; error = '';

  ngOnInit() { void this.open(); }
  /** Another link opened in the same tab only changes the part after "#". */
  @HostListener('window:hashchange') async open() {
    this.token = new URLSearchParams(location.hash.slice(1)).get('token') ?? '';
    const found = await this.resets.check(this.token).catch(() => undefined);
    this.password = this.again = this.error = '';
    if (!found) { this.state = 'invalid'; return; }
    this.email = found.user.email; this.companyCode = found.companyCode; this.companyName = found.companyName; this.state = 'form';
  }

  get rules() {
    const p = this.password;
    return [{ text: 'At least 8 characters', ok: p.length >= 8 }, { text: 'A letter and a number', ok: /\p{L}/u.test(p) && /\d/.test(p) }, { text: 'Both passwords match', ok: !!p && p === this.again }];
  }
  get ready() { return this.rules.every(r => r.ok); }

  async save() {
    if (!this.ready || this.saving) return;
    this.saving = true; this.error = '';
    try {
      await this.resets.reset(this.token, this.password);
      this.password = this.again = this.token = ''; this.state = 'done';
      history.replaceState(history.state, '', location.pathname); // Take the used token out of the address bar
    } catch (e: any) { this.error = e.message; } finally { this.saving = false; }
  }
  signIn() { void this.router.navigate(['/auth'], { state: { companyCode: this.companyCode, email: this.email } }); }
}
