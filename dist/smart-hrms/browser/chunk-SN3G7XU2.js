import {
  MetricsService
} from "./chunk-X254DFW6.js";
import {
  FormsModule
} from "./chunk-FS3PD3K5.js";
import {
  RouterModule
} from "./chunk-WUANADL7.js";
import {
  AuthService,
  CommonModule,
  LeaveService,
  NgForOf,
  NgIf,
  TalentApi,
  TenantService,
  inject,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMapInterpolate1,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵproperty,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-MGKAZ666.js";
import {
  __async
} from "./chunk-67KAOBVB.js";

// src/app/analytics/analytics.component.ts
function AnalyticsComponent_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "p", 9);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 10);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const s_r1 = ctx.$implicit;
    \u0275\u0275classMapInterpolate1("rounded-[24px] p-5 ", s_r1[2], "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r1[0]);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r1[1]);
  }
}
function AnalyticsComponent_section_12_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15)(1, "div", 16)(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 17);
    \u0275\u0275element(7, "div", 18);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const r_r2 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(r_r2.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(r_r2.value);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", r_r2.pct, "%");
  }
}
function AnalyticsComponent_section_12_p_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 19);
    \u0275\u0275text(1, "No data yet.");
    \u0275\u0275elementEnd();
  }
}
function AnalyticsComponent_section_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 11)(1, "h2", 12);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, AnalyticsComponent_section_12_div_3_Template, 8, 4, "div", 13)(4, AnalyticsComponent_section_12_p_4_Template, 2, 0, "p", 14);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const g_r3 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(g_r3.title);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", g_r3.rows);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !g_r3.rows.length);
  }
}
var AnalyticsComponent = class _AnalyticsComponent {
  constructor() {
    this.auth = inject(AuthService);
    this.tenant = inject(TenantService);
    this.leave = inject(LeaveService);
    this.metrics = inject(MetricsService);
    this.talent = inject(TalentApi);
    this.stats = [];
    this.groups = [];
    void this.load();
  }
  tally(map, items) {
    const m = /* @__PURE__ */ new Map();
    if (map)
      Object.entries(map).forEach(([k, v]) => m.set(k, Number(v)));
    (items ?? []).forEach((i) => m.set(i, (m.get(i) ?? 0) + 1));
    const max = Math.max(1, ...m.values());
    return [...m].map(([label, value]) => ({ label, value, pct: Math.round(value / max * 100) }));
  }
  load() {
    return __async(this, null, function* () {
      yield this.talent.loadAnalytics();
      const a = this.talent.analytics;
      if (a) {
        this.stats = [
          ["Headcount", a.headcount, "bg-brand text-white"],
          ["Pending leave requests", a.pendingLeave, "bg-sun text-ink"],
          ["Avg goal progress", Math.round(a.avgGoalProgress) + "%", "bg-mint text-ink"],
          ["Avg review rating", a.avgReviewRating ? Number(a.avgReviewRating).toFixed(1) : "-", "bg-white text-ink border border-ink/10"]
        ];
        this.groups = [
          { title: "People by status", rows: this.tally(a.byStatus) },
          { title: "People by department", rows: this.tally(a.byDept) },
          { title: "People by role", rows: this.tally(a.byRole) },
          { title: "Leave days taken, by type", rows: this.tally(a.leaveDays) },
          { title: "Leave requests by outcome", rows: this.tally(a.leaveOutcomes) },
          { title: "Hiring pipeline", rows: this.tally(a.pipeline) }
        ];
        return;
      }
      const users = this.tenant.users(this.auth.companyId);
      const leaves = this.leave.company();
      this.stats = [
        ["Headcount", this.metrics.headcount(), "bg-brand text-white"],
        ["Pending leave requests", this.metrics.pendingLeave(), "bg-sun text-ink"],
        ["Avg goal progress", "0%", "bg-mint text-ink"],
        ["Avg review rating", "-", "bg-white text-ink border border-ink/10"]
      ];
      this.groups = [
        { title: "People by status", rows: this.tally(void 0, users.map((u) => u.active ? u.status || "Active" : "Disabled")) },
        { title: "People by department", rows: this.tally(void 0, users.map((u) => u.dept || "No department")) },
        { title: "People by role", rows: this.tally(void 0, users.map((u) => this.tenant.role(u.roleId)?.name ?? "")) },
        { title: "Leave days taken, by type", rows: this.tally(void 0, leaves.filter((l) => l.status === "Approved").map((l) => l.type)) },
        { title: "Leave requests by outcome", rows: this.tally(void 0, leaves.map((l) => l.status)) },
        { title: "Hiring pipeline", rows: [] }
      ];
    });
  }
  static {
    this.\u0275fac = function AnalyticsComponent_Factory(t) {
      return new (t || _AnalyticsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AnalyticsComponent, selectors: [["app-analytics"]], decls: 13, vars: 2, consts: [[1, "mx-auto", "space-y-5"], [1, "flex", "flex-col", "gap-3", "sm:flex-row", "sm:items-end", "sm:justify-between"], [1, "text-xs", "font-bold", "uppercase", "tracking-[0.18em]", "text-brand"], [1, "mt-1", "font-display", "text-3xl", "font-extrabold"], [1, "mt-1", "text-sm", "text-ink/50"], [1, "grid", "gap-3", "sm:grid-cols-2", "xl:grid-cols-4"], [3, "class", 4, "ngFor", "ngForOf"], [1, "grid", "gap-5", "md:grid-cols-2", "xl:grid-cols-3"], ["class", "rounded-[28px] border border-ink/10 bg-white p-5 shadow-[0_16px_40px_rgba(23,19,46,.05)]", 4, "ngFor", "ngForOf"], [1, "text-sm", "font-bold", "opacity-70"], [1, "mt-2", "font-display", "text-3xl", "font-extrabold"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5", "shadow-[0_16px_40px_rgba(23,19,46,.05)]"], [1, "font-display", "text-lg", "font-extrabold"], ["class", "mt-3", 4, "ngFor", "ngForOf"], ["class", "mt-4 text-sm text-ink/50", 4, "ngIf"], [1, "mt-3"], [1, "flex", "justify-between", "text-sm", "font-bold"], [1, "mt-1", "h-2.5", "rounded-full", "bg-paper"], [1, "h-full", "rounded-full", "bg-brand"], [1, "mt-4", "text-sm", "text-ink/50"]], template: function AnalyticsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "p", 2);
        \u0275\u0275text(4, "People");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "h1", 3);
        \u0275\u0275text(6, "Analytics");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "p", 4);
        \u0275\u0275text(8, "Live figures for this company, from your own data.");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(9, "div", 5);
        \u0275\u0275template(10, AnalyticsComponent_div_10_Template, 5, 5, "div", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "div", 7);
        \u0275\u0275template(12, AnalyticsComponent_section_12_Template, 5, 3, "section", 8);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(10);
        \u0275\u0275property("ngForOf", ctx.stats);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngForOf", ctx.groups);
      }
    }, dependencies: [NgForOf, NgIf], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AnalyticsComponent, { className: "AnalyticsComponent", filePath: "src\\app\\analytics\\analytics.component.ts", lineNumber: 11 });
})();

// src/app/analytics/analytics-routing.module.ts
var routes = [{ path: "", component: AnalyticsComponent }];
var AnalyticsRoutingModule = class _AnalyticsRoutingModule {
  static {
    this.\u0275fac = function AnalyticsRoutingModule_Factory(t) {
      return new (t || _AnalyticsRoutingModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _AnalyticsRoutingModule });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
  }
};

// src/app/analytics/analytics.module.ts
var AnalyticsModule = class _AnalyticsModule {
  static {
    this.\u0275fac = function AnalyticsModule_Factory(t) {
      return new (t || _AnalyticsModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _AnalyticsModule });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [CommonModule, FormsModule, AnalyticsRoutingModule] });
  }
};
export {
  AnalyticsModule
};
//# sourceMappingURL=chunk-SN3G7XU2.js.map
