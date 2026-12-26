import {
  ToastService
} from "./chunk-CP6NNRT3.js";
import {
  DefaultValueAccessor,
  FormsModule,
  MinValidator,
  NgControlStatus,
  NgModel,
  NumberValueAccessor
} from "./chunk-FS3PD3K5.js";
import {
  CommonModule,
  NgForOf,
  NgIf,
  SettingsService,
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
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-67KAOBVB.js";

// src/app/admin/settings.component.ts
function SettingsComponent_p_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.fe["hours"]);
  }
}
function SettingsComponent_p_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.fe["grace"]);
  }
}
function SettingsComponent_label_37_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 27)(1, "input", 28);
    \u0275\u0275listener("change", function SettingsComponent_label_37_Template_input_change_1_listener() {
      const i_r3 = \u0275\u0275restoreView(_r2).index;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.toggleOff(i_r3));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r4 = ctx.$implicit;
    const i_r3 = ctx.index;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r0.s.weeklyOff.includes(i_r3));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(d_r4);
  }
}
function SettingsComponent_p_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 29);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.fe["off"]);
  }
}
function SettingsComponent_label_42_span_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r6 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.fe["q" + t_r6]);
  }
}
function SettingsComponent_label_42_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 15);
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "input", 30);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsComponent_label_42_Template_input_ngModelChange_2_listener($event) {
      const t_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.s.quotas[t_r6], $event) || (ctx_r0.s.quotas[t_r6] = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, SettingsComponent_label_42_span_3_Template, 2, 1, "span", 14);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r6 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", t_r6, " leave");
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.s.quotas[t_r6]);
    \u0275\u0275property("name", "q" + t_r6);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.fe["q" + t_r6]);
  }
}
function SettingsComponent_span_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 31);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.fe["pf"]);
  }
}
function SettingsComponent_span_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 31);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.fe["esi"]);
  }
}
function SettingsComponent_span_57_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 31);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.fe["pt"]);
  }
}
var SettingsComponent = class _SettingsComponent {
  constructor() {
    this.svc = inject(SettingsService);
    this.toast = inject(ToastService);
    this.s = structuredClone(this.svc.get());
    this.fe = {};
    this.error = "";
    this.days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    this.types = Object.keys(this.s.quotas);
  }
  toggleOff(d) {
    this.s.weeklyOff = this.s.weeklyOff.includes(d) ? this.s.weeklyOff.filter((x) => x !== d) : [...this.s.weeklyOff, d];
  }
  save() {
    return __async(this, null, function* () {
      this.fe = {};
      const s = this.s;
      if (!s.workStart || !s.workEnd)
        this.fe["hours"] = "Enter both start and end times.";
      else if (s.workEnd <= s.workStart)
        this.fe["hours"] = "End time must be after start time.";
      if (!(s.graceMinutes >= 0 && s.graceMinutes <= 120))
        this.fe["grace"] = "Enter 0 to 120 minutes.";
      if (s.weeklyOff.length > 3)
        this.fe["off"] = "Choose at most 3 weekly off days.";
      for (const t of this.types)
        if (!Number.isInteger(+s.quotas[t]) || +s.quotas[t] < 0 || +s.quotas[t] > 60)
          this.fe["q" + t] = "Whole days, 0 to 60.";
      if (!(s.pfCeiling > 0))
        this.fe["pf"] = "Enter an amount above 0.";
      if (!(s.esiLimit > 0))
        this.fe["esi"] = "Enter an amount above 0.";
      if (!(s.ptMonthly >= 0))
        this.fe["pt"] = "Enter 0 or more.";
      if (Object.keys(this.fe).length) {
        this.toast.err("Please fix the highlighted fields.");
        return;
      }
      try {
        yield this.svc.save(__spreadProps(__spreadValues({}, s), { graceMinutes: +s.graceMinutes, pfCeiling: +s.pfCeiling, esiLimit: +s.esiLimit, ptMonthly: +s.ptMonthly, quotas: Object.fromEntries(this.types.map((t) => [t, +s.quotas[t]])) }));
        this.toast.ok("Settings saved. They apply from now on.");
      } catch (e) {
        this.toast.err(e.message);
      }
    });
  }
  static {
    this.\u0275fac = function SettingsComponent_Factory(t) {
      return new (t || _SettingsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SettingsComponent, selectors: [["ng-component"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 60, vars: 14, consts: [[1, "mx-auto", "space-y-5"], [1, "flex", "flex-col", "gap-3", "sm:flex-row", "sm:items-end", "sm:justify-between"], [1, "text-xs", "font-bold", "uppercase", "tracking-[0.18em]", "text-brand"], [1, "mt-1", "font-display", "text-3xl", "font-extrabold"], [1, "mt-1", "text-sm", "text-ink/50"], [1, "btn-brand", 3, "click"], [1, "grid", "items-start", "gap-5", "xl:grid-cols-3"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5", "shadow-[0_16px_40px_rgba(23,19,46,.05)]", "space-y-3"], [1, "font-display", "text-lg", "font-extrabold"], [1, "grid", "grid-cols-2", "gap-3"], [1, "text-sm", "font-bold"], [1, "text-rose"], ["type", "time", "name", "ws", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], ["type", "time", "name", "we", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], ["class", "text-xs font-bold text-rose", "role", "alert", 4, "ngIf"], [1, "block", "text-sm", "font-bold"], ["type", "number", "min", "0", "name", "gr", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], [1, "mt-2", "flex", "flex-wrap", "gap-2"], ["class", "flex items-center gap-2 rounded-xl border border-ink/10 px-3 py-2 text-sm font-bold", 4, "ngFor", "ngForOf"], ["class", "mt-1 text-xs font-bold text-rose", "role", "alert", 4, "ngIf"], ["class", "block text-sm font-bold", 4, "ngFor", "ngForOf"], ["type", "number", "name", "pf", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], ["class", "text-xs font-bold text-rose", 4, "ngIf"], ["type", "number", "name", "esi", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], ["type", "number", "name", "pt", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], [1, "text-xs", "text-ink/50"], ["role", "alert", 1, "text-xs", "font-bold", "text-rose"], [1, "flex", "items-center", "gap-2", "rounded-xl", "border", "border-ink/10", "px-3", "py-2", "text-sm", "font-bold"], ["type", "checkbox", 1, "accent-brand", 3, "change", "checked"], ["role", "alert", 1, "mt-1", "text-xs", "font-bold", "text-rose"], ["type", "number", "min", "0", 1, "input", "mt-1", 3, "ngModelChange", "ngModel", "name"], [1, "text-xs", "font-bold", "text-rose"]], template: function SettingsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "p", 2);
        \u0275\u0275text(4, "Administration");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "h1", 3);
        \u0275\u0275text(6, "Settings");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "p", 4);
        \u0275\u0275text(8, "Company policies used by Leave, Attendance and Payroll.");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "button", 5);
        \u0275\u0275listener("click", function SettingsComponent_Template_button_click_9_listener() {
          return ctx.save();
        });
        \u0275\u0275text(10, "Save settings");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(11, "div", 6)(12, "section", 7)(13, "h2", 8);
        \u0275\u0275text(14, "Working time");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "div", 9)(16, "label", 10);
        \u0275\u0275text(17, "Start ");
        \u0275\u0275elementStart(18, "span", 11);
        \u0275\u0275text(19, "*");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(20, "input", 12);
        \u0275\u0275twoWayListener("ngModelChange", function SettingsComponent_Template_input_ngModelChange_20_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.s.workStart, $event) || (ctx.s.workStart = $event);
          return $event;
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(21, "label", 10);
        \u0275\u0275text(22, "End ");
        \u0275\u0275elementStart(23, "span", 11);
        \u0275\u0275text(24, "*");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(25, "input", 13);
        \u0275\u0275twoWayListener("ngModelChange", function SettingsComponent_Template_input_ngModelChange_25_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.s.workEnd, $event) || (ctx.s.workEnd = $event);
          return $event;
        });
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(26, SettingsComponent_p_26_Template, 2, 1, "p", 14);
        \u0275\u0275elementStart(27, "label", 15);
        \u0275\u0275text(28, "Late after (grace, minutes) ");
        \u0275\u0275elementStart(29, "span", 11);
        \u0275\u0275text(30, "*");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(31, "input", 16);
        \u0275\u0275twoWayListener("ngModelChange", function SettingsComponent_Template_input_ngModelChange_31_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.s.graceMinutes, $event) || (ctx.s.graceMinutes = $event);
          return $event;
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275template(32, SettingsComponent_p_32_Template, 2, 1, "p", 14);
        \u0275\u0275elementStart(33, "fieldset")(34, "legend", 10);
        \u0275\u0275text(35, "Weekly off");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(36, "div", 17);
        \u0275\u0275template(37, SettingsComponent_label_37_Template, 3, 2, "label", 18);
        \u0275\u0275elementEnd();
        \u0275\u0275template(38, SettingsComponent_p_38_Template, 2, 1, "p", 19);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(39, "section", 7)(40, "h2", 8);
        \u0275\u0275text(41, "Leave policy (days per year)");
        \u0275\u0275elementEnd();
        \u0275\u0275template(42, SettingsComponent_label_42_Template, 4, 4, "label", 20);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(43, "section", 7)(44, "h2", 8);
        \u0275\u0275text(45, "Payroll statutory");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(46, "label", 15);
        \u0275\u0275text(47, "PF wage ceiling (\u20B9)");
        \u0275\u0275elementStart(48, "input", 21);
        \u0275\u0275twoWayListener("ngModelChange", function SettingsComponent_Template_input_ngModelChange_48_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.s.pfCeiling, $event) || (ctx.s.pfCeiling = $event);
          return $event;
        });
        \u0275\u0275elementEnd();
        \u0275\u0275template(49, SettingsComponent_span_49_Template, 2, 1, "span", 22);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(50, "label", 15);
        \u0275\u0275text(51, "ESI gross limit (\u20B9)");
        \u0275\u0275elementStart(52, "input", 23);
        \u0275\u0275twoWayListener("ngModelChange", function SettingsComponent_Template_input_ngModelChange_52_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.s.esiLimit, $event) || (ctx.s.esiLimit = $event);
          return $event;
        });
        \u0275\u0275elementEnd();
        \u0275\u0275template(53, SettingsComponent_span_53_Template, 2, 1, "span", 22);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(54, "label", 15);
        \u0275\u0275text(55, "Professional tax per month (\u20B9)");
        \u0275\u0275elementStart(56, "input", 24);
        \u0275\u0275twoWayListener("ngModelChange", function SettingsComponent_Template_input_ngModelChange_56_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.s.ptMonthly, $event) || (ctx.s.ptMonthly = $event);
          return $event;
        });
        \u0275\u0275elementEnd();
        \u0275\u0275template(57, SettingsComponent_span_57_Template, 2, 1, "span", 22);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(58, "p", 25);
        \u0275\u0275text(59, "Confirm these with your accountant. Changes apply to payroll drafts you prepare from now on, not to locked runs.");
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(20);
        \u0275\u0275twoWayProperty("ngModel", ctx.s.workStart);
        \u0275\u0275advance(5);
        \u0275\u0275twoWayProperty("ngModel", ctx.s.workEnd);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.fe["hours"]);
        \u0275\u0275advance(5);
        \u0275\u0275twoWayProperty("ngModel", ctx.s.graceMinutes);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.fe["grace"]);
        \u0275\u0275advance(5);
        \u0275\u0275property("ngForOf", ctx.days);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.fe["off"]);
        \u0275\u0275advance(4);
        \u0275\u0275property("ngForOf", ctx.types);
        \u0275\u0275advance(6);
        \u0275\u0275twoWayProperty("ngModel", ctx.s.pfCeiling);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.fe["pf"]);
        \u0275\u0275advance(3);
        \u0275\u0275twoWayProperty("ngModel", ctx.s.esiLimit);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.fe["esi"]);
        \u0275\u0275advance(3);
        \u0275\u0275twoWayProperty("ngModel", ctx.s.ptMonthly);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.fe["pt"]);
      }
    }, dependencies: [CommonModule, NgForOf, NgIf, FormsModule, DefaultValueAccessor, NumberValueAccessor, NgControlStatus, MinValidator, NgModel], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SettingsComponent, { className: "SettingsComponent", filePath: "src\\app\\admin\\settings.component.ts", lineNumber: 8 });
})();
export {
  SettingsComponent
};
//# sourceMappingURL=chunk-QXVBNFPC.js.map
