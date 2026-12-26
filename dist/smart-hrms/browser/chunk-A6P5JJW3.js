import {
  FormsModule
} from "./chunk-FS3PD3K5.js";
import {
  Router,
  RouterModule
} from "./chunk-WUANADL7.js";
import {
  CommonModule,
  NgClass,
  NgForOf,
  NgIf,
  NotificationService,
  inject,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate2
} from "./chunk-MGKAZ666.js";
import {
  __async
} from "./chunk-67KAOBVB.js";

// src/app/notifications/notifications.component.ts
var _c0 = () => ["All", "Unread"];
function NotificationsComponent_button_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 13);
    \u0275\u0275listener("click", function NotificationsComponent_button_16_Template_button_click_0_listener() {
      const t_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.show(t_r2));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r2.tab === t_r2 ? "bg-white text-brand shadow-sm" : "text-ink/50");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", t_r2, "", t_r2 === "Unread" ? " (" + ctx_r2.svc.unread() + ")" : "", "");
  }
}
function NotificationsComponent_li_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li")(1, "button", 14);
    \u0275\u0275listener("click", function NotificationsComponent_li_18_Template_button_click_1_listener() {
      const n_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.open(n_r5));
    });
    \u0275\u0275element(2, "span", 15);
    \u0275\u0275elementStart(3, "span", 16);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 17);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const n_r5 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", n_r5.read ? "bg-ink/15" : "bg-brand");
    \u0275\u0275advance();
    \u0275\u0275classProp("font-bold", !n_r5.read);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(n_r5.text);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.ago(n_r5.at));
  }
}
function NotificationsComponent_p_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 18);
    \u0275\u0275text(1, "You are all caught up.");
    \u0275\u0275elementEnd();
  }
}
var NotificationsComponent = class _NotificationsComponent {
  constructor() {
    this.svc = inject(NotificationService);
    this.router = inject(Router);
    this.tab = "All";
    this.list = [];
    this.byId = (_, n) => n.id;
    this.refresh();
  }
  refresh() {
    this.list = this.svc.mine().filter((n) => this.tab === "All" || !n.read);
  }
  show(t) {
    this.tab = t;
    this.refresh();
  }
  readAll() {
    return __async(this, null, function* () {
      yield this.svc.markRead();
      this.refresh();
    });
  }
  clearAll() {
    return __async(this, null, function* () {
      yield this.svc.clear();
      this.refresh();
    });
  }
  open(n) {
    return __async(this, null, function* () {
      yield this.svc.markRead(n.id);
      this.refresh();
      void this.router.navigateByUrl(n.link);
    });
  }
  ago(t) {
    const m = Math.max(0, Math.round((Date.now() - t) / 6e4));
    return m < 1 ? "Just now" : m < 60 ? m + " min ago" : m < 1440 ? Math.round(m / 60) + " h ago" : new Date(t).toLocaleDateString();
  }
  static {
    this.\u0275fac = function NotificationsComponent_Factory(t) {
      return new (t || _NotificationsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _NotificationsComponent, selectors: [["app-notifications"]], decls: 20, vars: 5, consts: [[1, "mx-auto", "space-y-5"], [1, "flex", "flex-col", "gap-3", "sm:flex-row", "sm:items-end", "sm:justify-between"], [1, "text-xs", "font-bold", "uppercase", "tracking-[0.18em]", "text-brand"], [1, "mt-1", "font-display", "text-3xl", "font-extrabold"], [1, "mt-1", "text-sm", "text-ink/50"], [1, "flex", "gap-2"], [1, "btn-ghost", 3, "click"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5", "shadow-[0_16px_40px_rgba(23,19,46,.05)]", "max-w-3xl"], [1, "flex", "w-fit", "gap-1", "rounded-xl", "bg-paper", "p-1", "text-sm", "font-bold"], ["class", "rounded-lg px-4 py-1.5", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], [1, "mt-4", "space-y-2"], [4, "ngFor", "ngForOf", "ngForTrackBy"], ["class", "py-10 text-center text-sm text-ink/50", 4, "ngIf"], [1, "rounded-lg", "px-4", "py-1.5", 3, "click", "ngClass"], [1, "flex", "w-full", "items-center", "gap-3", "rounded-2xl", "border", "border-ink/5", "p-3", "text-left", "hover:bg-brand-soft/20", 3, "click"], [1, "h-2.5", "w-2.5", "shrink-0", "rounded-full", 3, "ngClass"], [1, "flex-1", "text-sm"], [1, "text-xs", "text-ink/50"], [1, "py-10", "text-center", "text-sm", "text-ink/50"]], template: function NotificationsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "p", 2);
        \u0275\u0275text(4, "Workspace");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "h1", 3);
        \u0275\u0275text(6, "Notifications");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "p", 4);
        \u0275\u0275text(8, "Leave decisions and requests that need you.");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "div", 5)(10, "button", 6);
        \u0275\u0275listener("click", function NotificationsComponent_Template_button_click_10_listener() {
          return ctx.readAll();
        });
        \u0275\u0275text(11, "Mark all read");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(12, "button", 6);
        \u0275\u0275listener("click", function NotificationsComponent_Template_button_click_12_listener() {
          return ctx.clearAll();
        });
        \u0275\u0275text(13, "Clear");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(14, "section", 7)(15, "div", 8);
        \u0275\u0275template(16, NotificationsComponent_button_16_Template, 2, 3, "button", 9);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(17, "ul", 10);
        \u0275\u0275template(18, NotificationsComponent_li_18_Template, 7, 5, "li", 11);
        \u0275\u0275elementEnd();
        \u0275\u0275template(19, NotificationsComponent_p_19_Template, 2, 0, "p", 12);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(16);
        \u0275\u0275property("ngForOf", \u0275\u0275pureFunction0(4, _c0));
        \u0275\u0275advance(2);
        \u0275\u0275property("ngForOf", ctx.list)("ngForTrackBy", ctx.byId);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.list.length);
      }
    }, dependencies: [NgClass, NgForOf, NgIf], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(NotificationsComponent, { className: "NotificationsComponent", filePath: "src\\app\\notifications\\notifications.component.ts", lineNumber: 6 });
})();

// src/app/notifications/notifications-routing.module.ts
var routes = [{ path: "", component: NotificationsComponent }];
var NotificationsRoutingModule = class _NotificationsRoutingModule {
  static {
    this.\u0275fac = function NotificationsRoutingModule_Factory(t) {
      return new (t || _NotificationsRoutingModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _NotificationsRoutingModule });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
  }
};

// src/app/notifications/notifications.module.ts
var NotificationsModule = class _NotificationsModule {
  static {
    this.\u0275fac = function NotificationsModule_Factory(t) {
      return new (t || _NotificationsModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _NotificationsModule });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [CommonModule, FormsModule, NotificationsRoutingModule] });
  }
};
export {
  NotificationsModule
};
//# sourceMappingURL=chunk-A6P5JJW3.js.map
