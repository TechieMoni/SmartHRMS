import {
  ToastService
} from "./chunk-CP6NNRT3.js";
import {
  FormsModule
} from "./chunk-FS3PD3K5.js";
import {
  RouterModule
} from "./chunk-WUANADL7.js";
import {
  AttendanceService,
  CommonModule,
  ExpenseService,
  LeaveService,
  NgClass,
  NgForOf,
  NgIf,
  TenantService,
  TimesheetService,
  inject,
  total,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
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
  ɵɵtextInterpolate1
} from "./chunk-MGKAZ666.js";
import {
  __async
} from "./chunk-67KAOBVB.js";

// src/app/approvals/approvals.component.ts
function ApprovalsComponent_button_4_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 9);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const k_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.count(k_r2));
  }
}
function ApprovalsComponent_button_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 7);
    \u0275\u0275listener("click", function ApprovalsComponent_button_4_Template_button_click_0_listener() {
      const k_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.kind = k_r2);
    });
    \u0275\u0275text(1);
    \u0275\u0275template(2, ApprovalsComponent_button_4_span_2_Template, 2, 1, "span", 8);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const k_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r2.kind === k_r2 ? "bg-brand text-white" : "text-ink/60");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(k_r2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.count(k_r2));
  }
}
function ApprovalsComponent_li_6_div_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 16)(1, "button", 17);
    \u0275\u0275listener("click", function ApprovalsComponent_li_6_div_8_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r4);
      const i_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.set(i_r5, "Rejected"));
    });
    \u0275\u0275text(2, "Reject");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 18);
    \u0275\u0275listener("click", function ApprovalsComponent_li_6_div_8_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r4);
      const i_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.set(i_r5, "Approved"));
    });
    \u0275\u0275text(4, "Approve");
    \u0275\u0275elementEnd()();
  }
}
function ApprovalsComponent_li_6_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 19);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const i_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("ngClass", i_r5.status === "Approved" ? "bg-mint/25" : "bg-rose/25");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(i_r5.status);
  }
}
function ApprovalsComponent_li_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 10)(1, "div", 11)(2, "p", 12);
    \u0275\u0275text(3);
    \u0275\u0275elementStart(4, "span", 13);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "p", 14);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(8, ApprovalsComponent_li_6_div_8_Template, 5, 0, "div", 15)(9, ApprovalsComponent_li_6_ng_template_9_Template, 2, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const i_r5 = ctx.$implicit;
    const done_r6 = \u0275\u0275reference(10);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", i_r5.name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(i_r5.kind);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(i_r5.detail);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", i_r5.status === "Pending")("ngIfElse", done_r6);
  }
}
var ApprovalsComponent = class _ApprovalsComponent {
  constructor() {
    this.leave = inject(LeaveService);
    this.att = inject(AttendanceService);
    this.exp = inject(ExpenseService);
    this.ts = inject(TimesheetService);
    this.tenant = inject(TenantService);
    this.toast = inject(ToastService);
    this.kind = "All";
    this.kinds = ["All", "Leave", "Regularization", "Expense", "Timesheet"];
    this.items = this.load();
  }
  get list() {
    return this.items.filter((i) => this.kind === "All" || i.kind === this.kind);
  }
  count(k) {
    return this.items.filter((i) => (k === "All" || i.kind === k) && i.status === "Pending").length;
  }
  set(i, s) {
    return __async(this, null, function* () {
      try {
        if (i.src === "reg")
          yield this.att.decide(i.id, s);
        else if (i.src === "exp")
          yield this.exp.decide(i.id, s);
        else if (i.src === "ts") {
          const [u, w] = i.id.split("|");
          let why = "";
          if (s === "Rejected") {
            why = window.prompt("Reason for rejecting this timesheet?") ?? "";
            if (!why.trim()) {
              this.toast.err("A reason is required to reject.");
              return;
            }
          }
          yield this.ts.decide(u, w, s, why);
        } else
          yield this.leave.decide(i.id, s);
        this.toast.ok(`${i.kind} ${s.toLowerCase()}.`);
      } catch (e) {
        this.toast.err(e.message);
      }
      this.items = this.load();
    });
  }
  load() {
    const n = (id) => this.tenant.user(id)?.name ?? "";
    return [
      ...this.leave.queue().filter((l) => l.status !== "Cancelled").map((l) => ({ id: l.id, src: "leave", kind: "Leave", status: l.status, name: n(l.userId), detail: `${l.type} leave, ${l.from} to ${l.to} (${l.days} day): ${l.reason}` })),
      ...this.att.queue().map((r) => ({ id: r.id, src: "reg", kind: "Regularization", status: r.status, name: n(r.userId), detail: `${r.category} on ${r.date}, ${r.in} to ${r.out}: ${r.reason}` })),
      ...this.exp.queue().filter((c) => c.status !== "Withdrawn").map((c) => ({ id: c.id, src: "exp", kind: "Expense", status: c.status === "Reimbursed" ? "Approved" : c.status, name: n(c.userId), detail: `${c.cat}, \u20B9${c.amount.toLocaleString("en-IN")} on ${c.date}: ${c.desc}` })),
      ...this.ts.queue().map((t) => ({ id: `${t.uid}|${t.week}`, src: "ts", kind: "Timesheet", status: t.sheet.status, name: n(t.uid), detail: `Week of ${t.week}: ${total(t.sheet)} hours on ${t.sheet.lines.length} project(s)` }))
    ];
  }
  static {
    this.\u0275fac = function ApprovalsComponent_Factory(t) {
      return new (t || _ApprovalsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ApprovalsComponent, selectors: [["app-approvals"]], decls: 7, vars: 2, consts: [["done", ""], [1, "mx-auto", "space-y-5"], [1, "font-display", "text-2xl", "font-extrabold"], [1, "flex", "gap-1", "overflow-x-auto", "rounded-xl", "bg-white", "p-1", "text-sm", "font-bold", "border", "border-ink/10", "w-fit"], ["class", "rounded-lg px-4 py-1.5", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], [1, "space-y-3"], ["class", "panel flex flex-col gap-3 sm:flex-row sm:items-center", 4, "ngFor", "ngForOf"], [1, "rounded-lg", "px-4", "py-1.5", 3, "click", "ngClass"], ["class", "ml-1 rounded-full bg-rose px-1.5 text-xs text-white", 4, "ngIf"], [1, "ml-1", "rounded-full", "bg-rose", "px-1.5", "text-xs", "text-white"], [1, "panel", "flex", "flex-col", "gap-3", "sm:flex-row", "sm:items-center"], [1, "flex-1"], [1, "font-bold"], [1, "ml-1", "rounded-full", "bg-brand-soft", "px-2", "py-0.5", "text-xs", "text-brand"], [1, "text-sm", "text-ink/60"], ["class", "flex gap-2", 4, "ngIf", "ngIfElse"], [1, "flex", "gap-2"], [1, "btn", "bg-rose/20", 3, "click"], [1, "btn-brand", 3, "click"], [1, "rounded-full", "px-3", "py-1", "text-xs", "font-bold", 3, "ngClass"]], template: function ApprovalsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 1)(1, "h1", 2);
        \u0275\u0275text(2, "Approvals");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "div", 3);
        \u0275\u0275template(4, ApprovalsComponent_button_4_Template, 3, 3, "button", 4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "ul", 5);
        \u0275\u0275template(6, ApprovalsComponent_li_6_Template, 11, 5, "li", 6);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(4);
        \u0275\u0275property("ngForOf", ctx.kinds);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngForOf", ctx.list);
      }
    }, dependencies: [NgClass, NgForOf, NgIf], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ApprovalsComponent, { className: "ApprovalsComponent", filePath: "src\\app\\approvals\\approvals.component.ts", lineNumber: 12 });
})();

// src/app/approvals/approvals-routing.module.ts
var routes = [{ path: "", component: ApprovalsComponent }];
var ApprovalsRoutingModule = class _ApprovalsRoutingModule {
  static {
    this.\u0275fac = function ApprovalsRoutingModule_Factory(t) {
      return new (t || _ApprovalsRoutingModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _ApprovalsRoutingModule });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
  }
};

// src/app/approvals/approvals.module.ts
var ApprovalsModule = class _ApprovalsModule {
  static {
    this.\u0275fac = function ApprovalsModule_Factory(t) {
      return new (t || _ApprovalsModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _ApprovalsModule });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [CommonModule, FormsModule, ApprovalsRoutingModule] });
  }
};
export {
  ApprovalsModule
};
//# sourceMappingURL=chunk-M5IJYQQX.js.map
