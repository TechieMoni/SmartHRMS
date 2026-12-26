import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  ɵNgNoValidate
} from "./chunk-FS3PD3K5.js";
import {
  CommonModule,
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
  ɵɵproperty,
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
import {
  __async
} from "./chunk-67KAOBVB.js";

// src/app/admin/companies.component.ts
function CompaniesComponent_article_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 15)(1, "div", 16)(2, "span", 17);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 18)(5, "h2", 19);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 20);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "span", 21);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 22)(12, "span", 23);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "button", 24);
    \u0275\u0275listener("click", function CompaniesComponent_article_28_Template_button_click_14_listener() {
      const c_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.toggle(c_r2));
    });
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const c_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(c_r2.name[0]);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(c_r2.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Code: ", c_r2.code, "");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", c_r2.active ? "bg-mint/25" : "bg-rose/20 text-rose");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(c_r2.active ? "Active" : "Disabled");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", ctx_r2.tenant.users(c_r2.id).length, " users");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(c_r2.active ? "Disable" : "Enable");
  }
}
function CompaniesComponent_div_29_p_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 38);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.error);
  }
}
function CompaniesComponent_div_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 25)(1, "form", 26);
    \u0275\u0275listener("ngSubmit", function CompaniesComponent_div_29_Template_form_ngSubmit_1_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.add());
    });
    \u0275\u0275elementStart(2, "h2", 27);
    \u0275\u0275text(3, "Add company");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "label", 28);
    \u0275\u0275text(5, "Company name");
    \u0275\u0275elementStart(6, "input", 29);
    \u0275\u0275twoWayListener("ngModelChange", function CompaniesComponent_div_29_Template_input_ngModelChange_6_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.name, $event) || (ctx_r2.name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "label", 28);
    \u0275\u0275text(8, "Company code");
    \u0275\u0275elementStart(9, "input", 30);
    \u0275\u0275twoWayListener("ngModelChange", function CompaniesComponent_div_29_Template_input_ngModelChange_9_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.code, $event) || (ctx_r2.code = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "label", 28);
    \u0275\u0275text(11, "Admin name");
    \u0275\u0275elementStart(12, "input", 31);
    \u0275\u0275twoWayListener("ngModelChange", function CompaniesComponent_div_29_Template_input_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.admin.name, $event) || (ctx_r2.admin.name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "label", 28);
    \u0275\u0275text(14, "Admin email");
    \u0275\u0275elementStart(15, "input", 32);
    \u0275\u0275twoWayListener("ngModelChange", function CompaniesComponent_div_29_Template_input_ngModelChange_15_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.admin.email, $event) || (ctx_r2.admin.email = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "label", 28);
    \u0275\u0275text(17, "Admin password (8+ characters)");
    \u0275\u0275elementStart(18, "input", 33);
    \u0275\u0275twoWayListener("ngModelChange", function CompaniesComponent_div_29_Template_input_ngModelChange_18_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.admin.password, $event) || (ctx_r2.admin.password = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(19, CompaniesComponent_div_29_p_19_Template, 2, 1, "p", 34);
    \u0275\u0275elementStart(20, "div", 35)(21, "button", 36);
    \u0275\u0275listener("click", function CompaniesComponent_div_29_Template_button_click_21_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      ctx_r2.open = false;
      return \u0275\u0275resetView(ctx_r2.error = "");
    });
    \u0275\u0275text(22, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "button", 37);
    \u0275\u0275text(24, "Add company");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.name);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.code);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.admin.name);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.admin.email);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.admin.password);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.error);
  }
}
var CompaniesComponent = class _CompaniesComponent {
  constructor() {
    this.tenant = inject(TenantService);
    this.open = false;
    this.error = "";
    this.name = "";
    this.code = "";
    this.admin = { name: "", email: "", password: "" };
  }
  get activeCount() {
    return this.tenant.companies.filter((c) => c.active).length;
  }
  get people() {
    return this.tenant.companies.reduce((n, c) => n + this.tenant.users(c.id).length, 0);
  }
  add() {
    return __async(this, null, function* () {
      try {
        yield this.tenant.addCompany(this.name, this.code, this.admin);
        location.reload();
      } catch (e) {
        this.error = e.message;
      }
    });
  }
  toggle(c) {
    return __async(this, null, function* () {
      yield this.tenant.toggleCompany(c);
    });
  }
  static {
    this.\u0275fac = function CompaniesComponent_Factory(t) {
      return new (t || _CompaniesComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CompaniesComponent, selectors: [["ng-component"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 30, vars: 5, consts: [[1, "mx-auto", "space-y-5"], [1, "flex", "flex-col", "gap-3", "sm:flex-row", "sm:items-end", "sm:justify-between"], [1, "text-xs", "font-bold", "uppercase", "tracking-[0.18em]", "text-brand"], [1, "mt-1", "font-display", "text-3xl", "font-extrabold"], [1, "mt-1", "text-sm", "text-ink/50"], [1, "btn-brand", 3, "click"], [1, "grid", "gap-3", "sm:grid-cols-3"], [1, "rounded-[24px]", "p-5", "bg-brand", "text-white"], [1, "text-sm", "font-bold", "opacity-70"], [1, "mt-2", "font-display", "text-3xl", "font-extrabold"], [1, "rounded-[24px]", "p-5", "bg-mint", "text-ink"], [1, "rounded-[24px]", "p-5", "bg-sun", "text-ink"], [1, "grid", "gap-4", "md:grid-cols-2", "xl:grid-cols-3"], ["class", "rounded-[28px] border border-ink/10 bg-white p-5 shadow-[0_16px_40px_rgba(23,19,46,.05)]", 4, "ngFor", "ngForOf"], ["class", "fixed inset-0 z-50 grid place-items-center bg-ink/60 p-4 backdrop-blur-md", 4, "ngIf"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5", "shadow-[0_16px_40px_rgba(23,19,46,.05)]"], [1, "flex", "items-center", "gap-3"], [1, "grid", "h-12", "w-12", "place-items-center", "rounded-2xl", "bg-brand-soft", "font-display", "text-xl", "font-extrabold", "text-brand"], [1, "min-w-0", "flex-1"], [1, "truncate", "font-display", "text-lg", "font-extrabold"], [1, "text-xs", "text-ink/50"], [1, "rounded-full", "px-3", "py-1", "text-xs", "font-bold", 3, "ngClass"], [1, "mt-4", "flex", "items-center", "justify-between", "border-t", "border-ink/10", "pt-4"], [1, "text-sm", "text-ink/55"], [1, "btn-ghost", 3, "click"], [1, "fixed", "inset-0", "z-50", "grid", "place-items-center", "bg-ink/60", "p-4", "backdrop-blur-md"], [1, "max-h-[90dvh]", "w-full", "max-w-md", "space-y-3", "overflow-y-auto", "rounded-[28px]", "bg-white", "p-6", "shadow-2xl", 3, "ngSubmit"], [1, "font-display", "text-2xl", "font-extrabold"], [1, "block", "text-sm", "font-bold"], ["type", "text", "name", "name", "autocomplete", "off", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "code", "autocomplete", "off", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "admin.name", "autocomplete", "off", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], ["type", "email", "name", "admin.email", "autocomplete", "off", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], ["type", "password", "name", "admin.password", "autocomplete", "off", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], ["class", "rounded-xl bg-rose/10 px-3 py-2 text-sm font-bold text-rose", "role", "alert", 4, "ngIf"], [1, "flex", "justify-end", "gap-2"], ["type", "button", 1, "btn-ghost", 3, "click"], [1, "btn-brand"], ["role", "alert", 1, "rounded-xl", "bg-rose/10", "px-3", "py-2", "text-sm", "font-bold", "text-rose"]], template: function CompaniesComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "p", 2);
        \u0275\u0275text(4, "Platform");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "h1", 3);
        \u0275\u0275text(6, "Companies");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "p", 4);
        \u0275\u0275text(8, "Every company has its own users, roles and data.");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "button", 5);
        \u0275\u0275listener("click", function CompaniesComponent_Template_button_click_9_listener() {
          return ctx.open = true;
        });
        \u0275\u0275text(10, "Add company");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(11, "div", 6)(12, "div", 7)(13, "p", 8);
        \u0275\u0275text(14, "Companies");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "p", 9);
        \u0275\u0275text(16);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(17, "div", 10)(18, "p", 8);
        \u0275\u0275text(19, "Active");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(20, "p", 9);
        \u0275\u0275text(21);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(22, "div", 11)(23, "p", 8);
        \u0275\u0275text(24, "People");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(25, "p", 9);
        \u0275\u0275text(26);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(27, "div", 12);
        \u0275\u0275template(28, CompaniesComponent_article_28_Template, 16, 7, "article", 13);
        \u0275\u0275elementEnd();
        \u0275\u0275template(29, CompaniesComponent_div_29_Template, 25, 6, "div", 14);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(16);
        \u0275\u0275textInterpolate(ctx.tenant.companies.length);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.activeCount);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.people);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngForOf", ctx.tenant.companies);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.open);
      }
    }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, FormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, NgModel, NgForm], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CompaniesComponent, { className: "CompaniesComponent", filePath: "src\\app\\admin\\companies.component.ts", lineNumber: 7 });
})();
export {
  CompaniesComponent
};
//# sourceMappingURL=chunk-F7POXVSA.js.map
