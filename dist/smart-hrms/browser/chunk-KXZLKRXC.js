import {
  permissionGuard
} from "./chunk-TNBM7TD5.js";
import {
  MetricsService
} from "./chunk-X254DFW6.js";
import {
  ToastService
} from "./chunk-CP6NNRT3.js";
import {
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterModule,
  RouterOutlet
} from "./chunk-WUANADL7.js";
import {
  AuthService,
  CommonModule,
  MENU,
  NgClass,
  NgForOf,
  NgIf,
  TenantService,
  filter,
  inject,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-MGKAZ666.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-67KAOBVB.js";

// src/app/layout/layout.component.ts
function LayoutComponent_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 28);
    \u0275\u0275listener("click", function LayoutComponent_div_1_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.drawerOpen = false);
    });
    \u0275\u0275elementEnd();
  }
}
function LayoutComponent_ng_container_8_button_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 31);
    \u0275\u0275listener("click", function LayoutComponent_ng_container_8_button_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const n_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggle(n_r4.group));
    });
    \u0275\u0275elementStart(1, "span", 32);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(3, "svg", 33);
    \u0275\u0275element(4, "path", 34);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const n_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275attribute("aria-expanded", !ctx_r1.collapsed[n_r4.group]);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(n_r4.group);
    \u0275\u0275advance();
    \u0275\u0275classProp("-rotate-90", ctx_r1.collapsed[n_r4.group]);
  }
}
function LayoutComponent_ng_container_8_ng_container_2_a_1_span_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 39);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const n_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(n_r4.badge);
  }
}
function LayoutComponent_ng_container_8_ng_container_2_a_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 36);
    \u0275\u0275listener("click", function LayoutComponent_ng_container_8_ng_container_2_a_1_Template_a_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.drawerOpen = false);
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 37);
    \u0275\u0275element(2, "path");
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(3, "span", 32);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, LayoutComponent_ng_container_8_ng_container_2_a_1_span_5_Template, 2, 1, "span", 38);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const n_r4 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275property("routerLink", n_r4.link);
    \u0275\u0275advance(2);
    \u0275\u0275attribute("d", n_r4.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(n_r4.label);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", n_r4.badge);
  }
}
function LayoutComponent_ng_container_8_ng_container_2_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 37);
    \u0275\u0275element(2, "path");
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(3, "span", 32);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 41);
    \u0275\u0275text(6, "Soon");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const n_r4 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275attribute("d", n_r4.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(n_r4.label);
  }
}
function LayoutComponent_ng_container_8_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, LayoutComponent_ng_container_8_ng_container_2_a_1_Template, 6, 4, "a", 35)(2, LayoutComponent_ng_container_8_ng_container_2_ng_template_2_Template, 7, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const soon_r6 = \u0275\u0275reference(3);
    const n_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", n_r4.link)("ngIfElse", soon_r6);
  }
}
function LayoutComponent_ng_container_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, LayoutComponent_ng_container_8_button_1_Template, 5, 4, "button", 29)(2, LayoutComponent_ng_container_8_ng_container_2_Template, 4, 2, "ng-container", 30);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const n_r4 = ctx.$implicit;
    const i_r7 = ctx.index;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", n_r4.group !== (ctx_r1.nav[i_r7 - 1] == null ? null : ctx_r1.nav[i_r7 - 1].group));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.collapsed[n_r4.group]);
  }
}
function LayoutComponent_button_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 42);
    \u0275\u0275listener("click", function LayoutComponent_button_16_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.install());
    });
    \u0275\u0275text(1, "Install app");
    \u0275\u0275elementEnd();
  }
}
function LayoutComponent_select_17_option_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 45);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r10 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("value", c_r10.id)("selected", c_r10.id === ctx_r1.auth.companyId);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(c_r10.name);
  }
}
function LayoutComponent_select_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "select", 43);
    \u0275\u0275listener("change", function LayoutComponent_select_17_Template_select_change_0_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.switchCompany($event.target.value));
    });
    \u0275\u0275template(1, LayoutComponent_select_17_option_1_Template, 2, 3, "option", 44);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.tenant.companies);
  }
}
function LayoutComponent_div_32_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 46)(1, "span", 32);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 47);
    \u0275\u0275listener("click", function LayoutComponent_div_32_Template_button_click_3_listener() {
      const t_r12 = \u0275\u0275restoreView(_r11).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toast.dismiss(t_r12.id));
    });
    \u0275\u0275text(4, "\xD7");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r12 = ctx.$implicit;
    \u0275\u0275property("ngClass", t_r12.kind === "ok" ? "bg-ink" : "bg-rose");
    \u0275\u0275attribute("role", t_r12.kind === "err" ? "alert" : "status");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r12.text);
  }
}
var LayoutComponent = class _LayoutComponent {
  toggle(g) {
    this.collapsed = __spreadProps(__spreadValues({}, this.collapsed), { [g]: !this.collapsed[g] });
    localStorage.setItem("smart_hrms_nav", JSON.stringify(this.collapsed));
  }
  constructor() {
    this.auth = inject(AuthService);
    this.tenant = inject(TenantService);
    this.toast = inject(ToastService);
    this.metrics = inject(MetricsService);
    this.router = inject(Router);
    this.drawerOpen = false;
    this.user = this.auth.currentUser;
    this.nav = MENU.filter((m) => this.auth.can(m.key)).map((m) => __spreadProps(__spreadValues({}, m), { link: "/" + m.key }));
    this.collapsed = (() => {
      try {
        return JSON.parse(localStorage.getItem("smart_hrms_nav") ?? "{}");
      } catch {
        return {};
      }
    })();
    this.timer = setInterval(() => this.badges(), 3e3);
    this.sub = this.router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe(() => this.badges());
    this.installEvt = null;
    this.onInstall = (e) => {
      e.preventDefault();
      this.installEvt = e;
    };
    this.hook = window.addEventListener("beforeinstallprompt", this.onInstall);
    this.badges();
  }
  /** Counts come from MetricsService, the same source as the Dashboard and Analytics. */
  badges() {
    const c = { approvals: this.metrics.approvalsPending(), notifications: this.metrics.unread(), helpdesk: this.metrics.openTickets() };
    this.nav.forEach((n) => {
      const v = c[(n.link ?? "").slice(1)];
      n.badge = v ? String(v) : void 0;
    });
  }
  ngOnDestroy() {
    window.removeEventListener("beforeinstallprompt", this.onInstall);
    clearInterval(this.timer);
    this.sub.unsubscribe();
  }
  install() {
    return __async(this, null, function* () {
      if (!this.installEvt)
        return;
      yield this.installEvt.prompt();
      this.installEvt = null;
    });
  }
  switchCompany(id) {
    return __async(this, null, function* () {
      yield this.auth.switchCompany(id);
      location.reload();
    });
  }
  logout() {
    this.auth.logout();
    void this.router.navigate(["/auth"]);
  }
  static {
    this.\u0275fac = function LayoutComponent_Factory(t) {
      return new (t || _LayoutComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LayoutComponent, selectors: [["app-layout"]], decls: 33, vars: 9, consts: [["soon", ""], [1, "h-dvh", "overflow-hidden", "lg:flex"], ["class", "fixed inset-0 z-30 bg-ink/50 lg:hidden", 3, "click", 4, "ngIf"], [1, "fixed", "inset-y-0", "left-0", "z-40", "w-64", "bg-ink", "text-white", "flex", "flex-col", "p-4", "transition-transform", "lg:translate-x-0"], [1, "flex", "items-center", "gap-3", "px-2", "py-3", "font-display", "text-xl", "font-extrabold"], [1, "grid", "h-9", "w-9", "place-items-center", "rounded-xl", "bg-sun", "text-ink"], [1, "mt-6", "flex-1", "space-y-1", "overflow-y-auto"], [4, "ngFor", "ngForOf"], [1, "h-dvh", "flex-1", "min-w-0", "flex", "flex-col", "overflow-hidden", "lg:ml-64"], [1, "sticky", "top-0", "z-20", "flex", "items-center", "gap-3", "border-b", "border-ink/10", "bg-paper/90", "px-4", "py-3", "backdrop-blur", "sm:px-6"], ["aria-label", "Open menu", 1, "btn-ghost", "!p-2", "lg:hidden", 3, "click"], ["fill", "none", "stroke", "currentColor", "stroke-width", "2", "viewBox", "0 0 24 24", 1, "h-5", "w-5"], ["d", "M4 6h16M4 12h16M4 18h16"], ["placeholder", "Search people, files, policies", 1, "input", "max-w-md", "flex-1"], [1, "ml-auto", "flex", "items-center", "gap-2"], ["class", "btn-ghost", 3, "click", 4, "ngIf"], ["class", "input !w-40", "aria-label", "Company", 3, "change", 4, "ngIf"], ["aria-label", "Notifications", 1, "btn-ghost", "!p-2", "relative"], ["fill", "none", "stroke", "currentColor", "stroke-width", "1.8", "viewBox", "0 0 24 24", 1, "h-5", "w-5"], ["d", "M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 01-3.4 0"], [1, "absolute", "right-1.5", "top-1.5", "h-2", "w-2", "rounded-full", "bg-rose"], [1, "flex", "items-center", "gap-2", "rounded-xl", "bg-white", "px-2", "py-1.5", "border", "border-ink/10"], [1, "grid", "h-8", "w-8", "place-items-center", "rounded-lg", "bg-brand", "text-sm", "font-bold", "text-white"], [1, "hidden", "text-sm", "font-bold", "sm:block"], ["title", "Sign out", 1, "btn-ghost", "!px-3", 3, "click"], [1, "min-h-0", "flex-1", "overflow-y-auto", "p-4", "sm:p-6"], ["aria-live", "polite", 1, "fixed", "bottom-4", "right-4", "z-[70]", "flex", "max-w-sm", "flex-col", "gap-2"], ["class", "flex items-start gap-3 rounded-2xl px-4 py-3 text-sm font-bold text-white shadow-xl", 3, "ngClass", 4, "ngFor", "ngForOf"], [1, "fixed", "inset-0", "z-30", "bg-ink/50", "lg:hidden", 3, "click"], ["type", "button", "class", "mt-3 flex w-full items-center gap-2 px-3 pb-1 text-left text-[11px] font-bold uppercase tracking-wider text-white/40 hover:text-white/70", 3, "click", 4, "ngIf"], [4, "ngIf"], ["type", "button", 1, "mt-3", "flex", "w-full", "items-center", "gap-2", "px-3", "pb-1", "text-left", "text-[11px]", "font-bold", "uppercase", "tracking-wider", "text-white/40", "hover:text-white/70", 3, "click"], [1, "flex-1"], ["fill", "none", "stroke", "currentColor", "stroke-width", "2.4", "viewBox", "0 0 24 24", 1, "h-3", "w-3", "transition"], ["d", "M6 9l6 6 6-6"], ["routerLinkActive", "bg-brand text-white", "class", "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-white/70 hover:bg-white/10 hover:text-white", 3, "routerLink", "click", 4, "ngIf", "ngIfElse"], ["routerLinkActive", "bg-brand text-white", 1, "flex", "items-center", "gap-3", "rounded-xl", "px-3", "py-2.5", "text-sm", "font-medium", "text-white/70", "hover:bg-white/10", "hover:text-white", 3, "click", "routerLink"], ["fill", "none", "stroke", "currentColor", "stroke-width", "1.8", "stroke-linecap", "round", "stroke-linejoin", "round", "viewBox", "0 0 24 24", 1, "h-5", "w-5", "shrink-0"], ["class", "rounded-full bg-rose px-2 text-xs font-bold", 4, "ngIf"], [1, "rounded-full", "bg-rose", "px-2", "text-xs", "font-bold"], [1, "flex", "items-center", "gap-3", "rounded-xl", "px-3", "py-2.5", "text-sm", "text-white/30", "cursor-not-allowed"], [1, "text-xs"], [1, "btn-ghost", 3, "click"], ["aria-label", "Company", 1, "input", "!w-40", 3, "change"], [3, "value", "selected", 4, "ngFor", "ngForOf"], [3, "value", "selected"], [1, "flex", "items-start", "gap-3", "rounded-2xl", "px-4", "py-3", "text-sm", "font-bold", "text-white", "shadow-xl", 3, "ngClass"], ["aria-label", "Dismiss", 1, "opacity-70", "hover:opacity-100", 3, "click"]], template: function LayoutComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 1);
        \u0275\u0275template(1, LayoutComponent_div_1_Template, 1, 0, "div", 2);
        \u0275\u0275elementStart(2, "aside", 3)(3, "div", 4)(4, "span", 5);
        \u0275\u0275text(5, "S");
        \u0275\u0275elementEnd();
        \u0275\u0275text(6, " Smart HRMS ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "nav", 6);
        \u0275\u0275template(8, LayoutComponent_ng_container_8_Template, 3, 2, "ng-container", 7);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "div", 8)(10, "header", 9)(11, "button", 10);
        \u0275\u0275listener("click", function LayoutComponent_Template_button_click_11_listener() {
          return ctx.drawerOpen = true;
        });
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(12, "svg", 11);
        \u0275\u0275element(13, "path", 12);
        \u0275\u0275elementEnd()();
        \u0275\u0275namespaceHTML();
        \u0275\u0275element(14, "input", 13);
        \u0275\u0275elementStart(15, "div", 14);
        \u0275\u0275template(16, LayoutComponent_button_16_Template, 2, 0, "button", 15)(17, LayoutComponent_select_17_Template, 2, 1, "select", 16);
        \u0275\u0275elementStart(18, "button", 17);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(19, "svg", 18);
        \u0275\u0275element(20, "path", 19);
        \u0275\u0275elementEnd();
        \u0275\u0275namespaceHTML();
        \u0275\u0275element(21, "span", 20);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(22, "div", 21)(23, "span", 22);
        \u0275\u0275text(24);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(25, "span", 23);
        \u0275\u0275text(26);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(27, "button", 24);
        \u0275\u0275listener("click", function LayoutComponent_Template_button_click_27_listener() {
          return ctx.logout();
        });
        \u0275\u0275text(28, "Logout");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(29, "main", 25);
        \u0275\u0275element(30, "router-outlet");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(31, "div", 26);
        \u0275\u0275template(32, LayoutComponent_div_32_Template, 5, 3, "div", 27);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.drawerOpen);
        \u0275\u0275advance();
        \u0275\u0275classProp("-translate-x-full", !ctx.drawerOpen);
        \u0275\u0275advance(6);
        \u0275\u0275property("ngForOf", ctx.nav);
        \u0275\u0275advance(8);
        \u0275\u0275property("ngIf", ctx.installEvt);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.auth.isSuper);
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate(ctx.user == null ? null : ctx.user.initials);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.user == null ? null : ctx.user.name);
        \u0275\u0275advance(6);
        \u0275\u0275property("ngForOf", ctx.toast.items);
      }
    }, dependencies: [NgClass, NgForOf, NgIf, RouterOutlet, RouterLink, RouterLinkActive], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LayoutComponent, { className: "LayoutComponent", filePath: "src\\app\\layout\\layout.component.ts", lineNumber: 13 });
})();

// src/app/layout/layout-routing.module.ts
var lazy = (p, f) => ({ path: p, canActivate: [permissionGuard(p)], loadChildren: f });
var page = (p, f) => ({ path: p, canActivate: [permissionGuard(p)], loadComponent: f });
var routes = [{
  path: "",
  component: LayoutComponent,
  children: [
    { path: "", pathMatch: "full", redirectTo: "dashboard" },
    lazy("dashboard", () => import("./chunk-OSYSREVV.js").then((m) => m.DashboardModule)),
    lazy("chat", () => import("./chunk-IONHQCZK.js").then((m) => m.ChatModule)),
    // Phase 1
    lazy("employees", () => import("./chunk-JIF4WMBI.js").then((m) => m.EmployeesModule)),
    lazy("attendance", () => import("./chunk-FJU7EDG6.js").then((m) => m.AttendanceModule)),
    lazy("leave", () => import("./chunk-5AXKJNM4.js").then((m) => m.LeaveModule)),
    lazy("documents", () => import("./chunk-YR2GS35A.js").then((m) => m.DocumentsModule)),
    lazy("profile", () => import("./chunk-3PCEC3MJ.js").then((m) => m.ProfileModule)),
    // Phase 2
    lazy("shifts", () => import("./chunk-K554M4KY.js").then((m) => m.ShiftsModule)),
    lazy("payroll", () => import("./chunk-PASMSRNU.js").then((m) => m.PayrollModule)),
    lazy("approvals", () => import("./chunk-M5IJYQQX.js").then((m) => m.ApprovalsModule)),
    lazy("meetings", () => import("./chunk-NPA2WOLN.js").then((m) => m.MeetingsModule)),
    lazy("analytics", () => import("./chunk-SN3G7XU2.js").then((m) => m.AnalyticsModule)),
    lazy("announcements", () => import("./chunk-6UDGACY6.js").then((m) => m.AnnouncementsModule)),
    lazy("helpdesk", () => import("./chunk-GF574HJO.js").then((m) => m.HelpdeskModule)),
    lazy("performance", () => import("./chunk-B6EHAYZV.js").then((m) => m.PerformanceModule)),
    lazy("notifications", () => import("./chunk-A6P5JJW3.js").then((m) => m.NotificationsModule)),
    page("recruitment", () => import("./chunk-AIX6MCXK.js").then((m) => m.RecruitmentComponent)),
    page("companies", () => import("./chunk-F7POXVSA.js").then((m) => m.CompaniesComponent)),
    page("users", () => import("./chunk-W2WMZ5C3.js").then((m) => m.UsersComponent)),
    page("settings", () => import("./chunk-QXVBNFPC.js").then((m) => m.SettingsComponent)),
    page("audit", () => import("./chunk-FAYHLTHB.js").then((m) => m.AuditComponent)),
    page("organization", () => import("./chunk-OHKGAZH6.js").then((m) => m.OrganizationComponent)),
    page("expenses", () => import("./chunk-3VNDCPP7.js").then((m) => m.ExpensesComponent)),
    page("assets", () => import("./chunk-DRIQGCSW.js").then((m) => m.AssetsComponent)),
    page("training", () => import("./chunk-AWAIZXRP.js").then((m) => m.TrainingComponent)),
    page("surveys", () => import("./chunk-7YIDUQKZ.js").then((m) => m.SurveysComponent)),
    page("declarations", () => import("./chunk-CYSFM62Z.js").then((m) => m.DeclarationsComponent)),
    page("reports", () => import("./chunk-RAUMY7AO.js").then((m) => m.ReportsComponent)),
    page("timesheets", () => import("./chunk-K7MS3D7Z.js").then((m) => m.TimesheetsComponent)),
    page("roles", () => import("./chunk-2XV7M6YD.js").then((m) => m.RolesComponent))
  ]
}];
var LayoutRoutingModule = class _LayoutRoutingModule {
  static {
    this.\u0275fac = function LayoutRoutingModule_Factory(t) {
      return new (t || _LayoutRoutingModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _LayoutRoutingModule });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
  }
};

// src/app/layout/layout.module.ts
var LayoutModule = class _LayoutModule {
  static {
    this.\u0275fac = function LayoutModule_Factory(t) {
      return new (t || _LayoutModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _LayoutModule });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [CommonModule, RouterModule, LayoutRoutingModule] });
  }
};
export {
  LayoutModule
};
//# sourceMappingURL=chunk-KXZLKRXC.js.map
