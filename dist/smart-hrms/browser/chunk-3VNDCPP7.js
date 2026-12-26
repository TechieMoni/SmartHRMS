import {
  ToastService
} from "./chunk-CP6NNRT3.js";
import {
  DefaultValueAccessor,
  FormsModule,
  MinValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  NgSelectOption,
  NumberValueAccessor,
  SelectControlValueAccessor,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-FS3PD3K5.js";
import {
  AuthService,
  CommonModule,
  DatePipe,
  DecimalPipe,
  EXPENSE_CATS,
  ExpenseService,
  NgClass,
  NgForOf,
  NgIf,
  TenantService,
  inject,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-MGKAZ666.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-67KAOBVB.js";

// src/app/expenses/expenses.component.ts
function ExpensesComponent_button_36_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 20);
    \u0275\u0275listener("click", function ExpensesComponent_button_36_Template_button_click_0_listener() {
      const t_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.tab = t_r2);
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r2.tab === t_r2 ? "bg-white text-brand shadow-sm" : "text-ink/50");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r2);
  }
}
function ExpensesComponent_article_39_span_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 28);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(", ", ctx_r2.who(c_r4.userId), "");
  }
}
function ExpensesComponent_article_39_button_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 29);
    \u0275\u0275listener("click", function ExpensesComponent_article_39_button_13_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const c_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.withdraw(c_r4));
    });
    \u0275\u0275text(1, "Withdraw");
    \u0275\u0275elementEnd();
  }
}
function ExpensesComponent_article_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 21)(1, "div", 22)(2, "p", 23);
    \u0275\u0275text(3);
    \u0275\u0275template(4, ExpensesComponent_article_39_span_4_Template, 2, 1, "span", 24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 25);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "b");
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 26);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, ExpensesComponent_article_39_button_13_Template, 2, 0, "button", 27);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r4 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(c_r4.cat);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.tab === "All claims");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(7, 7, c_r4.date), ": ", c_r4.desc, "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("\u20B9 ", \u0275\u0275pipeBind1(10, 9, c_r4.amount), "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(c_r4.status);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.tab === "My claims" && c_r4.status === "Pending");
  }
}
function ExpensesComponent_p_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 30);
    \u0275\u0275text(1, "No claims yet.");
    \u0275\u0275elementEnd();
  }
}
function ExpensesComponent_div_41_option_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(c_r7);
  }
}
function ExpensesComponent_div_41_p_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 48);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.fe["amount"]);
  }
}
function ExpensesComponent_div_41_p_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 48);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.fe["date"]);
  }
}
function ExpensesComponent_div_41_p_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 48);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.fe["desc"]);
  }
}
function ExpensesComponent_div_41_p_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 49);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.error);
  }
}
function ExpensesComponent_div_41_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 31)(1, "form", 32);
    \u0275\u0275listener("ngSubmit", function ExpensesComponent_div_41_Template_form_ngSubmit_1_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.submit());
    });
    \u0275\u0275elementStart(2, "h2", 33);
    \u0275\u0275text(3, "New expense claim");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 34)(5, "span", 35);
    \u0275\u0275text(6, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275text(7, " marks required fields.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "label", 36);
    \u0275\u0275text(9, "Category");
    \u0275\u0275elementStart(10, "select", 37);
    \u0275\u0275twoWayListener("ngModelChange", function ExpensesComponent_div_41_Template_select_ngModelChange_10_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.f.cat, $event) || (ctx_r2.f.cat = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275template(11, ExpensesComponent_div_41_option_11_Template, 2, 1, "option", 38);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "label", 36);
    \u0275\u0275text(13, "Amount (\u20B9) ");
    \u0275\u0275elementStart(14, "span", 39);
    \u0275\u0275text(15, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "input", 40);
    \u0275\u0275twoWayListener("ngModelChange", function ExpensesComponent_div_41_Template_input_ngModelChange_16_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.f.amount, $event) || (ctx_r2.f.amount = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(17, ExpensesComponent_div_41_p_17_Template, 2, 1, "p", 41);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "label", 36);
    \u0275\u0275text(19, "Expense date ");
    \u0275\u0275elementStart(20, "span", 39);
    \u0275\u0275text(21, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "input", 42);
    \u0275\u0275twoWayListener("ngModelChange", function ExpensesComponent_div_41_Template_input_ngModelChange_22_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.f.date, $event) || (ctx_r2.f.date = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(23, ExpensesComponent_div_41_p_23_Template, 2, 1, "p", 41);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "label", 36);
    \u0275\u0275text(25, "What was it for? ");
    \u0275\u0275elementStart(26, "span", 39);
    \u0275\u0275text(27, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "textarea", 43);
    \u0275\u0275twoWayListener("ngModelChange", function ExpensesComponent_div_41_Template_textarea_ngModelChange_28_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.f.desc, $event) || (ctx_r2.f.desc = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(29, ExpensesComponent_div_41_p_29_Template, 2, 1, "p", 41);
    \u0275\u0275elementEnd();
    \u0275\u0275template(30, ExpensesComponent_div_41_p_30_Template, 2, 1, "p", 44);
    \u0275\u0275elementStart(31, "div", 45)(32, "button", 46);
    \u0275\u0275listener("click", function ExpensesComponent_div_41_Template_button_click_32_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      ctx_r2.open = false;
      ctx_r2.error = "";
      return \u0275\u0275resetView(ctx_r2.fe = {});
    });
    \u0275\u0275text(33, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "button", 47);
    \u0275\u0275text(35, "Submit claim");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(10);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.f.cat);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.cats);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.f.amount);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.fe["amount"]);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.f.date);
    \u0275\u0275property("max", ctx_r2.today);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.fe["date"]);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.f.desc);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.fe["desc"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.error);
  }
}
var ExpensesComponent = class _ExpensesComponent {
  constructor() {
    this.svc = inject(ExpenseService);
    this.toast = inject(ToastService);
    this.tenant = inject(TenantService);
    this.auth = inject(AuthService);
    this.cats = EXPENSE_CATS;
    this.tab = "My claims";
    this.tabs = this.auth.can("employees.all") ? ["My claims", "All claims"] : ["My claims"];
    this.open = false;
    this.error = "";
    this.fe = {};
    this.f = { cat: "Travel", amount: null, date: (/* @__PURE__ */ new Date()).toLocaleDateString("en-CA"), desc: "" };
    this.mine = this.svc.mine();
    this.all = this.auth.can("employees.all") ? this.svc.all() : [];
    this.today = (/* @__PURE__ */ new Date()).toLocaleDateString("en-CA");
  }
  get shown() {
    return this.tab === "My claims" ? this.mine : this.all;
  }
  sum(list, s) {
    return list.filter((c) => c.status === s).reduce((n, c) => n + c.amount, 0);
  }
  who(id) {
    return this.tenant.user(id)?.name ?? "";
  }
  refresh() {
    this.mine = this.svc.mine();
    this.all = this.auth.can("employees.all") ? this.svc.all() : [];
  }
  submit() {
    return __async(this, null, function* () {
      this.fe = {};
      this.error = "";
      const f = this.f;
      if (!(f.amount && f.amount > 0))
        this.fe["amount"] = "Enter the amount spent.";
      if (!f.date)
        this.fe["date"] = "Choose the expense date.";
      else if (f.date > this.today)
        this.fe["date"] = "The date cannot be in the future.";
      if (f.desc.trim().length < 5)
        this.fe["desc"] = "Describe what this was for (5+ characters).";
      if (Object.keys(this.fe).length) {
        this.error = "Please fix the highlighted fields.";
        return;
      }
      try {
        yield this.svc.submit(f.cat, f.amount, f.date, f.desc);
        this.open = false;
        this.f = __spreadProps(__spreadValues({}, this.f), { amount: null, desc: "" });
        this.toast.ok("Claim submitted for approval.");
        this.refresh();
      } catch (e) {
        this.error = e.message;
        this.toast.err(e.message);
      }
    });
  }
  withdraw(c) {
    return __async(this, null, function* () {
      yield this.svc.withdraw(c.id);
      this.toast.ok("Claim withdrawn.");
      this.refresh();
    });
  }
  static {
    this.\u0275fac = function ExpensesComponent_Factory(t) {
      return new (t || _ExpensesComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ExpensesComponent, selectors: [["ng-component"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 42, vars: 14, consts: [[1, "mx-auto", "space-y-5"], [1, "flex", "flex-col", "gap-3", "sm:flex-row", "sm:items-end", "sm:justify-between"], [1, "text-xs", "font-bold", "uppercase", "tracking-[0.18em]", "text-brand"], [1, "mt-1", "font-display", "text-3xl", "font-extrabold"], [1, "mt-1", "text-sm", "text-ink/50"], [1, "btn-brand", 3, "click"], [1, "grid", "grid-cols-2", "gap-3", "lg:grid-cols-4"], [1, "rounded-[24px]", "p-5", "bg-brand", "text-white"], [1, "text-sm", "font-bold", "opacity-70"], [1, "mt-2", "font-display", "text-3xl", "font-extrabold"], [1, "rounded-[24px]", "p-5", "bg-mint", "text-ink"], [1, "rounded-[24px]", "p-5", "bg-sun", "text-ink"], [1, "rounded-[24px]", "p-5", "bg-white", "text-ink", "border", "border-ink/10"], [1, "flex", "w-fit", "flex-wrap", "gap-1", "rounded-xl", "bg-paper", "p-1", "text-sm", "font-bold"], ["type", "button", "class", "rounded-lg px-4 py-1.5", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5", "shadow-[0_16px_40px_rgba(23,19,46,.05)]"], [1, "space-y-2"], ["class", "flex flex-wrap items-center gap-3 rounded-2xl border border-ink/5 p-3", 4, "ngFor", "ngForOf"], ["class", "py-10 text-center text-sm text-ink/50", 4, "ngIf"], ["class", "fixed inset-0 z-50 grid place-items-center bg-ink/60 p-4 backdrop-blur-md", 4, "ngIf"], ["type", "button", 1, "rounded-lg", "px-4", "py-1.5", 3, "click", "ngClass"], [1, "flex", "flex-wrap", "items-center", "gap-3", "rounded-2xl", "border", "border-ink/5", "p-3"], [1, "min-w-0", "flex-1"], [1, "font-bold"], ["class", "font-normal text-ink/60", 4, "ngIf"], [1, "truncate", "text-xs", "text-ink/50"], [1, "rounded-full", "bg-paper", "px-3", "py-1", "text-xs", "font-bold"], ["class", "btn-ghost", 3, "click", 4, "ngIf"], [1, "font-normal", "text-ink/60"], [1, "btn-ghost", 3, "click"], [1, "py-10", "text-center", "text-sm", "text-ink/50"], [1, "fixed", "inset-0", "z-50", "grid", "place-items-center", "bg-ink/60", "p-4", "backdrop-blur-md"], [1, "max-h-[90dvh]", "w-full", "max-w-md", "space-y-3", "overflow-y-auto", "rounded-[28px]", "bg-white", "p-6", "shadow-2xl", 3, "ngSubmit"], [1, "font-display", "text-2xl", "font-extrabold"], [1, "text-xs", "text-ink/50"], [1, "text-rose"], [1, "block", "text-sm", "font-bold"], ["name", "f.cat", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], [4, "ngFor", "ngForOf"], ["aria-hidden", "true", 1, "text-rose"], ["type", "number", "name", "f.amount", "min", "1", "placeholder", "", "autocomplete", "off", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], ["class", "mt-1 text-xs font-bold text-rose", "role", "alert", 4, "ngIf"], ["type", "date", "name", "f.date", "placeholder", "", "autocomplete", "off", 1, "input", "mt-1", 3, "ngModelChange", "ngModel", "max"], ["rows", "2", "name", "f.desc", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], ["class", "rounded-xl bg-rose/10 px-3 py-2 text-sm font-bold text-rose", "role", "alert", 4, "ngIf"], [1, "flex", "justify-end", "gap-2"], ["type", "button", 1, "btn-ghost", 3, "click"], [1, "btn-brand"], ["role", "alert", 1, "mt-1", "text-xs", "font-bold", "text-rose"], ["role", "alert", 1, "rounded-xl", "bg-rose/10", "px-3", "py-2", "text-sm", "font-bold", "text-rose"]], template: function ExpensesComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "p", 2);
        \u0275\u0275text(4, "Finance");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "h1", 3);
        \u0275\u0275text(6, "Expenses");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "p", 4);
        \u0275\u0275text(8, "Claim business expenses. Approved claims are paid with your next payroll.");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "button", 5);
        \u0275\u0275listener("click", function ExpensesComponent_Template_button_click_9_listener() {
          ctx.open = true;
          return ctx.error = "";
        });
        \u0275\u0275text(10, "New claim");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(11, "div", 6)(12, "div", 7)(13, "p", 8);
        \u0275\u0275text(14, "Awaiting approval");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "p", 9);
        \u0275\u0275text(16);
        \u0275\u0275pipe(17, "number");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(18, "div", 10)(19, "p", 8);
        \u0275\u0275text(20, "Approved, unpaid");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(21, "p", 9);
        \u0275\u0275text(22);
        \u0275\u0275pipe(23, "number");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(24, "div", 11)(25, "p", 8);
        \u0275\u0275text(26, "Reimbursed");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(27, "p", 9);
        \u0275\u0275text(28);
        \u0275\u0275pipe(29, "number");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(30, "div", 12)(31, "p", 8);
        \u0275\u0275text(32, "My claims");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(33, "p", 9);
        \u0275\u0275text(34);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(35, "div", 13);
        \u0275\u0275template(36, ExpensesComponent_button_36_Template, 2, 2, "button", 14);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(37, "section", 15)(38, "div", 16);
        \u0275\u0275template(39, ExpensesComponent_article_39_Template, 14, 11, "article", 17)(40, ExpensesComponent_p_40_Template, 2, 0, "p", 18);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(41, ExpensesComponent_div_41_Template, 36, 10, "div", 19);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(16);
        \u0275\u0275textInterpolate("\u20B9 " + \u0275\u0275pipeBind1(17, 8, ctx.sum(ctx.mine, "Pending")));
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate("\u20B9 " + \u0275\u0275pipeBind1(23, 10, ctx.sum(ctx.mine, "Approved")));
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate("\u20B9 " + \u0275\u0275pipeBind1(29, 12, ctx.sum(ctx.mine, "Reimbursed")));
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate(ctx.mine.length);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngForOf", ctx.tabs);
        \u0275\u0275advance(3);
        \u0275\u0275property("ngForOf", ctx.shown);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.shown.length);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.open);
      }
    }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, DecimalPipe, DatePipe, FormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, MinValidator, NgModel, NgForm], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ExpensesComponent, { className: "ExpensesComponent", filePath: "src\\app\\expenses\\expenses.component.ts", lineNumber: 10 });
})();
export {
  ExpensesComponent
};
//# sourceMappingURL=chunk-3VNDCPP7.js.map
