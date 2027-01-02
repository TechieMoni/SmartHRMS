import { Component, HostListener, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../../core/auth.service';

@Component({ selector: 'app-login', templateUrl: './login.component.html' })
export class LoginComponent implements OnInit {
  show = false;
  loading = false;
  error = '';
  forgotModal = false;
  forgotEmail = '';
  forgotError = '';
  forgotSent = false;

  form = this.fb.nonNullable.group({
    companyCode: ['', [Validators.required, Validators.pattern(/^[a-zA-Z0-9-]+$/)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
    remember: [true]
  });

  constructor(private fb: FormBuilder, private router: Router, private auth: AuthService) {}

  ngOnInit(): void {
    this.form.reset({ companyCode: '', email: '', password: '', remember: false });
    const remembered = localStorage.getItem('smart_hrms_remembered_login');
    if (remembered) {
      try {
        const value = JSON.parse(remembered);
        this.form.patchValue({ companyCode: value.companyCode || '', email: value.email || '', remember: true });
      } catch {}
    }
    // Coming back from the reset page
    const from = history.state ?? {};
    if (from.email) this.form.patchValue({ companyCode: from.companyCode, email: from.email });
  }

  demo = [
    ['Super Admin', 'platform', 'super@smarthrms.com', 'Super@123'],
    ['Company Admin', 'acme-india', 'admin@acme.com', 'Admin@123'],
    ['HR Manager', 'acme-india', 'hr@acme.com', 'Hr@12345'],
    ['Manager', 'acme-india', 'manager@acme.com', 'Manager@123'],
    ['Employee', 'acme-india', 'employee@acme.com', 'Employee@123']
  ];
  fill([, companyCode, email, password]: string[]) { this.form.patchValue({ companyCode, email, password }); }

  submit(): void {
    this.error = '';
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.error = 'Please correct the highlighted fields.';
      return;
    }

    this.loading = true;
    const { companyCode, email, password, remember } = this.form.getRawValue();
    this.auth.login(companyCode, email, password).pipe(finalize(() => this.loading = false)).subscribe({
      next: user => {
        if (remember) {
          localStorage.setItem('smart_hrms_remembered_login', JSON.stringify({ companyCode, email }));
        } else {
          localStorage.removeItem('smart_hrms_remembered_login');
        }
        this.auth.establishSession(user);
        void this.router.navigate(['/dashboard']);
      },
      error: err => this.error = err.message || 'Unable to sign in. Please try again.'
    });
  }

  openForgot(): void {
    this.forgotEmail = this.form.controls.email.value;
    this.forgotSent = false; this.forgotError = '';
    this.forgotModal = true;
  }
  /** Screen only: no email is sent yet. Add the email call here, with PasswordResetService.createLink(). */
  sendReset(): void {
    this.forgotEmail = this.forgotEmail.trim();
    this.forgotError = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.forgotEmail) ? '' : 'Enter a valid email address.';
    this.forgotSent = !this.forgotError;
  }
  @HostListener('document:keydown.escape') closeForgot(): void { this.forgotModal = false; }
}
