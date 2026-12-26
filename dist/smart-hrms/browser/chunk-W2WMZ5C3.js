import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  NgSelectOption,
  SelectControlValueAccessor,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-FS3PD3K5.js";
import {
  AuthService,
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
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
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

// src/app/admin/users.component.ts
function UsersComponent_option_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r1 = ctx.$implicit;
    \u0275\u0275property("value", r_r1.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(r_r1.name);
  }
}
function UsersComponent_article_35_select_8_option_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r6 = ctx.$implicit;
    \u0275\u0275property("value", r_r6.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(r_r6.name);
  }
}
function UsersComponent_article_35_select_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "select", 34);
    \u0275\u0275listener("ngModelChange", function UsersComponent_article_35_select_8_Template_select_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const u_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.change(u_r4, { roleId: $event }));
    });
    \u0275\u0275template(1, UsersComponent_article_35_select_8_option_1_Template, 2, 2, "option", 18);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const u_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275property("ngModel", u_r4.roleId);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r4.roles);
  }
}
function UsersComponent_article_35_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 35);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const u_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r4.roleName(u_r4));
  }
}
function UsersComponent_article_35_ng_container_14_option_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("value", m_r7.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Reports to ", m_r7.name, "");
  }
}
function UsersComponent_article_35_ng_container_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, UsersComponent_article_35_ng_container_14_option_1_Template, 2, 2, "option", 36);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const m_r7 = ctx.$implicit;
    const u_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", m_r7.id !== u_r4.id);
  }
}
function UsersComponent_article_35_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 24)(1, "span", 25);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 26)(4, "p", 27);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 28);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(8, UsersComponent_article_35_select_8_Template, 2, 2, "select", 29)(9, UsersComponent_article_35_ng_template_9_Template, 2, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementStart(11, "select", 30);
    \u0275\u0275listener("ngModelChange", function UsersComponent_article_35_Template_select_ngModelChange_11_listener($event) {
      const u_r4 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.change(u_r4, { managerId: $event }));
    });
    \u0275\u0275elementStart(12, "option", 17);
    \u0275\u0275text(13, "No manager");
    \u0275\u0275elementEnd();
    \u0275\u0275template(14, UsersComponent_article_35_ng_container_14_Template, 2, 1, "ng-container", 31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span", 32);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "button", 33);
    \u0275\u0275listener("click", function UsersComponent_article_35_Template_button_click_17_listener() {
      const u_r4 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.change(u_r4, { active: !u_r4.active }));
    });
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const u_r4 = ctx.$implicit;
    const fixed_r8 = \u0275\u0275reference(10);
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(u_r4.name[0]);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(u_r4.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(u_r4.email);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r4.editable(u_r4))("ngIfElse", fixed_r8);
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", !ctx_r4.editable(u_r4))("ngModel", u_r4.managerId || "");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r4.users);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", u_r4.active ? "bg-mint/25" : "bg-rose/20 text-rose");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(u_r4.active ? "Active" : "Disabled");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r4.editable(u_r4));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(u_r4.active ? "Disable" : "Enable");
  }
}
function UsersComponent_p_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 37);
    \u0275\u0275text(1, "No users match.");
    \u0275\u0275elementEnd();
  }
}
function UsersComponent_div_37_option_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r10 = ctx.$implicit;
    \u0275\u0275property("value", r_r10.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(r_r10.name);
  }
}
function UsersComponent_div_37_p_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 50);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r4.error);
  }
}
function UsersComponent_div_37_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 38)(1, "form", 39);
    \u0275\u0275listener("ngSubmit", function UsersComponent_div_37_Template_form_ngSubmit_1_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.add());
    });
    \u0275\u0275elementStart(2, "h2", 40);
    \u0275\u0275text(3, "Create login");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "label", 41);
    \u0275\u0275text(5, "Full name");
    \u0275\u0275elementStart(6, "input", 42);
    \u0275\u0275twoWayListener("ngModelChange", function UsersComponent_div_37_Template_input_ngModelChange_6_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r4 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r4.form.name, $event) || (ctx_r4.form.name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "label", 41);
    \u0275\u0275text(8, "Work email");
    \u0275\u0275elementStart(9, "input", 43);
    \u0275\u0275twoWayListener("ngModelChange", function UsersComponent_div_37_Template_input_ngModelChange_9_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r4 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r4.form.email, $event) || (ctx_r4.form.email = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "label", 41);
    \u0275\u0275text(11, "Password (8+ characters)");
    \u0275\u0275elementStart(12, "input", 44);
    \u0275\u0275twoWayListener("ngModelChange", function UsersComponent_div_37_Template_input_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r4 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r4.form.password, $event) || (ctx_r4.form.password = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "label", 41);
    \u0275\u0275text(14, "Role");
    \u0275\u0275elementStart(15, "select", 45);
    \u0275\u0275twoWayListener("ngModelChange", function UsersComponent_div_37_Template_select_ngModelChange_15_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r4 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r4.form.roleId, $event) || (ctx_r4.form.roleId = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275template(16, UsersComponent_div_37_option_16_Template, 2, 2, "option", 18);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(17, UsersComponent_div_37_p_17_Template, 2, 1, "p", 46);
    \u0275\u0275elementStart(18, "div", 47)(19, "button", 48);
    \u0275\u0275listener("click", function UsersComponent_div_37_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r4 = \u0275\u0275nextContext();
      ctx_r4.open = false;
      return \u0275\u0275resetView(ctx_r4.error = "");
    });
    \u0275\u0275text(20, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "button", 49);
    \u0275\u0275text(22, "Create login");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx_r4.form.name);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r4.form.email);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r4.form.password);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r4.form.roleId);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r4.roles);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r4.error);
  }
}
var UsersComponent = class _UsersComponent {
  constructor() {
    this.tenant = inject(TenantService);
    this.auth = inject(AuthService);
    this.open = false;
    this.q = "";
    this.filter = "";
    this.error = "";
    this.form = { name: "", email: "", password: "", roleId: "employee" };
  }
  get users() {
    return this.tenant.users(this.auth.companyId);
  }
  get allRoles() {
    return this.tenant.roles(this.auth.companyId).filter((r) => r.id !== "super");
  }
  get activeCount() {
    return this.users.filter((u) => u.active).length;
  }
  get shown() {
    return this.users.filter((u) => (!this.filter || u.roleId === this.filter) && (u.name + u.email).toLowerCase().includes(this.q.toLowerCase()));
  }
  get roles() {
    return this.tenant.roles(this.auth.companyId).filter((r) => r.id !== "super" && this.auth.covers(r.permissions));
  }
  roleName(u) {
    return this.tenant.role(u.roleId)?.name;
  }
  editable(u) {
    return u.id !== this.auth.currentUser?.id && this.auth.covers(this.tenant.role(u.roleId)?.permissions);
  }
  add() {
    return __async(this, null, function* () {
      if (!this.roles.some((r) => r.id === this.form.roleId)) {
        this.error = "Choose a role.";
        return;
      }
      try {
        yield this.tenant.addUser(this.auth.companyId, this.form);
        this.form = { name: "", email: "", password: "", roleId: "employee" };
        this.error = "";
        this.open = false;
      } catch (e) {
        this.error = e.message;
      }
    });
  }
  change(u, patch) {
    return __async(this, null, function* () {
      try {
        yield this.tenant.updateUser(u, patch);
      } catch (e) {
        this.error = e.message;
      }
    });
  }
  static {
    this.\u0275fac = function UsersComponent_Factory(t) {
      return new (t || _UsersComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UsersComponent, selectors: [["ng-component"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 38, vars: 9, consts: [["fixed", ""], [1, "mx-auto", "space-y-5"], [1, "flex", "flex-col", "gap-3", "sm:flex-row", "sm:items-end", "sm:justify-between"], [1, "text-xs", "font-bold", "uppercase", "tracking-[0.18em]", "text-brand"], [1, "mt-1", "font-display", "text-3xl", "font-extrabold"], [1, "mt-1", "text-sm", "text-ink/50"], [1, "btn-brand", 3, "click"], [1, "grid", "gap-3", "sm:grid-cols-3"], [1, "rounded-[24px]", "p-5", "bg-brand", "text-white"], [1, "text-sm", "font-bold", "opacity-70"], [1, "mt-2", "font-display", "text-3xl", "font-extrabold"], [1, "rounded-[24px]", "p-5", "bg-mint", "text-ink"], [1, "rounded-[24px]", "p-5", "bg-sun", "text-ink"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5", "shadow-[0_16px_40px_rgba(23,19,46,.05)]"], [1, "flex", "flex-col", "gap-3", "sm:flex-row"], ["placeholder", "Search name or email", 1, "input", "sm:max-w-xs", 3, "ngModelChange", "ngModel"], ["aria-label", "Filter by role", 1, "input", "sm:max-w-52", 3, "ngModelChange", "ngModel"], ["value", ""], [3, "value", 4, "ngFor", "ngForOf"], [1, "mt-4", "space-y-2"], ["class", "flex flex-col gap-3 rounded-2xl border border-ink/5 p-3 hover:bg-brand-soft/20 lg:flex-row lg:items-center", 4, "ngFor", "ngForOf"], ["class", "py-8 text-center text-sm text-ink/50", 4, "ngIf"], ["class", "fixed inset-0 z-50 grid place-items-center bg-ink/60 p-4 backdrop-blur-md", 4, "ngIf"], [3, "value"], [1, "flex", "flex-col", "gap-3", "rounded-2xl", "border", "border-ink/5", "p-3", "hover:bg-brand-soft/20", "lg:flex-row", "lg:items-center"], [1, "grid", "h-11", "w-11", "shrink-0", "place-items-center", "rounded-2xl", "bg-brand-soft", "font-bold", "text-brand"], [1, "min-w-0", "flex-1"], [1, "truncate", "font-extrabold"], [1, "truncate", "text-xs", "text-ink/55"], ["class", "input lg:!w-44", "aria-label", "Role", 3, "ngModel", "ngModelChange", 4, "ngIf", "ngIfElse"], ["aria-label", "Reports to", 1, "input", "lg:!w-52", 3, "ngModelChange", "disabled", "ngModel"], [4, "ngFor", "ngForOf"], [1, "w-20", "rounded-full", "py-1", "text-center", "text-xs", "font-bold", 3, "ngClass"], [1, "btn-ghost", "w-24", "disabled:opacity-40", 3, "click", "disabled"], ["aria-label", "Role", 1, "input", "lg:!w-44", 3, "ngModelChange", "ngModel"], [1, "text-sm", "font-bold", "lg:w-44"], [3, "value", 4, "ngIf"], [1, "py-8", "text-center", "text-sm", "text-ink/50"], [1, "fixed", "inset-0", "z-50", "grid", "place-items-center", "bg-ink/60", "p-4", "backdrop-blur-md"], [1, "max-h-[90dvh]", "w-full", "max-w-md", "space-y-3", "overflow-y-auto", "rounded-[28px]", "bg-white", "p-6", "shadow-2xl", 3, "ngSubmit"], [1, "font-display", "text-2xl", "font-extrabold"], [1, "block", "text-sm", "font-bold"], ["type", "text", "name", "form.name", "autocomplete", "off", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], ["type", "email", "name", "form.email", "autocomplete", "off", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], ["type", "password", "name", "form.password", "autocomplete", "off", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], ["name", "roleId", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], ["class", "rounded-xl bg-rose/10 px-3 py-2 text-sm font-bold text-rose", "role", "alert", 4, "ngIf"], [1, "flex", "justify-end", "gap-2"], ["type", "button", 1, "btn-ghost", 3, "click"], [1, "btn-brand"], ["role", "alert", 1, "rounded-xl", "bg-rose/10", "px-3", "py-2", "text-sm", "font-bold", "text-rose"]], template: function UsersComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "div")(3, "p", 3);
        \u0275\u0275text(4, "Administration");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "h1", 4);
        \u0275\u0275text(6, "Users and logins");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "p", 5);
        \u0275\u0275text(8, "Create logins, set roles and reporting lines.");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "button", 6);
        \u0275\u0275listener("click", function UsersComponent_Template_button_click_9_listener() {
          return ctx.open = true;
        });
        \u0275\u0275text(10, "Create login");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(11, "div", 7)(12, "div", 8)(13, "p", 9);
        \u0275\u0275text(14, "Total users");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "p", 10);
        \u0275\u0275text(16);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(17, "div", 11)(18, "p", 9);
        \u0275\u0275text(19, "Active");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(20, "p", 10);
        \u0275\u0275text(21);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(22, "div", 12)(23, "p", 9);
        \u0275\u0275text(24, "Disabled");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(25, "p", 10);
        \u0275\u0275text(26);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(27, "section", 13)(28, "div", 14)(29, "input", 15);
        \u0275\u0275twoWayListener("ngModelChange", function UsersComponent_Template_input_ngModelChange_29_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.q, $event) || (ctx.q = $event);
          return $event;
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(30, "select", 16);
        \u0275\u0275twoWayListener("ngModelChange", function UsersComponent_Template_select_ngModelChange_30_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.filter, $event) || (ctx.filter = $event);
          return $event;
        });
        \u0275\u0275elementStart(31, "option", 17);
        \u0275\u0275text(32, "All roles");
        \u0275\u0275elementEnd();
        \u0275\u0275template(33, UsersComponent_option_33_Template, 2, 2, "option", 18);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(34, "div", 19);
        \u0275\u0275template(35, UsersComponent_article_35_Template, 19, 12, "article", 20)(36, UsersComponent_p_36_Template, 2, 0, "p", 21);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(37, UsersComponent_div_37_Template, 23, 6, "div", 22);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(16);
        \u0275\u0275textInterpolate(ctx.users.length);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.activeCount);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.users.length - ctx.activeCount);
        \u0275\u0275advance(3);
        \u0275\u0275twoWayProperty("ngModel", ctx.q);
        \u0275\u0275advance();
        \u0275\u0275twoWayProperty("ngModel", ctx.filter);
        \u0275\u0275advance(3);
        \u0275\u0275property("ngForOf", ctx.allRoles);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngForOf", ctx.shown);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.shown.length);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.open);
      }
    }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, FormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, NgModel, NgForm], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UsersComponent, { className: "UsersComponent", filePath: "src\\app\\admin\\users.component.ts", lineNumber: 9 });
})();
export {
  UsersComponent
};
//# sourceMappingURL=chunk-W2WMZ5C3.js.map
