import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../../core/auth.service';
import { environment } from '../../../environments/environment';

@Component({ selector: 'app-login', templateUrl: './login.component.html' })
export class LoginComponent implements OnInit {
  show = false;
  loading = false;
  error = '';
  forgotModal = false;
  forgotEmail = '';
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

  microsoftLogin(): void {
    this.error = '';
    this.loading = true;
    this.auth.loginWithMicrosoft().pipe(finalize(() => this.loading = false)).subscribe({
      next: user => {
        this.auth.establishSession(user);
        void this.router.navigate(['/dashboard']);
      },
      error: e => this.error = e.message
    });
  }

  toggleForgotModal(): void {
    this.forgotModal = !this.forgotModal;
  }

  openForgot(): void {
    this.forgotEmail = this.form.controls.email.value;
    this.forgotSent = false;
    this.forgotModal = true;
  }

  closeForgot(): void { this.forgotModal = false; }

  sendReset(): void {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.forgotEmail)) {
      this.error = 'Enter a valid email address for password reset.';
      return;
    }
    this.error = '';
    this.forgotSent = true;
    void fetch(environment.apiUrl + '/auth/forgot-password', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: this.forgotEmail, companyCode: this.form.controls.companyCode.value }) });
  }
}
