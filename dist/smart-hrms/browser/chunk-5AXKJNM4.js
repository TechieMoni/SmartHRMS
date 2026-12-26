import {
  ToastService
} from "./chunk-CP6NNRT3.js";
import {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormsModule,
  MaxLengthValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  NgSelectOption,
  RadioControlValueAccessor,
  RequiredValidator,
  SelectControlValueAccessor,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-FS3PD3K5.js";
import {
  RouterModule
} from "./chunk-WUANADL7.js";
import {
  CommonModule,
  DatePipe,
  LeaveService,
  NgClass,
  NgForOf,
  NgIf,
  inject,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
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

// src/app/leave/leave.component.ts
var _c0 = () => ["All", "Pending", "Approved", "Rejected"];
function LeaveComponent_article_13__svg_svg_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "svg", 12);
    \u0275\u0275element(1, "path", 61);
    \u0275\u0275elementEnd();
  }
}
function LeaveComponent_article_13__svg_svg_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "svg", 12);
    \u0275\u0275element(1, "path", 62);
    \u0275\u0275elementEnd();
  }
}
function LeaveComponent_article_13__svg_svg_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "svg", 12);
    \u0275\u0275element(1, "path", 63);
    \u0275\u0275elementEnd();
  }
}
function LeaveComponent_article_13__svg_svg_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "svg", 12);
    \u0275\u0275element(1, "circle", 64)(2, "path", 65);
    \u0275\u0275elementEnd();
  }
}
function LeaveComponent_article_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 50);
    \u0275\u0275element(1, "span", 51);
    \u0275\u0275elementStart(2, "div", 52)(3, "p", 53);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 54);
    \u0275\u0275template(6, LeaveComponent_article_13__svg_svg_6_Template, 2, 0, "svg", 55)(7, LeaveComponent_article_13__svg_svg_7_Template, 2, 0, "svg", 55)(8, LeaveComponent_article_13__svg_svg_8_Template, 2, 0, "svg", 55)(9, LeaveComponent_article_13__svg_svg_9_Template, 3, 0, "svg", 55);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "p", 56);
    \u0275\u0275text(11);
    \u0275\u0275elementStart(12, "span", 57);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "p", 58);
    \u0275\u0275text(15, "days available");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 59);
    \u0275\u0275element(17, "div", 60);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const b_r1 = ctx.$implicit;
    \u0275\u0275property("ngClass", b_r1.color);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(b_r1.type);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", b_r1.icon === "calendar");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", b_r1.icon === "heart");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", b_r1.icon === "spark");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", b_r1.icon === "clock");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(b_r1.left);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("/ ", b_r1.total, "");
    \u0275\u0275advance(4);
    \u0275\u0275styleProp("width", b_r1.left / b_r1.total * 100, "%");
  }
}
function LeaveComponent_div_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 66);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 67);
    \u0275\u0275element(2, "circle", 64)(3, "path", 68);
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", ctx_r1.error, " ");
  }
}
function LeaveComponent_div_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 69);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 70);
    \u0275\u0275element(2, "path", 71);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", ctx_r1.success, " ");
  }
}
function LeaveComponent_option_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 72);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const b_r3 = ctx.$implicit;
    \u0275\u0275property("value", b_r3.type);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(b_r3.type);
  }
}
function LeaveComponent_p_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 73);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.errors["from"]);
  }
}
function LeaveComponent_p_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 73);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.errors["to"]);
  }
}
function LeaveComponent_div_49_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 74)(1, "label", 75)(2, "input", 76);
    \u0275\u0275twoWayListener("ngModelChange", function LeaveComponent_div_49_Template_input_ngModelChange_2_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.halfPeriod, $event) || (ctx_r1.form.halfPeriod = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 77);
    \u0275\u0275text(4, "First half");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "label", 75)(6, "input", 78);
    \u0275\u0275twoWayListener("ngModelChange", function LeaveComponent_div_49_Template_input_ngModelChange_6_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.halfPeriod, $event) || (ctx_r1.form.halfPeriod = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 77);
    \u0275\u0275text(8, "Second half");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.halfPeriod);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.halfPeriod);
  }
}
function LeaveComponent_p_62_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 73);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.errors["reason"]);
  }
}
function LeaveComponent_button_75_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 79);
    \u0275\u0275listener("click", function LeaveComponent_button_75_Template_button_click_0_listener() {
      const status_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.filter = status_r6);
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const status_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r1.filter === status_r6 ? "bg-white text-brand shadow-sm" : "text-ink/45");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(status_r6);
  }
}
function LeaveComponent_article_77__svg_svg_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "svg", 12);
    \u0275\u0275element(1, "circle", 64)(2, "path", 65);
    \u0275\u0275elementEnd();
  }
}
function LeaveComponent_article_77__svg_svg_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "svg", 88);
    \u0275\u0275element(1, "path", 71);
    \u0275\u0275elementEnd();
  }
}
function LeaveComponent_article_77__svg_svg_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "svg", 88);
    \u0275\u0275element(1, "path", 89);
    \u0275\u0275elementEnd();
  }
}
function LeaveComponent_article_77_button_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 90);
    \u0275\u0275listener("click", function LeaveComponent_article_77_button_12_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const h_r8 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancel(h_r8));
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 40);
    \u0275\u0275element(2, "path", 89);
    \u0275\u0275elementEnd()();
  }
}
function LeaveComponent_article_77_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 80)(1, "span", 81);
    \u0275\u0275template(2, LeaveComponent_article_77__svg_svg_2_Template, 3, 0, "svg", 55)(3, LeaveComponent_article_77__svg_svg_3_Template, 2, 0, "svg", 82)(4, LeaveComponent_article_77__svg_svg_4_Template, 2, 0, "svg", 82);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 83)(6, "p", 84);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 85);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "span", 86);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275template(12, LeaveComponent_article_77_button_12_Template, 3, 0, "button", 87);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const h_r8 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", h_r8.status === "Approved" ? "bg-mint/25 text-ink" : h_r8.status === "Pending" ? "bg-sun/40 text-ink" : "bg-rose/20 text-rose");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", h_r8.status === "Pending");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", h_r8.status === "Approved");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", h_r8.status === "Rejected");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", h_r8.type, " leave");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(h_r8.dates);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.tone(h_r8.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(h_r8.status);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", h_r8.status === "Pending");
  }
}
function LeaveComponent_div_78_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 91)(1, "div")(2, "span", 92);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(3, "svg", 12);
    \u0275\u0275element(4, "path", 61);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(5, "p", 93);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 94);
    \u0275\u0275text(8, "Your matching leave history will appear here.");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("No ", ctx_r1.filter === "All" ? "" : ctx_r1.filter.toLowerCase() + " ", "requests");
  }
}
var STYLE = {
  Casual: ["bg-brand text-white", "calendar"],
  Sick: ["bg-mint text-ink", "heart"],
  Earned: ["bg-sun text-ink", "spark"],
  "Comp-off": ["bg-white text-ink border border-ink/10", "clock"]
};
var LeaveComponent = class _LeaveComponent {
  constructor() {
    this.leave = inject(LeaveService);
    this.toast = inject(ToastService);
    this.errors = {};
    this.balances = [];
    this.form = { type: "Casual", from: "", to: "", reason: "", halfDay: false, halfPeriod: "First half" };
    this.history = [];
    this.error = "";
    this.success = "";
    this.filter = "All";
    this.today = (/* @__PURE__ */ new Date()).toLocaleDateString("en-CA");
    this.now = /* @__PURE__ */ new Date();
  }
  ngOnInit() {
    this.refresh();
  }
  get filteredHistory() {
    return this.history.filter((h) => this.filter === "All" || h.status === this.filter);
  }
  get leaveDays() {
    if (!this.form.from)
      return 0;
    const to = this.form.to || this.form.from;
    if (to < this.form.from)
      return 0;
    let n = 0;
    for (let d = /* @__PURE__ */ new Date(this.form.from + "T00:00Z"); d <= /* @__PURE__ */ new Date(to + "T00:00Z"); d.setUTCDate(d.getUTCDate() + 1))
      if (d.getUTCDay() % 6)
        n++;
    return this.form.halfDay && n ? 0.5 : n;
  }
  tone(s) {
    return s === "Approved" ? "bg-mint/25 text-ink" : s === "Pending" ? "bg-sun/40 text-ink" : "bg-rose/25 text-rose";
  }
  apply() {
    return __async(this, null, function* () {
      this.error = this.success = "";
      this.errors = {};
      const f = this.form;
      if (!f.from)
        this.errors["from"] = "Choose a start date.";
      else if (f.from < this.today)
        this.errors["from"] = "Leave cannot start in the past.";
      if (f.to && f.from && f.to < f.from)
        this.errors["to"] = "The end date is before the start date.";
      if (!f.reason.trim())
        this.errors["reason"] = "Tell your manager why you need leave.";
      if (Object.keys(this.errors).length) {
        this.error = "Please fix the highlighted fields.";
        this.toast.err(this.error);
        return;
      }
      try {
        yield this.leave.apply(f.type, f.from, f.to || f.from, f.reason, f.halfDay ? f.halfPeriod : void 0);
        this.form = { type: "Casual", from: "", to: "", reason: "", halfDay: false, halfPeriod: "First half" };
        this.success = "Leave request submitted successfully.";
        this.toast.ok(this.success);
        this.refresh();
      } catch (e) {
        this.error = e.message;
        this.toast.err(e.message);
      }
    });
  }
  cancel(item) {
    return __async(this, null, function* () {
      yield this.leave.cancel(item.id);
      this.success = "Pending leave request cancelled. Balance restored.";
      this.refresh();
    });
  }
  refresh() {
    this.balances = Object.entries(this.leave.quotas()).map(([type, total]) => ({ type, total, left: this.leave.balance(type), color: (STYLE[type] ?? STYLE["Casual"])[0], icon: (STYLE[type] ?? STYLE["Casual"])[1] }));
    const day = (s) => (/* @__PURE__ */ new Date(s + "T00:00")).toLocaleDateString("en-US", { day: "numeric", month: "short" });
    this.history = this.leave.mine().reverse().map((l) => __spreadProps(__spreadValues({}, l), { dates: (l.from === l.to ? day(l.from) : `${day(l.from)} \u2013 ${day(l.to)}`) + (l.halfDay ? ` \xB7 ${l.halfDay}` : "") }));
  }
  static {
    this.\u0275fac = function LeaveComponent_Factory(t) {
      return new (t || _LeaveComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LeaveComponent, selectors: [["app-leave"]], decls: 79, vars: 26, consts: [[1, "mx-auto", "space-y-5"], [1, "flex", "flex-col", "gap-3", "sm:flex-row", "sm:items-end", "sm:justify-between"], [1, "text-xs", "font-bold", "uppercase", "tracking-[0.18em]", "text-brand"], [1, "mt-1", "font-display", "text-3xl", "font-extrabold"], [1, "mt-1", "text-sm", "text-ink/50"], [1, "w-fit", "rounded-full", "border", "border-ink/10", "bg-white", "px-4", "py-2", "text-xs", "font-bold", "text-ink/55", "shadow-sm"], [1, "grid", "grid-cols-2", "gap-3", "lg:grid-cols-4", "lg:gap-5"], ["class", "group relative min-h-36 overflow-hidden rounded-[24px] p-4 transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-5", 3, "ngClass", 4, "ngFor", "ngForOf"], [1, "grid", "gap-5", "xl:grid-cols-[380px_1fr]"], [1, "h-fit", "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5", "shadow-[0_16px_40px_rgba(23,19,46,.05)]", "sm:p-6", 3, "ngSubmit"], [1, "flex", "items-center", "gap-3"], [1, "grid", "h-11", "w-11", "place-items-center", "rounded-2xl", "bg-brand-soft", "text-brand"], ["fill", "none", "stroke", "currentColor", "stroke-width", "1.9", "viewBox", "0 0 24 24", 1, "h-5", "w-5"], ["d", "M12 5v14M5 12h14"], [1, "text-xs", "font-bold", "uppercase", "tracking-[0.16em]", "text-brand"], [1, "mt-0.5", "font-display", "text-xl", "font-extrabold"], ["class", "mt-4 flex items-center gap-2 rounded-xl bg-rose/10 px-3 py-2.5 text-sm font-bold text-rose", "role", "alert", 4, "ngIf"], ["class", "mt-4 flex items-center gap-2 rounded-xl bg-mint/20 px-3 py-2.5 text-sm font-bold text-ink", "role", "status", 4, "ngIf"], [1, "mt-5", "block", "text-sm", "font-bold"], ["name", "type", 1, "input", "mt-1.5", 3, "ngModelChange", "ngModel"], [3, "value", 4, "ngFor", "ngForOf"], [1, "mt-4", "grid", "grid-cols-2", "gap-3"], [1, "block", "text-sm", "font-bold"], ["aria-hidden", "true", 1, "text-rose"], ["type", "date", "name", "from", "required", "", 1, "input", "mt-1.5", 3, "ngModelChange", "ngModel", "min"], ["class", "mt-1 text-xs font-bold text-rose", "role", "alert", 4, "ngIf"], ["type", "date", "name", "to", 1, "input", "mt-1.5", 3, "ngModelChange", "ngModel", "min"], [1, "mt-4", "rounded-2xl", "border", "border-ink/10", "bg-paper", "p-3"], [1, "flex", "items-center", "gap-3", "text-sm", "font-bold"], ["type", "checkbox", "name", "halfDay", 1, "h-4", "w-4", "accent-brand", 3, "ngModelChange", "ngModel"], [1, "flex-1"], [1, "text-xs", "text-ink/45"], ["class", "mt-3 grid grid-cols-2 gap-2", 4, "ngIf"], [1, "mt-4", "flex", "items-center", "justify-between", "rounded-xl", "bg-brand-soft/50", "px-3", "py-2.5"], [1, "text-xs", "font-bold", "text-ink/55"], [1, "font-display", "text-lg", "font-extrabold", "text-brand"], [1, "mt-4", "block", "text-sm", "font-bold"], ["rows", "3", "name", "reason", "maxlength", "300", "placeholder", "Briefly describe why you need leave...", 1, "input", "mt-1.5", "resize-none", 3, "ngModelChange", "ngModel"], [1, "mt-1", "block", "text-right", "text-[10px]", "font-bold", "text-ink/35"], ["type", "submit", 1, "btn-brand", "mt-2", "w-full", "py-3"], ["fill", "none", "stroke", "currentColor", "stroke-width", "2", "viewBox", "0 0 24 24", 1, "h-4", "w-4"], ["d", "M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"], [1, "min-w-0", "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-4", "shadow-[0_16px_40px_rgba(23,19,46,.05)]", "sm:p-6"], [1, "flex", "flex-col", "gap-4", "sm:flex-row", "sm:items-center", "sm:justify-between"], [1, "mt-1", "font-display", "text-xl", "font-extrabold"], [1, "flex", "w-fit", "gap-1", "rounded-xl", "bg-paper", "p-1", "text-xs", "font-bold"], ["type", "button", "class", "rounded-lg px-3 py-2 transition", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], [1, "mt-5", "space-y-2"], ["class", "group flex items-center gap-3 rounded-2xl border border-ink/5 p-3 transition hover:border-brand/10 hover:bg-brand-soft/20", 4, "ngFor", "ngForOf"], ["class", "grid min-h-64 place-items-center rounded-2xl border border-dashed border-ink/10 bg-paper/50 text-center", 4, "ngIf"], [1, "group", "relative", "min-h-36", "overflow-hidden", "rounded-[24px]", "p-4", "transition", "duration-300", "hover:-translate-y-1", "hover:shadow-lg", "sm:p-5", 3, "ngClass"], [1, "absolute", "-right-8", "-top-8", "h-24", "w-24", "rounded-full", "bg-white/20"], [1, "relative", "flex", "items-start", "justify-between"], [1, "text-sm", "font-bold", "opacity-70"], [1, "grid", "h-9", "w-9", "place-items-center", "rounded-xl", "bg-white/35"], ["class", "h-5 w-5", "fill", "none", "stroke", "currentColor", "stroke-width", "1.9", "viewBox", "0 0 24 24", 4, "ngIf"], [1, "relative", "mt-4", "font-display", "text-3xl", "font-extrabold", "sm:text-4xl"], [1, "ml-1", "text-base", "font-bold", "opacity-50"], [1, "mt-1", "text-xs", "font-bold", "opacity-60"], [1, "relative", "mt-3", "h-1.5", "overflow-hidden", "rounded-full", "bg-white/35"], [1, "h-full", "rounded-full", "bg-current", "opacity-70"], ["d", "M8 7V3m8 4V3M4 11h16M5 5h14v16H5z"], ["d", "M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 00-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 00-.1-7.8z"], ["d", "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3zm7 12l.7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7L19 15z"], ["cx", "12", "cy", "12", "r", "9"], ["d", "M12 7v5l3 2"], ["role", "alert", 1, "mt-4", "flex", "items-center", "gap-2", "rounded-xl", "bg-rose/10", "px-3", "py-2.5", "text-sm", "font-bold", "text-rose"], ["fill", "none", "stroke", "currentColor", "stroke-width", "2", "viewBox", "0 0 24 24", 1, "h-4", "w-4", "shrink-0"], ["d", "M12 8v5m0 4h.01"], ["role", "status", 1, "mt-4", "flex", "items-center", "gap-2", "rounded-xl", "bg-mint/20", "px-3", "py-2.5", "text-sm", "font-bold", "text-ink"], ["fill", "none", "stroke", "currentColor", "stroke-width", "2", "viewBox", "0 0 24 24", 1, "h-4", "w-4", "shrink-0", "text-brand"], ["d", "M5 12l4 4L19 6"], [3, "value"], ["role", "alert", 1, "mt-1", "text-xs", "font-bold", "text-rose"], [1, "mt-3", "grid", "grid-cols-2", "gap-2"], [1, "cursor-pointer"], ["type", "radio", "name", "halfPeriod", "value", "First half", 1, "peer", "sr-only", 3, "ngModelChange", "ngModel"], [1, "flex", "h-full", "items-center", "justify-center", "rounded-xl", "border", "border-ink/10", "bg-white", "px-3", "py-2.5", "text-xs", "font-extrabold", "text-ink/55", "peer-checked:border-brand", "peer-checked:bg-brand", "peer-checked:text-white"], ["type", "radio", "name", "halfPeriod", "value", "Second half", 1, "peer", "sr-only", 3, "ngModelChange", "ngModel"], ["type", "button", 1, "rounded-lg", "px-3", "py-2", "transition", 3, "click", "ngClass"], [1, "group", "flex", "items-center", "gap-3", "rounded-2xl", "border", "border-ink/5", "p-3", "transition", "hover:border-brand/10", "hover:bg-brand-soft/20"], [1, "grid", "h-11", "w-11", "shrink-0", "place-items-center", "rounded-2xl", 3, "ngClass"], ["class", "h-5 w-5", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "viewBox", "0 0 24 24", 4, "ngIf"], [1, "min-w-0", "flex-1"], [1, "font-extrabold"], [1, "mt-0.5", "text-xs", "text-ink/55"], [1, "rounded-full", "px-3", "py-1.5", "text-[11px]", "font-extrabold", 3, "ngClass"], ["type", "button", "class", "grid h-9 w-9 place-items-center rounded-xl text-ink/35 opacity-0 transition hover:bg-rose/10 hover:text-rose group-hover:opacity-100", "aria-label", "Cancel request", 3, "click", 4, "ngIf"], ["fill", "none", "stroke", "currentColor", "stroke-width", "2", "viewBox", "0 0 24 24", 1, "h-5", "w-5"], ["d", "M7 7l10 10M17 7L7 17"], ["type", "button", "aria-label", "Cancel request", 1, "grid", "h-9", "w-9", "place-items-center", "rounded-xl", "text-ink/35", "opacity-0", "transition", "hover:bg-rose/10", "hover:text-rose", "group-hover:opacity-100", 3, "click"], [1, "grid", "min-h-64", "place-items-center", "rounded-2xl", "border", "border-dashed", "border-ink/10", "bg-paper/50", "text-center"], [1, "mx-auto", "grid", "h-12", "w-12", "place-items-center", "rounded-2xl", "bg-brand-soft", "text-brand"], [1, "mt-3", "text-sm", "font-extrabold"], [1, "mt-1", "text-xs", "text-ink/45"]], template: function LeaveComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "p", 2);
        \u0275\u0275text(4, "Time away");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "h1", 3);
        \u0275\u0275text(6, "Leave Management");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "p", 4);
        \u0275\u0275text(8, "Plan time off and keep every request visible.");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "span", 5);
        \u0275\u0275text(10);
        \u0275\u0275pipe(11, "date");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(12, "div", 6);
        \u0275\u0275template(13, LeaveComponent_article_13_Template, 18, 10, "article", 7);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "div", 8)(15, "form", 9);
        \u0275\u0275listener("ngSubmit", function LeaveComponent_Template_form_ngSubmit_15_listener() {
          return ctx.apply();
        });
        \u0275\u0275elementStart(16, "div", 10)(17, "span", 11);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(18, "svg", 12);
        \u0275\u0275element(19, "path", 13);
        \u0275\u0275elementEnd()();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(20, "div")(21, "p", 14);
        \u0275\u0275text(22, "New request");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(23, "h2", 15);
        \u0275\u0275text(24, "Apply for leave");
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(25, LeaveComponent_div_25_Template, 5, 1, "div", 16)(26, LeaveComponent_div_26_Template, 4, 1, "div", 17);
        \u0275\u0275elementStart(27, "label", 18);
        \u0275\u0275text(28, "Leave type ");
        \u0275\u0275elementStart(29, "select", 19);
        \u0275\u0275twoWayListener("ngModelChange", function LeaveComponent_Template_select_ngModelChange_29_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.form.type, $event) || (ctx.form.type = $event);
          return $event;
        });
        \u0275\u0275template(30, LeaveComponent_option_30_Template, 2, 2, "option", 20);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(31, "div", 21)(32, "label", 22);
        \u0275\u0275text(33, "From ");
        \u0275\u0275elementStart(34, "span", 23);
        \u0275\u0275text(35, "*");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(36, "input", 24);
        \u0275\u0275twoWayListener("ngModelChange", function LeaveComponent_Template_input_ngModelChange_36_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.form.from, $event) || (ctx.form.from = $event);
          return $event;
        });
        \u0275\u0275elementEnd();
        \u0275\u0275template(37, LeaveComponent_p_37_Template, 2, 1, "p", 25);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(38, "label", 22);
        \u0275\u0275text(39, "To ");
        \u0275\u0275elementStart(40, "input", 26);
        \u0275\u0275twoWayListener("ngModelChange", function LeaveComponent_Template_input_ngModelChange_40_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.form.to, $event) || (ctx.form.to = $event);
          return $event;
        });
        \u0275\u0275elementEnd();
        \u0275\u0275template(41, LeaveComponent_p_41_Template, 2, 1, "p", 25);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(42, "div", 27)(43, "label", 28)(44, "input", 29);
        \u0275\u0275twoWayListener("ngModelChange", function LeaveComponent_Template_input_ngModelChange_44_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.form.halfDay, $event) || (ctx.form.halfDay = $event);
          return $event;
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(45, "span", 30);
        \u0275\u0275text(46, "Half-day leave");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(47, "span", 31);
        \u0275\u0275text(48, "Deduct 0.5 day");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(49, LeaveComponent_div_49_Template, 9, 2, "div", 32);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(50, "div", 33)(51, "span", 34);
        \u0275\u0275text(52, "Requested duration");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(53, "span", 35);
        \u0275\u0275text(54);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(55, "label", 36);
        \u0275\u0275text(56, "Reason ");
        \u0275\u0275elementStart(57, "span", 23);
        \u0275\u0275text(58, "*");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(59, "textarea", 37);
        \u0275\u0275twoWayListener("ngModelChange", function LeaveComponent_Template_textarea_ngModelChange_59_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.form.reason, $event) || (ctx.form.reason = $event);
          return $event;
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(60, "span", 38);
        \u0275\u0275text(61);
        \u0275\u0275elementEnd();
        \u0275\u0275template(62, LeaveComponent_p_62_Template, 2, 1, "p", 25);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(63, "button", 39);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(64, "svg", 40);
        \u0275\u0275element(65, "path", 41);
        \u0275\u0275elementEnd();
        \u0275\u0275text(66, " Send for approval ");
        \u0275\u0275elementEnd()();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(67, "section", 42)(68, "div", 43)(69, "div")(70, "p", 14);
        \u0275\u0275text(71, "Your history");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(72, "h2", 44);
        \u0275\u0275text(73, "Leave requests");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(74, "div", 45);
        \u0275\u0275template(75, LeaveComponent_button_75_Template, 2, 2, "button", 46);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(76, "div", 47);
        \u0275\u0275template(77, LeaveComponent_article_77_Template, 13, 9, "article", 48)(78, LeaveComponent_div_78_Template, 9, 1, "div", 49);
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(10);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(11, 22, ctx.now, "EEEE, d MMMM yyyy"));
        \u0275\u0275advance(3);
        \u0275\u0275property("ngForOf", ctx.balances);
        \u0275\u0275advance(12);
        \u0275\u0275property("ngIf", ctx.error);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.success);
        \u0275\u0275advance(3);
        \u0275\u0275twoWayProperty("ngModel", ctx.form.type);
        \u0275\u0275advance();
        \u0275\u0275property("ngForOf", ctx.balances);
        \u0275\u0275advance(6);
        \u0275\u0275twoWayProperty("ngModel", ctx.form.from);
        \u0275\u0275property("min", ctx.today);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.errors["from"]);
        \u0275\u0275advance(3);
        \u0275\u0275twoWayProperty("ngModel", ctx.form.to);
        \u0275\u0275property("min", ctx.form.from || ctx.today);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.errors["to"]);
        \u0275\u0275advance(3);
        \u0275\u0275twoWayProperty("ngModel", ctx.form.halfDay);
        \u0275\u0275advance(5);
        \u0275\u0275property("ngIf", ctx.form.halfDay);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate2("", ctx.leaveDays, " ", ctx.leaveDays === 1 || ctx.leaveDays === 0.5 ? "day" : "days", "");
        \u0275\u0275advance(5);
        \u0275\u0275twoWayProperty("ngModel", ctx.form.reason);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1("", ctx.form.reason.length, "/300");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.errors["reason"]);
        \u0275\u0275advance(13);
        \u0275\u0275property("ngForOf", \u0275\u0275pureFunction0(25, _c0));
        \u0275\u0275advance(2);
        \u0275\u0275property("ngForOf", ctx.filteredHistory);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.filteredHistory.length);
      }
    }, dependencies: [NgClass, NgForOf, NgIf, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, RadioControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, MaxLengthValidator, NgModel, NgForm, DatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LeaveComponent, { className: "LeaveComponent", filePath: "src\\app\\leave\\leave.component.ts", lineNumber: 11 });
})();

// src/app/leave/leave-routing.module.ts
var routes = [{ path: "", component: LeaveComponent }];
var LeaveRoutingModule = class _LeaveRoutingModule {
  static {
    this.\u0275fac = function LeaveRoutingModule_Factory(t) {
      return new (t || _LeaveRoutingModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _LeaveRoutingModule });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
  }
};

// src/app/leave/leave.module.ts
var LeaveModule = class _LeaveModule {
  static {
    this.\u0275fac = function LeaveModule_Factory(t) {
      return new (t || _LeaveModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _LeaveModule });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [CommonModule, FormsModule, LeaveRoutingModule] });
  }
};
export {
  LeaveModule
};
//# sourceMappingURL=chunk-5AXKJNM4.js.map
