import {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgModel,
  ReactiveFormsModule,
  Validators,
  ɵNgNoValidate
} from "./chunk-FS3PD3K5.js";
import {
  Router,
  RouterModule
} from "./chunk-WUANADL7.js";
import {
  AuthService,
  CommonModule,
  NgForOf,
  NgIf,
  environment,
  finalize,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-MGKAZ666.js";
import "./chunk-67KAOBVB.js";

// src/app/auth/login/login.component.ts
var _c0 = () => ({ standalone: true });
function LoginComponent_div_56_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 67);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 68);
    \u0275\u0275element(2, "circle", 69)(3, "path", 70);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.error);
  }
}
function LoginComponent_span_64_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 71);
    \u0275\u0275text(1, "Use letters, numbers, or hyphens.");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_span_72_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 71);
    \u0275\u0275text(1, "Enter a valid work email.");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_span_82_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 71);
    \u0275\u0275text(1, "Password must contain at least 8 characters.");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent__svg_svg_90_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "svg", 72);
    \u0275\u0275element(1, "circle", 73)(2, "path", 74);
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_button_95_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 75);
    \u0275\u0275listener("click", function LoginComponent_button_95_Template_button_click_0_listener() {
      const d_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.fill(d_r3));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(d_r3[0]);
  }
}
function LoginComponent_div_110_div_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 84)(1, "p", 85);
    \u0275\u0275text(2, "Enter your work email and we will send a secure password reset link.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "label", 86);
    \u0275\u0275text(4, "Work email ");
    \u0275\u0275elementStart(5, "input", 87);
    \u0275\u0275twoWayListener("ngModelChange", function LoginComponent_div_110_div_10_Template_input_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.forgotEmail, $event) || (ctx_r0.forgotEmail = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "button", 88);
    \u0275\u0275listener("click", function LoginComponent_div_110_div_10_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.sendReset());
    });
    \u0275\u0275text(7, "Send reset link");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.forgotEmail);
    \u0275\u0275property("ngModelOptions", \u0275\u0275pureFunction0(2, _c0));
  }
}
function LoginComponent_div_110_div_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 89)(1, "span", 90);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(2, "svg", 91);
    \u0275\u0275element(3, "path", 92);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(4, "h3", 93);
    \u0275\u0275text(5, "Check your inbox");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 31);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 88);
    \u0275\u0275listener("click", function LoginComponent_div_110_div_11_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.closeForgot());
    });
    \u0275\u0275text(9, "Back to sign in");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1("A reset link has been prepared for ", ctx_r0.forgotEmail, ".");
  }
}
function LoginComponent_div_110_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 76);
    \u0275\u0275listener("click", function LoginComponent_div_110_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.closeForgot());
    });
    \u0275\u0275elementStart(1, "section", 77);
    \u0275\u0275listener("click", function LoginComponent_div_110_Template_section_click_1_listener($event) {
      \u0275\u0275restoreView(_r4);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 78)(3, "div")(4, "p", 79);
    \u0275\u0275text(5, "Account recovery");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "h2", 80);
    \u0275\u0275text(7, "Reset password");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "button", 81);
    \u0275\u0275listener("click", function LoginComponent_div_110_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.closeForgot());
    });
    \u0275\u0275text(9, "\xD7");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(10, LoginComponent_div_110_div_10_Template, 8, 3, "div", 82)(11, LoginComponent_div_110_div_11_Template, 10, 1, "div", 83);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(10);
    \u0275\u0275property("ngIf", !ctx_r0.forgotSent);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.forgotSent);
  }
}
var LoginComponent = class _LoginComponent {
  constructor(fb, router, auth) {
    this.fb = fb;
    this.router = router;
    this.auth = auth;
    this.show = false;
    this.loading = false;
    this.error = "";
    this.forgotModal = false;
    this.forgotEmail = "";
    this.forgotSent = false;
    this.form = this.fb.nonNullable.group({
      companyCode: ["", [Validators.required, Validators.pattern(/^[a-zA-Z0-9-]+$/)]],
      email: ["", [Validators.required, Validators.email]],
      password: ["", [Validators.required, Validators.minLength(8)]],
      remember: [true]
    });
    this.demo = [
      ["Super Admin", "platform", "super@smarthrms.com", "Super@123"],
      ["Company Admin", "acme-india", "admin@acme.com", "Admin@123"],
      ["HR Manager", "acme-india", "hr@acme.com", "Hr@12345"],
      ["Manager", "acme-india", "manager@acme.com", "Manager@123"],
      ["Employee", "acme-india", "employee@acme.com", "Employee@123"]
    ];
  }
  ngOnInit() {
    this.form.reset({ companyCode: "", email: "", password: "", remember: false });
    const remembered = localStorage.getItem("smart_hrms_remembered_login");
    if (remembered) {
      try {
        const value = JSON.parse(remembered);
        this.form.patchValue({ companyCode: value.companyCode || "", email: value.email || "", remember: true });
      } catch {
      }
    }
  }
  fill([, companyCode, email, password]) {
    this.form.patchValue({ companyCode, email, password });
  }
  submit() {
    this.error = "";
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.error = "Please correct the highlighted fields.";
      return;
    }
    this.loading = true;
    const { companyCode, email, password, remember } = this.form.getRawValue();
    this.auth.login(companyCode, email, password).pipe(finalize(() => this.loading = false)).subscribe({
      next: (user) => {
        if (remember) {
          localStorage.setItem("smart_hrms_remembered_login", JSON.stringify({ companyCode, email }));
        } else {
          localStorage.removeItem("smart_hrms_remembered_login");
        }
        this.auth.establishSession(user);
        void this.router.navigate(["/dashboard"]);
      },
      error: (err) => this.error = err.message || "Unable to sign in. Please try again."
    });
  }
  microsoftLogin() {
    this.error = "";
    this.loading = true;
    this.auth.loginWithMicrosoft().pipe(finalize(() => this.loading = false)).subscribe({
      next: (user) => {
        this.auth.establishSession(user);
        void this.router.navigate(["/dashboard"]);
      },
      error: (e) => this.error = e.message
    });
  }
  toggleForgotModal() {
    this.forgotModal = !this.forgotModal;
  }
  openForgot() {
    this.forgotEmail = this.form.controls.email.value;
    this.forgotSent = false;
    this.forgotModal = true;
  }
  closeForgot() {
    this.forgotModal = false;
  }
  sendReset() {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.forgotEmail)) {
      this.error = "Enter a valid email address for password reset.";
      return;
    }
    this.error = "";
    this.forgotSent = true;
    void fetch(environment.apiUrl + "/auth/forgot-password", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: this.forgotEmail, companyCode: this.form.controls.companyCode.value }) });
  }
  static {
    this.\u0275fac = function LoginComponent_Factory(t) {
      return new (t || _LoginComponent)(\u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(AuthService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LoginComponent, selectors: [["app-login"]], decls: 111, vars: 14, consts: [[1, "grid", "min-h-dvh", "bg-paper", "lg:grid-cols-[1.08fr_0.92fr]"], [1, "relative", "hidden", "overflow-hidden", "bg-ink", "p-12", "text-white", "lg:flex", "lg:flex-col", "lg:justify-between"], [1, "absolute", "-right-28", "-top-32", "h-[460px]", "w-[460px]", "rounded-full", "bg-brand/70", "blur-[90px]"], [1, "absolute", "-bottom-32", "-left-28", "h-[380px]", "w-[380px]", "rounded-full", "bg-mint/20", "blur-[90px]"], [1, "absolute", "left-[22%]", "top-[38%]", "h-36", "w-36", "rounded-full", "border", "border-white/10"], [1, "relative", "flex", "items-center", "gap-3", "font-display", "text-2xl", "font-extrabold"], [1, "grid", "h-11", "w-11", "place-items-center", "rounded-2xl", "bg-sun", "text-lg", "text-ink", "shadow-[0_12px_30px_rgba(255,200,61,.18)]"], [1, "relative", "max-w-xl"], [1, "mb-7", "flex", "items-center", "gap-2", "text-xs", "font-extrabold", "uppercase", "tracking-[0.22em]", "text-mint"], [1, "h-2", "w-2", "rounded-full", "bg-mint", "shadow-[0_0_14px_rgba(39,211,162,.9)]"], [1, "font-display", "text-6xl", "font-extrabold", "leading-[1.02]"], [1, "mt-6", "max-w-lg", "text-lg", "leading-8", "text-white/65"], [1, "mt-9", "grid", "grid-cols-3", "gap-3"], [1, "rounded-2xl", "border", "border-white/10", "bg-white/[0.07]", "p-4", "backdrop-blur"], [1, "font-display", "text-2xl", "font-extrabold"], [1, "mt-1", "text-xs", "text-white/50"], [1, "rounded-2xl", "border", "border-mint/20", "bg-mint/10", "p-4", "backdrop-blur"], [1, "font-display", "text-2xl", "font-extrabold", "text-mint"], [1, "relative", "flex", "items-center", "gap-3", "text-sm", "text-white/45"], [1, "grid", "h-9", "w-9", "place-items-center", "rounded-xl", "border", "border-white/10", "bg-white/[0.06]"], ["fill", "none", "stroke", "currentColor", "stroke-width", "2", "viewBox", "0 0 24 24", 1, "h-4", "w-4", "text-mint"], ["d", "M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6l7-3zM9 12l2 2 4-4"], [1, "relative", "flex", "min-h-dvh", "items-center", "justify-center", "p-5", "sm:p-10"], [1, "absolute", "right-8", "top-8", "hidden", "items-center", "gap-2", "text-xs", "font-bold", "text-ink/40", "sm:flex"], [1, "h-2", "w-2", "rounded-full", "bg-mint"], [1, "w-full", "max-w-md", 3, "ngSubmit", "formGroup"], [1, "mb-8", "flex", "items-center", "gap-3", "lg:hidden"], [1, "grid", "h-11", "w-11", "place-items-center", "rounded-2xl", "bg-brand", "text-lg", "font-extrabold", "text-white"], [1, "font-display", "text-xl", "font-extrabold"], [1, "text-xs", "font-bold", "uppercase", "tracking-[0.18em]", "text-brand"], [1, "mt-2", "font-display", "text-4xl", "font-extrabold", "tracking-tight"], [1, "mt-2", "text-sm", "text-ink/55"], ["class", "mt-5 flex items-start gap-3 rounded-2xl border border-rose/15 bg-rose/10 px-4 py-3 text-sm font-bold text-rose", "role", "alert", 4, "ngIf"], [1, "mt-7", "space-y-5"], [1, "block", "text-sm", "font-extrabold"], [1, "relative", "mt-2"], ["fill", "none", "stroke", "currentColor", "stroke-width", "1.8", "viewBox", "0 0 24 24", 1, "absolute", "left-4", "top-1/2", "h-5", "w-5", "-translate-y-1/2", "text-ink/35"], ["d", "M3 21h18M5 21V7l7-4 7 4v14M9 9h6M9 13h6M9 17h6"], ["formControlName", "companyCode", "placeholder", "acme-india", "autocomplete", "organization", 1, "input", "h-12", "pl-12"], ["class", "mt-1.5 block text-xs font-bold text-rose", 4, "ngIf"], ["x", "3", "y", "5", "width", "18", "height", "14", "rx", "2"], ["d", "M3 7l9 6 9-6"], ["type", "email", "formControlName", "email", "placeholder", "you@company.com", "autocomplete", "email", 1, "input", "h-12", "pl-12"], ["x", "4", "y", "10", "width", "16", "height", "11", "rx", "2"], ["d", "M8 10V7a4 4 0 018 0v3"], ["formControlName", "password", "autocomplete", "current-password", "placeholder", "Enter your password", 1, "input", "h-12", "pl-12", "pr-16", 3, "type"], ["type", "button", 1, "absolute", "right-4", "top-1/2", "-translate-y-1/2", "rounded-lg", "px-1.5", "py-1", "text-xs", "font-extrabold", "text-brand", "hover:bg-brand-soft", 3, "click"], [1, "flex", "items-center", "justify-between", "gap-3"], [1, "flex", "cursor-pointer", "items-center", "gap-2.5", "text-sm", "font-bold", "text-ink/65"], ["type", "checkbox", "formControlName", "remember", 1, "h-4", "w-4", "rounded", "accent-brand"], ["type", "button", 1, "text-sm", "font-extrabold", "text-brand", "hover:text-brand-dark", 3, "click"], ["type", "submit", 1, "mt-6", "flex", "h-12", "w-full", "items-center", "justify-center", "gap-2", "rounded-2xl", "bg-gradient-to-r", "from-brand", "to-brand-dark", "text-sm", "font-extrabold", "text-white", "shadow-[0_12px_30px_rgba(91,61,245,.22)]", "transition", "hover:-translate-y-0.5", "hover:shadow-[0_16px_34px_rgba(91,61,245,.28)]", "disabled:cursor-not-allowed", "disabled:opacity-50", "disabled:shadow-none", 3, "disabled"], ["class", "h-4 w-4 animate-spin", "fill", "none", "viewBox", "0 0 24 24", 4, "ngIf"], [1, "mt-4", "flex", "flex-wrap", "items-center", "gap-2", "text-xs"], [1, "text-ink/50"], ["type", "button", "class", "rounded-lg bg-brand-soft px-2 py-1 font-bold text-brand", 3, "click", 4, "ngFor", "ngForOf"], [1, "my-5", "flex", "items-center", "gap-3"], [1, "h-px", "flex-1", "bg-ink/10"], [1, "text-xs", "font-bold", "text-ink/35"], ["type", "button", 1, "flex", "h-12", "w-full", "items-center", "justify-center", "gap-3", "rounded-2xl", "border", "border-ink/10", "bg-white", "text-sm", "font-extrabold", "text-ink", "shadow-sm", "transition", "hover:-translate-y-0.5", "hover:border-brand/20", "hover:bg-brand-soft/30", "disabled:cursor-not-allowed", "disabled:opacity-50", 3, "click", "disabled"], ["viewBox", "0 0 21 21", "aria-hidden", "true", 1, "h-5", "w-5"], ["x", "1", "y", "1", "width", "9", "height", "9", "fill", "#F35325"], ["x", "11", "y", "1", "width", "9", "height", "9", "fill", "#81BC06"], ["x", "1", "y", "11", "width", "9", "height", "9", "fill", "#05A6F0"], ["x", "11", "y", "11", "width", "9", "height", "9", "fill", "#FFBA08"], [1, "mt-6", "text-center", "text-xs", "text-ink/40"], ["class", "fixed inset-0 z-50 grid place-items-center bg-ink/60 p-4 backdrop-blur-md", 3, "click", 4, "ngIf"], ["role", "alert", 1, "mt-5", "flex", "items-start", "gap-3", "rounded-2xl", "border", "border-rose/15", "bg-rose/10", "px-4", "py-3", "text-sm", "font-bold", "text-rose"], ["fill", "none", "stroke", "currentColor", "stroke-width", "2", "viewBox", "0 0 24 24", 1, "mt-0.5", "h-4", "w-4", "shrink-0"], ["cx", "12", "cy", "12", "r", "9"], ["d", "M12 8v5m0 4h.01"], [1, "mt-1.5", "block", "text-xs", "font-bold", "text-rose"], ["fill", "none", "viewBox", "0 0 24 24", 1, "h-4", "w-4", "animate-spin"], ["cx", "12", "cy", "12", "r", "9", "stroke", "currentColor", "stroke-width", "3", 1, "opacity-25"], ["fill", "currentColor", "d", "M21 12a9 9 0 00-9-9v3a6 6 0 016 6h3z", 1, "opacity-75"], ["type", "button", 1, "rounded-lg", "bg-brand-soft", "px-2", "py-1", "font-bold", "text-brand", 3, "click"], [1, "fixed", "inset-0", "z-50", "grid", "place-items-center", "bg-ink/60", "p-4", "backdrop-blur-md", 3, "click"], [1, "w-full", "max-w-md", "rounded-[28px]", "bg-white", "p-6", "shadow-2xl", 3, "click"], [1, "flex", "items-start", "justify-between"], [1, "text-xs", "font-bold", "uppercase", "tracking-[0.16em]", "text-brand"], [1, "mt-1", "font-display", "text-2xl", "font-extrabold"], ["type", "button", "aria-label", "Close", 1, "grid", "h-9", "w-9", "place-items-center", "rounded-xl", "bg-ink/5", "text-xl", 3, "click"], ["class", "mt-5", 4, "ngIf"], ["class", "mt-5 text-center", 4, "ngIf"], [1, "mt-5"], [1, "text-sm", "leading-6", "text-ink/55"], [1, "mt-4", "block", "text-sm", "font-bold"], ["type", "email", "placeholder", "you@company.com", 1, "input", "mt-1.5", 3, "ngModelChange", "ngModel", "ngModelOptions"], ["type", "button", 1, "btn-brand", "mt-5", "w-full", "py-3", 3, "click"], [1, "mt-5", "text-center"], [1, "mx-auto", "grid", "h-14", "w-14", "place-items-center", "rounded-2xl", "bg-mint/20", "text-brand"], ["fill", "none", "stroke", "currentColor", "stroke-width", "2", "viewBox", "0 0 24 24", 1, "h-6", "w-6"], ["d", "M5 12l4 4L19 6"], [1, "mt-4", "font-display", "text-xl", "font-extrabold"]], template: function LoginComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "main", 0)(1, "section", 1);
        \u0275\u0275element(2, "div", 2)(3, "div", 3)(4, "div", 4);
        \u0275\u0275elementStart(5, "div", 5)(6, "span", 6);
        \u0275\u0275text(7, "S");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "span");
        \u0275\u0275text(9, "Smart HRMS");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(10, "div", 7)(11, "div", 8);
        \u0275\u0275element(12, "span", 9);
        \u0275\u0275text(13, " One connected workplace ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "h1", 10);
        \u0275\u0275text(15, "People work better when work feels simple.");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "p", 11);
        \u0275\u0275text(17, "Bring attendance, leave, payroll, conversations and meetings into one thoughtful workspace.");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "div", 12)(19, "div", 13)(20, "p", 14);
        \u0275\u0275text(21, "248");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(22, "p", 15);
        \u0275\u0275text(23, "People");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(24, "div", 13)(25, "p", 14);
        \u0275\u0275text(26, "85%");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(27, "p", 15);
        \u0275\u0275text(28, "Present today");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(29, "div", 16)(30, "p", 17);
        \u0275\u0275text(31, "Live");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(32, "p", 15);
        \u0275\u0275text(33, "Connected");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(34, "div", 18)(35, "span", 19);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(36, "svg", 20);
        \u0275\u0275element(37, "path", 21);
        \u0275\u0275elementEnd()();
        \u0275\u0275text(38, " Secure company access ");
        \u0275\u0275elementEnd()();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(39, "section", 22)(40, "div", 23);
        \u0275\u0275element(41, "span", 24);
        \u0275\u0275text(42, " All systems operational ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(43, "form", 25);
        \u0275\u0275listener("ngSubmit", function LoginComponent_Template_form_ngSubmit_43_listener() {
          return ctx.submit();
        });
        \u0275\u0275elementStart(44, "div", 26)(45, "span", 27);
        \u0275\u0275text(46, "S");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(47, "span", 28);
        \u0275\u0275text(48, "Smart HRMS");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(49, "div")(50, "p", 29);
        \u0275\u0275text(51, "Welcome to your workspace");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(52, "h2", 30);
        \u0275\u0275text(53, "Welcome back");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(54, "p", 31);
        \u0275\u0275text(55, "Sign in to continue to your company account.");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(56, LoginComponent_div_56_Template, 6, 1, "div", 32);
        \u0275\u0275elementStart(57, "div", 33)(58, "label", 34);
        \u0275\u0275text(59, "Company code ");
        \u0275\u0275elementStart(60, "div", 35);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(61, "svg", 36);
        \u0275\u0275element(62, "path", 37);
        \u0275\u0275elementEnd();
        \u0275\u0275namespaceHTML();
        \u0275\u0275element(63, "input", 38);
        \u0275\u0275elementEnd();
        \u0275\u0275template(64, LoginComponent_span_64_Template, 2, 0, "span", 39);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(65, "label", 34);
        \u0275\u0275text(66, "Work email ");
        \u0275\u0275elementStart(67, "div", 35);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(68, "svg", 36);
        \u0275\u0275element(69, "rect", 40)(70, "path", 41);
        \u0275\u0275elementEnd();
        \u0275\u0275namespaceHTML();
        \u0275\u0275element(71, "input", 42);
        \u0275\u0275elementEnd();
        \u0275\u0275template(72, LoginComponent_span_72_Template, 2, 0, "span", 39);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(73, "label", 34);
        \u0275\u0275text(74, "Password ");
        \u0275\u0275elementStart(75, "div", 35);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(76, "svg", 36);
        \u0275\u0275element(77, "rect", 43)(78, "path", 44);
        \u0275\u0275elementEnd();
        \u0275\u0275namespaceHTML();
        \u0275\u0275element(79, "input", 45);
        \u0275\u0275elementStart(80, "button", 46);
        \u0275\u0275listener("click", function LoginComponent_Template_button_click_80_listener() {
          return ctx.show = !ctx.show;
        });
        \u0275\u0275text(81);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(82, LoginComponent_span_82_Template, 2, 0, "span", 39);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(83, "div", 47)(84, "label", 48);
        \u0275\u0275element(85, "input", 49);
        \u0275\u0275text(86, " Remember me ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(87, "button", 50);
        \u0275\u0275listener("click", function LoginComponent_Template_button_click_87_listener() {
          return ctx.openForgot();
        });
        \u0275\u0275text(88, "Forgot password?");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(89, "button", 51);
        \u0275\u0275template(90, LoginComponent__svg_svg_90_Template, 3, 0, "svg", 52);
        \u0275\u0275text(91);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(92, "div", 53)(93, "span", 54);
        \u0275\u0275text(94, "Demo logins:");
        \u0275\u0275elementEnd();
        \u0275\u0275template(95, LoginComponent_button_95_Template, 2, 1, "button", 55);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(96, "div", 56);
        \u0275\u0275element(97, "span", 57);
        \u0275\u0275elementStart(98, "span", 58);
        \u0275\u0275text(99, "or continue with");
        \u0275\u0275elementEnd();
        \u0275\u0275element(100, "span", 57);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(101, "button", 59);
        \u0275\u0275listener("click", function LoginComponent_Template_button_click_101_listener() {
          return ctx.microsoftLogin();
        });
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(102, "svg", 60);
        \u0275\u0275element(103, "rect", 61)(104, "rect", 62)(105, "rect", 63)(106, "rect", 64);
        \u0275\u0275elementEnd();
        \u0275\u0275text(107, " Continue with Microsoft ");
        \u0275\u0275elementEnd();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(108, "p", 65);
        \u0275\u0275text(109, "Protected by Smart HRMS secure access");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(110, LoginComponent_div_110_Template, 12, 2, "div", 66);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(43);
        \u0275\u0275property("formGroup", ctx.form);
        \u0275\u0275advance(13);
        \u0275\u0275property("ngIf", ctx.error);
        \u0275\u0275advance(8);
        \u0275\u0275property("ngIf", ctx.form.controls.companyCode.touched && ctx.form.controls.companyCode.invalid);
        \u0275\u0275advance(8);
        \u0275\u0275property("ngIf", ctx.form.controls.email.touched && ctx.form.controls.email.invalid);
        \u0275\u0275advance(7);
        \u0275\u0275property("type", ctx.show ? "text" : "password");
        \u0275\u0275advance();
        \u0275\u0275attribute("aria-label", ctx.show ? "Hide password" : "Show password");
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.show ? "Hide" : "Show", " ");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.form.controls.password.touched && ctx.form.controls.password.invalid);
        \u0275\u0275advance(7);
        \u0275\u0275property("disabled", ctx.loading || ctx.form.invalid);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.loading ? "Signing in\u2026" : "Sign in to workspace", " ");
        \u0275\u0275advance(4);
        \u0275\u0275property("ngForOf", ctx.demo);
        \u0275\u0275advance(6);
        \u0275\u0275property("disabled", ctx.loading);
        \u0275\u0275advance(9);
        \u0275\u0275property("ngIf", ctx.forgotModal);
      }
    }, dependencies: [NgForOf, NgIf, \u0275NgNoValidate, DefaultValueAccessor, CheckboxControlValueAccessor, NgControlStatus, NgControlStatusGroup, NgModel, FormGroupDirective, FormControlName], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LoginComponent, { className: "LoginComponent", filePath: "src\\app\\auth\\login\\login.component.ts", lineNumber: 9 });
})();

// src/app/auth/login/login-routing.module.ts
var routes = [{ path: "", component: LoginComponent }, { path: "login", component: LoginComponent }];
var LoginRoutingModule = class _LoginRoutingModule {
  static {
    this.\u0275fac = function LoginRoutingModule_Factory(t) {
      return new (t || _LoginRoutingModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _LoginRoutingModule });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
  }
};

// src/app/auth/login/login.module.ts
var LoginModule = class _LoginModule {
  static {
    this.\u0275fac = function LoginModule_Factory(t) {
      return new (t || _LoginModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _LoginModule });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [CommonModule, FormsModule, ReactiveFormsModule, LoginRoutingModule] });
  }
};
export {
  LoginModule
};
//# sourceMappingURL=chunk-EGU7EBA6.js.map
