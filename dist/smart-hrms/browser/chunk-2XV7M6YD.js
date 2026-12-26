import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-FS3PD3K5.js";
import {
  ACTIONS,
  ALWAYS,
  AuthService,
  CommonModule,
  MENU,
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
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-MGKAZ666.js";
import {
  __async
} from "./chunk-67KAOBVB.js";

// src/app/admin/roles.component.ts
function RolesComponent_article_13_button_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 22);
    \u0275\u0275listener("click", function RolesComponent_article_13_button_11_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const r_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.remove(r_r2));
    });
    \u0275\u0275text(1, "Delete");
    \u0275\u0275elementEnd();
  }
}
function RolesComponent_article_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 14)(1, "div", 15)(2, "h2", 16);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 17);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "p", 18);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 19)(9, "button", 20);
    \u0275\u0275listener("click", function RolesComponent_article_13_Template_button_click_9_listener() {
      const r_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.pick(r_r2));
    });
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, RolesComponent_article_13_button_11_Template, 2, 0, "button", 21);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const r_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r2.source === r_r2.id ? "border-brand ring-2 ring-brand/20" : "border-ink/10");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(r_r2.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(r_r2.companyId ? "Custom" : "Built in");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", ctx_r2.count(r_r2), " users, ", r_r2.permissions.length, " permissions");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.custom(r_r2) ? "Edit" : "Duplicate");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.custom(r_r2));
  }
}
function RolesComponent_fieldset_18_label_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 26)(1, "input", 27);
    \u0275\u0275listener("change", function RolesComponent_fieldset_18_label_4_Template_input_change_1_listener() {
      const m_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.toggle(m_r6.key));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r6 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r2.selected.has(m_r6.key) ? "border-brand bg-brand-soft/40" : "border-ink/10");
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r2.selected.has(m_r6.key))("disabled", ctx_r2.always.includes(m_r6.key));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", m_r6.label, " ");
  }
}
function RolesComponent_fieldset_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "fieldset")(1, "legend", 23);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 24);
    \u0275\u0275template(4, RolesComponent_fieldset_18_label_4_Template, 3, 4, "label", 25);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const g_r7 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(g_r7.name);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", g_r7.items);
  }
}
function RolesComponent_p_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 28);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.error);
  }
}
var RolesComponent = class _RolesComponent {
  constructor() {
    this.tenant = inject(TenantService);
    this.auth = inject(AuthService);
    this.always = ALWAYS;
    this.error = "";
    this.menu = [...MENU, ...ACTIONS].filter((m) => m.key !== "companies" && this.auth.can(m.key));
    this.source = "";
    this.id = null;
    this.name = "";
    this.selected = new Set(ALWAYS);
    this.groups = [...new Set(this.menu.map((m) => "group" in m ? m.group : "Actions"))].map((name) => ({ name, items: this.menu.filter((m) => ("group" in m ? m.group : "Actions") === name) }));
  }
  count(r) {
    return this.tenant.users(this.auth.companyId).filter((u) => u.roleId === r.id).length;
  }
  get roles() {
    return this.tenant.roles(this.auth.companyId).filter((r) => r.id !== "super");
  }
  custom(r) {
    return r.companyId !== null && this.auth.covers(r.permissions);
  }
  pick(r) {
    this.error = "";
    this.source = r?.id ?? "";
    this.id = r && this.custom(r) ? r.id : null;
    this.name = r ? this.id ? r.name : r.name + " copy" : "";
    this.selected = new Set((r?.permissions ?? ALWAYS).filter((k) => this.auth.can(k)));
  }
  toggle(k) {
    this.selected.has(k) ? this.selected.delete(k) : this.selected.add(k);
  }
  save() {
    return __async(this, null, function* () {
      try {
        yield this.tenant.saveRole(this.auth.companyId, this.id, this.name, [...this.selected]);
        this.pick();
      } catch (e) {
        this.error = e.message;
      }
    });
  }
  remove(r) {
    return __async(this, null, function* () {
      try {
        yield this.tenant.deleteRole(r);
        this.pick();
      } catch (e) {
        this.error = e.message;
      }
    });
  }
  static {
    this.\u0275fac = function RolesComponent_Factory(t) {
      return new (t || _RolesComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RolesComponent, selectors: [["ng-component"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 22, vars: 5, consts: [[1, "mx-auto", "space-y-5"], [1, "flex", "flex-col", "gap-3", "sm:flex-row", "sm:items-end", "sm:justify-between"], [1, "text-xs", "font-bold", "uppercase", "tracking-[0.18em]", "text-brand"], [1, "mt-1", "font-display", "text-3xl", "font-extrabold"], [1, "mt-1", "text-sm", "text-ink/50"], [1, "btn-brand", 3, "click"], [1, "grid", "items-start", "gap-5", "xl:grid-cols-[340px_1fr]"], [1, "space-y-3"], ["class", "rounded-2xl border bg-white p-4", 3, "ngClass", 4, "ngFor", "ngForOf"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5", "shadow-[0_16px_40px_rgba(23,19,46,.05)]", "space-y-5"], [1, "block", "text-sm", "font-bold"], ["placeholder", "e.g. Payroll Officer", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], [4, "ngFor", "ngForOf"], ["class", "rounded-xl bg-rose/10 px-3 py-2 text-sm font-bold text-rose", "role", "alert", 4, "ngIf"], [1, "rounded-2xl", "border", "bg-white", "p-4", 3, "ngClass"], [1, "flex", "items-center", "gap-2"], [1, "flex-1", "font-extrabold"], [1, "rounded-full", "bg-brand-soft", "px-2", "py-0.5", "text-xs", "font-bold", "text-brand"], [1, "mt-1", "text-xs", "text-ink/50"], [1, "mt-3", "flex", "gap-2"], [1, "btn-ghost", 3, "click"], ["class", "btn-ghost text-rose", 3, "click", 4, "ngIf"], [1, "btn-ghost", "text-rose", 3, "click"], [1, "mb-2", "text-sm", "font-extrabold"], [1, "grid", "gap-2", "sm:grid-cols-2", "lg:grid-cols-3"], ["class", "flex cursor-pointer items-center gap-3 rounded-xl border p-3 text-sm font-bold", 3, "ngClass", 4, "ngFor", "ngForOf"], [1, "flex", "cursor-pointer", "items-center", "gap-3", "rounded-xl", "border", "p-3", "text-sm", "font-bold", 3, "ngClass"], ["type", "checkbox", 1, "h-4", "w-4", "accent-brand", 3, "change", "checked", "disabled"], ["role", "alert", 1, "rounded-xl", "bg-rose/10", "px-3", "py-2", "text-sm", "font-bold", "text-rose"]], template: function RolesComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "p", 2);
        \u0275\u0275text(4, "Administration");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "h1", 3);
        \u0275\u0275text(6, "Roles and access");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "p", 4);
        \u0275\u0275text(8, "Choose which menus and actions each role gets.");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "button", 5);
        \u0275\u0275listener("click", function RolesComponent_Template_button_click_9_listener() {
          return ctx.pick();
        });
        \u0275\u0275text(10, "New role");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(11, "div", 6)(12, "div", 7);
        \u0275\u0275template(13, RolesComponent_article_13_Template, 12, 7, "article", 8);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "section", 9)(15, "label", 10);
        \u0275\u0275text(16);
        \u0275\u0275elementStart(17, "input", 11);
        \u0275\u0275twoWayListener("ngModelChange", function RolesComponent_Template_input_ngModelChange_17_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.name, $event) || (ctx.name = $event);
          return $event;
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275template(18, RolesComponent_fieldset_18_Template, 5, 2, "fieldset", 12)(19, RolesComponent_p_19_Template, 2, 1, "p", 13);
        \u0275\u0275elementStart(20, "button", 5);
        \u0275\u0275listener("click", function RolesComponent_Template_button_click_20_listener() {
          return ctx.save();
        });
        \u0275\u0275text(21, "Save role");
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(13);
        \u0275\u0275property("ngForOf", ctx.roles);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.id ? "Edit role" : "New role name");
        \u0275\u0275advance();
        \u0275\u0275twoWayProperty("ngModel", ctx.name);
        \u0275\u0275advance();
        \u0275\u0275property("ngForOf", ctx.groups);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.error);
      }
    }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RolesComponent, { className: "RolesComponent", filePath: "src\\app\\admin\\roles.component.ts", lineNumber: 9 });
})();
export {
  RolesComponent
};
//# sourceMappingURL=chunk-2XV7M6YD.js.map
