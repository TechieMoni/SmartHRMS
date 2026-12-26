import {
  ToastService
} from "./chunk-CP6NNRT3.js";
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
  DatePipe,
  NgForOf,
  NgIf,
  TalentApi,
  inject,
  isoDate,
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
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-MGKAZ666.js";
import {
  __async
} from "./chunk-67KAOBVB.js";

// src/app/reports/reports.component.ts
function ReportsComponent_article_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 20)(1, "div", 21)(2, "b");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 22);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "button", 23);
    \u0275\u0275listener("click", function ReportsComponent_article_16_Template_button_click_6_listener() {
      const r_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.run(r_r2));
    });
    \u0275\u0275text(7, "Preview");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 5);
    \u0275\u0275listener("click", function ReportsComponent_article_16_Template_button_click_8_listener() {
      const r_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.download(r_r2));
    });
    \u0275\u0275text(9, "Download CSV");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const r_r2 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(r_r2.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(r_r2.desc);
  }
}
function ReportsComponent_div_17_th_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const h_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(h_r4);
  }
}
function ReportsComponent_div_17_tr_8_td_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 33);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(c_r5);
  }
}
function ReportsComponent_div_17_tr_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 31);
    \u0275\u0275template(1, ReportsComponent_div_17_tr_8_td_1_Template, 2, 1, "td", 32);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r6 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", row_r6);
  }
}
function ReportsComponent_div_17_p_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 34);
    \u0275\u0275text(1, "Showing 20 rows. Download for the full report.");
    \u0275\u0275elementEnd();
  }
}
function ReportsComponent_div_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24)(1, "p", 25);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "table", 26)(4, "thead")(5, "tr");
    \u0275\u0275template(6, ReportsComponent_div_17_th_6_Template, 2, 1, "th", 27);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "tbody");
    \u0275\u0275template(8, ReportsComponent_div_17_tr_8_Template, 2, 1, "tr", 28);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(9, ReportsComponent_div_17_p_9_Template, 2, 0, "p", 29);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", ctx_r2.picked.name, " (", ctx_r2.preview.length - 1, " rows)");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngForOf", ctx_r2.preview[0]);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r2.preview.slice(1, 21));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.preview.length > 21);
  }
}
function ReportsComponent_div_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 35)(1, "span", 36)(2, "b");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 37);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "button", 38);
    \u0275\u0275listener("click", function ReportsComponent_div_22_Template_button_click_7_listener() {
      const s_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.removeSched(s_r8));
    });
    \u0275\u0275text(8, "Remove");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const s_r8 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.nameOf(s_r8.key));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", s_r8.freq, ", next ", \u0275\u0275pipeBind1(6, 3, s_r8.next), "");
  }
}
function ReportsComponent_p_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 39);
    \u0275\u0275text(1, "No schedules.");
    \u0275\u0275elementEnd();
  }
}
function ReportsComponent_div_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 40)(1, "span", 36);
    \u0275\u0275text(2);
    \u0275\u0275elementStart(3, "span", 37);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "button", 23);
    \u0275\u0275listener("click", function ReportsComponent_div_29_Template_button_click_6_listener() {
      const h_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.save(h_r10));
    });
    \u0275\u0275text(7, "Download");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const h_r10 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(h_r10.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(5, 2, h_r10.at, "d MMM, h:mm a"));
  }
}
function ReportsComponent_p_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 39);
    \u0275\u0275text(1, "Nothing generated yet.");
    \u0275\u0275elementEnd();
  }
}
function ReportsComponent_div_31_option_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 54);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r12 = ctx.$implicit;
    \u0275\u0275property("value", r_r12.key);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(r_r12.name);
  }
}
function ReportsComponent_div_31_p_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 55);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.error);
  }
}
function ReportsComponent_div_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 41)(1, "form", 42);
    \u0275\u0275listener("ngSubmit", function ReportsComponent_div_31_Template_form_ngSubmit_1_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.addSched());
    });
    \u0275\u0275elementStart(2, "h2", 43);
    \u0275\u0275text(3, "Schedule a report");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 22)(5, "span", 44);
    \u0275\u0275text(6, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275text(7, " marks required fields.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "label", 8);
    \u0275\u0275text(9, "Report ");
    \u0275\u0275elementStart(10, "span", 45);
    \u0275\u0275text(11, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "select", 46);
    \u0275\u0275twoWayListener("ngModelChange", function ReportsComponent_div_31_Template_select_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.sk, $event) || (ctx_r2.sk = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(13, "option", 47);
    \u0275\u0275text(14, "Choose a report");
    \u0275\u0275elementEnd();
    \u0275\u0275template(15, ReportsComponent_div_31_option_15_Template, 2, 2, "option", 48);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "label", 8);
    \u0275\u0275text(17, "How often");
    \u0275\u0275elementStart(18, "select", 49);
    \u0275\u0275twoWayListener("ngModelChange", function ReportsComponent_div_31_Template_select_ngModelChange_18_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.sf, $event) || (ctx_r2.sf = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(19, "option");
    \u0275\u0275text(20, "Daily");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "option");
    \u0275\u0275text(22, "Weekly");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "option");
    \u0275\u0275text(24, "Monthly");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(25, ReportsComponent_div_31_p_25_Template, 2, 1, "p", 50);
    \u0275\u0275elementStart(26, "div", 51)(27, "button", 52);
    \u0275\u0275listener("click", function ReportsComponent_div_31_Template_button_click_27_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext();
      ctx_r2.open = false;
      ctx_r2.error = "";
      return \u0275\u0275resetView(ctx_r2.fe = {});
    });
    \u0275\u0275text(28, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "button", 53);
    \u0275\u0275text(30, "Save schedule");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(12);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.sk);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r2.list);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.sf);
    \u0275\u0275advance(7);
    \u0275\u0275property("ngIf", ctx_r2.error);
  }
}
var parseCsv = (csv) => csv.split(/\r?\n/).filter(Boolean).map((line) => {
  const cells = [];
  let cur = "", q = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (q) {
      if (ch === '"' && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else if (ch === '"')
        q = false;
      else
        cur += ch;
    } else if (ch === '"')
      q = true;
    else if (ch === ",") {
      cells.push(cur);
      cur = "";
    } else
      cur += ch;
  }
  cells.push(cur);
  return cells;
});
var ReportsComponent = class _ReportsComponent {
  get scheds() {
    return (this.talent.schedules ?? []).map((s) => ({ id: s.id, key: this.fromApi(s.reportKey), freq: s.cadence, next: isoDate(/* @__PURE__ */ new Date()) }));
  }
  get hist() {
    return (this.talent.history ?? []).map((h) => ({ id: h.id, name: h.reportKey, at: Date.parse(h.at), csv: h.csvText ?? "" }));
  }
  constructor() {
    this.auth = inject(AuthService);
    this.talent = inject(TalentApi);
    this.toast = inject(ToastService);
    this.month = isoDate(/* @__PURE__ */ new Date()).slice(0, 7);
    this.picked = null;
    this.preview = [];
    this.open = false;
    this.sk = "";
    this.sf = "Weekly";
    this.error = "";
    this.fe = {};
    this.all = [
      { key: "dir", api: "employees", name: "Employee directory", desc: "Everyone with role, department and manager.", needs: "employees.all" },
      { key: "att", api: "attendance", name: "Attendance summary", desc: "Present, late, leave and absent days for a month.", needs: "employees.all", monthly: true },
      { key: "bal", api: "leave-balances", name: "Leave balances", desc: "Days left per leave type this year.", needs: "employees.all" },
      { key: "lv", api: "leave", name: "Leave requests", desc: "Every request with its outcome.", needs: "employees.all" },
      { key: "pay", api: "payroll", name: "Payroll register", desc: "Salary run for a month.", needs: "payroll.manage", monthly: true },
      { key: "exp", api: "expenses", name: "Expense claims", desc: "All claims and their status.", needs: "employees.all" },
      { key: "tsh", api: "timesheets", name: "Timesheet hours", desc: "Approved hours per person for a month.", needs: "employees.all", monthly: true },
      { key: "ast", api: "assets", name: "Asset register", desc: "Equipment and who holds it.", needs: "employees.manage" }
    ];
    this.list = this.all.filter((r) => this.auth.can(r.needs));
    void this.talent.loadReports();
  }
  fromApi(k) {
    return this.all.find((r) => r.api === k)?.key ?? k;
  }
  apiKey(k) {
    return this.all.find((r) => r.key === k)?.api ?? k;
  }
  name(k) {
    return this.all.find((r) => r.key === k)?.name ?? k;
  }
  run(r) {
    return __async(this, null, function* () {
      this.picked = r;
      try {
        this.preview = parseCsv(yield this.talent.reportCsv(r.api, r.monthly ? this.month : void 0));
      } catch (e) {
        this.toast.err(e.message);
        this.preview = [];
      }
    });
  }
  download(r) {
    return __async(this, null, function* () {
      try {
        const csv = yield this.talent.reportCsv(r.api, r.monthly ? this.month : void 0);
        const a = document.createElement("a");
        a.href = URL.createObjectURL(new Blob(["\uFEFF" + csv], { type: "text/csv" }));
        a.download = `${r.key}-${r.monthly ? this.month : isoDate(/* @__PURE__ */ new Date())}.csv`;
        a.click();
        URL.revokeObjectURL(a.href);
      } catch (e) {
        this.toast.err(e.message);
      }
    });
  }
  addSched() {
    return __async(this, null, function* () {
      this.error = "";
      if (!this.sk) {
        this.error = "Choose a report.";
        return;
      }
      try {
        yield this.talent.addSchedule(this.apiKey(this.sk), this.sf);
        this.open = false;
        this.sk = "";
        this.toast.ok("Schedule saved.");
      } catch (e) {
        this.error = e.message;
      }
    });
  }
  removeSched(s) {
    return __async(this, null, function* () {
      yield this.talent.deleteSchedule(s.id);
    });
  }
  nameOf(k) {
    return this.name(k);
  }
  save(h) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["\uFEFF" + h.csv], { type: "text/csv" }));
    a.download = h.name.replace(/[^\w-]+/g, "-") + ".csv";
    a.click();
    URL.revokeObjectURL(a.href);
  }
  static {
    this.\u0275fac = function ReportsComponent_Factory(t) {
      return new (t || _ReportsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ReportsComponent, selectors: [["ng-component"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 32, vars: 8, consts: [[1, "mx-auto", "space-y-5"], [1, "flex", "flex-col", "gap-3", "sm:flex-row", "sm:items-end", "sm:justify-between"], [1, "text-xs", "font-bold", "uppercase", "tracking-[0.18em]", "text-brand"], [1, "mt-1", "font-display", "text-3xl", "font-extrabold"], [1, "mt-1", "text-sm", "text-ink/50"], [1, "btn-brand", 3, "click"], [1, "grid", "items-start", "gap-5", "xl:grid-cols-3"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5", "shadow-[0_16px_40px_rgba(23,19,46,.05)]", "xl:col-span-2", "space-y-2"], [1, "block", "text-sm", "font-bold"], ["type", "month", "name", "month", 1, "input", "mt-1", "max-w-48", 3, "ngModelChange", "ngModel"], ["class", "flex flex-wrap items-center gap-3 rounded-2xl border border-ink/5 p-3", 4, "ngFor", "ngForOf"], ["class", "overflow-x-auto rounded-2xl bg-paper p-3", 4, "ngIf"], [1, "space-y-5"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5", "shadow-[0_16px_40px_rgba(23,19,46,.05)]"], [1, "font-display", "text-lg", "font-extrabold"], ["class", "mt-2 flex items-center gap-2 rounded-xl bg-paper p-3 text-sm", 4, "ngFor", "ngForOf"], ["class", "mt-3 text-sm text-ink/50", 4, "ngIf"], [1, "mt-3", "text-xs", "text-ink/50"], ["class", "mt-2 flex items-center gap-2 text-sm", 4, "ngFor", "ngForOf"], ["class", "fixed inset-0 z-50 grid place-items-center bg-ink/60 p-4 backdrop-blur-md", 4, "ngIf"], [1, "flex", "flex-wrap", "items-center", "gap-3", "rounded-2xl", "border", "border-ink/5", "p-3"], [1, "min-w-0", "flex-1"], [1, "text-xs", "text-ink/50"], [1, "btn-ghost", 3, "click"], [1, "overflow-x-auto", "rounded-2xl", "bg-paper", "p-3"], [1, "mb-2", "text-sm", "font-bold"], [1, "w-full", "min-w-[500px]", "text-left", "text-xs"], ["class", "pb-2 pr-3", 4, "ngFor", "ngForOf"], ["class", "border-t border-ink/5", 4, "ngFor", "ngForOf"], ["class", "mt-2 text-xs text-ink/50", 4, "ngIf"], [1, "pb-2", "pr-3"], [1, "border-t", "border-ink/5"], ["class", "py-1.5 pr-3", 4, "ngFor", "ngForOf"], [1, "py-1.5", "pr-3"], [1, "mt-2", "text-xs", "text-ink/50"], [1, "mt-2", "flex", "items-center", "gap-2", "rounded-xl", "bg-paper", "p-3", "text-sm"], [1, "flex-1"], [1, "block", "text-xs", "text-ink/50"], [1, "text-xs", "font-bold", "text-rose", 3, "click"], [1, "mt-3", "text-sm", "text-ink/50"], [1, "mt-2", "flex", "items-center", "gap-2", "text-sm"], [1, "fixed", "inset-0", "z-50", "grid", "place-items-center", "bg-ink/60", "p-4", "backdrop-blur-md"], [1, "max-h-[90dvh]", "w-full", "max-w-md", "space-y-3", "overflow-y-auto", "rounded-[28px]", "bg-white", "p-6", "shadow-2xl", 3, "ngSubmit"], [1, "font-display", "text-2xl", "font-extrabold"], [1, "text-rose"], ["aria-hidden", "true", 1, "text-rose"], ["name", "sk", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], ["value", ""], [3, "value", 4, "ngFor", "ngForOf"], ["name", "sf", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], ["class", "rounded-xl bg-rose/10 px-3 py-2 text-sm font-bold text-rose", "role", "alert", 4, "ngIf"], [1, "flex", "justify-end", "gap-2"], ["type", "button", 1, "btn-ghost", 3, "click"], [1, "btn-brand"], [3, "value"], ["role", "alert", 1, "rounded-xl", "bg-rose/10", "px-3", "py-2", "text-sm", "font-bold", "text-rose"]], template: function ReportsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "p", 2);
        \u0275\u0275text(4, "People");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "h1", 3);
        \u0275\u0275text(6, "Reports");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "p", 4);
        \u0275\u0275text(8, "Run a report, download it as CSV, or schedule it.");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "button", 5);
        \u0275\u0275listener("click", function ReportsComponent_Template_button_click_9_listener() {
          ctx.open = true;
          return ctx.error = "";
        });
        \u0275\u0275text(10, "Schedule a report");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(11, "div", 6)(12, "section", 7)(13, "label", 8);
        \u0275\u0275text(14, "Month (for monthly reports)");
        \u0275\u0275elementStart(15, "input", 9);
        \u0275\u0275twoWayListener("ngModelChange", function ReportsComponent_Template_input_ngModelChange_15_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.month, $event) || (ctx.month = $event);
          return $event;
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275template(16, ReportsComponent_article_16_Template, 10, 2, "article", 10)(17, ReportsComponent_div_17_Template, 10, 5, "div", 11);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "div", 12)(19, "section", 13)(20, "h2", 14);
        \u0275\u0275text(21, "Schedules");
        \u0275\u0275elementEnd();
        \u0275\u0275template(22, ReportsComponent_div_22_Template, 9, 5, "div", 15)(23, ReportsComponent_p_23_Template, 2, 0, "p", 16);
        \u0275\u0275elementStart(24, "p", 17);
        \u0275\u0275text(25, "Scheduled reports are generated when someone opens this page. Email delivery needs the backend.");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(26, "section", 13)(27, "h2", 14);
        \u0275\u0275text(28, "Generated reports");
        \u0275\u0275elementEnd();
        \u0275\u0275template(29, ReportsComponent_div_29_Template, 8, 5, "div", 18)(30, ReportsComponent_p_30_Template, 2, 0, "p", 16);
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(31, ReportsComponent_div_31_Template, 31, 4, "div", 19);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(15);
        \u0275\u0275twoWayProperty("ngModel", ctx.month);
        \u0275\u0275advance();
        \u0275\u0275property("ngForOf", ctx.list);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.picked);
        \u0275\u0275advance(5);
        \u0275\u0275property("ngForOf", ctx.scheds);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.scheds.length);
        \u0275\u0275advance(6);
        \u0275\u0275property("ngForOf", ctx.hist);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.hist.length);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.open);
      }
    }, dependencies: [CommonModule, NgForOf, NgIf, DatePipe, FormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, NgModel, NgForm], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ReportsComponent, { className: "ReportsComponent", filePath: "src\\app\\reports\\reports.component.ts", lineNumber: 23 });
})();
export {
  ReportsComponent
};
//# sourceMappingURL=chunk-RAUMY7AO.js.map
