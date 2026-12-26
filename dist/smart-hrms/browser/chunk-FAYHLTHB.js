import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
} from "./chunk-FS3PD3K5.js";
import {
  AuditService,
  CommonModule,
  DatePipe,
  NgForOf,
  NgIf,
  inject,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-MGKAZ666.js";
import "./chunk-67KAOBVB.js";

// src/app/admin/audit.component.ts
function AuditComponent_option_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(p_r1);
  }
}
function AuditComponent_div_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15)(1, "span", 16);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "b", 17);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 18);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 19);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const e_r2 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(3, 4, e_r2.at, "d MMM y, h:mm a"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(e_r2.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(e_r2.action);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(e_r2.detail);
  }
}
function AuditComponent_p_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 20);
    \u0275\u0275text(1, "Nothing recorded yet.");
    \u0275\u0275elementEnd();
  }
}
var AuditComponent = class _AuditComponent {
  constructor() {
    this.entries = inject(AuditService).list();
    this.q = "";
    this.who = "";
  }
  get people() {
    return [...new Set(this.entries.map((e) => e.name))];
  }
  get shown() {
    const q = this.q.toLowerCase();
    return this.entries.filter((e) => (!this.who || e.name === this.who) && (e.action + e.detail).toLowerCase().includes(q));
  }
  exportCsv() {
    const c = (v) => `"${v.replace(/"/g, '""')}"`;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([["When,Who,Action,Detail", ...this.shown.map((e) => [new Date(e.at).toISOString(), e.name, e.action, e.detail].map(c).join(","))].join("\r\n")], { type: "text/csv" }));
    a.download = "audit-log.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  }
  static {
    this.\u0275fac = function AuditComponent_Factory(t) {
      return new (t || _AuditComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AuditComponent, selectors: [["ng-component"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 21, vars: 5, consts: [[1, "mx-auto", "space-y-5"], [1, "flex", "flex-col", "gap-3", "sm:flex-row", "sm:items-end", "sm:justify-between"], [1, "text-xs", "font-bold", "uppercase", "tracking-[0.18em]", "text-brand"], [1, "mt-1", "font-display", "text-3xl", "font-extrabold"], [1, "mt-1", "text-sm", "text-ink/50"], [1, "btn-ghost", 3, "click"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5", "shadow-[0_16px_40px_rgba(23,19,46,.05)]"], [1, "flex", "flex-col", "gap-3", "sm:flex-row"], ["placeholder", "Search actions", 1, "input", "sm:max-w-xs", 3, "ngModelChange", "ngModel"], ["aria-label", "Person", 1, "input", "sm:max-w-52", 3, "ngModelChange", "ngModel"], ["value", ""], [4, "ngFor", "ngForOf"], [1, "mt-4", "divide-y", "divide-ink/5"], ["class", "flex flex-wrap items-center gap-3 py-3 text-sm", 4, "ngFor", "ngForOf"], ["class", "py-10 text-center text-sm text-ink/50", 4, "ngIf"], [1, "flex", "flex-wrap", "items-center", "gap-3", "py-3", "text-sm"], [1, "w-40", "text-xs", "text-ink/50"], [1, "w-44"], [1, "font-bold", "text-brand"], [1, "text-ink/60"], [1, "py-10", "text-center", "text-sm", "text-ink/50"]], template: function AuditComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "p", 2);
        \u0275\u0275text(4, "Administration");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "h1", 3);
        \u0275\u0275text(6, "Audit log");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "p", 4);
        \u0275\u0275text(8, "Who changed what, most recent first.");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "button", 5);
        \u0275\u0275listener("click", function AuditComponent_Template_button_click_9_listener() {
          return ctx.exportCsv();
        });
        \u0275\u0275text(10, "Export CSV");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(11, "section", 6)(12, "div", 7)(13, "input", 8);
        \u0275\u0275twoWayListener("ngModelChange", function AuditComponent_Template_input_ngModelChange_13_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.q, $event) || (ctx.q = $event);
          return $event;
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "select", 9);
        \u0275\u0275twoWayListener("ngModelChange", function AuditComponent_Template_select_ngModelChange_14_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.who, $event) || (ctx.who = $event);
          return $event;
        });
        \u0275\u0275elementStart(15, "option", 10);
        \u0275\u0275text(16, "Everyone");
        \u0275\u0275elementEnd();
        \u0275\u0275template(17, AuditComponent_option_17_Template, 2, 1, "option", 11);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(18, "div", 12);
        \u0275\u0275template(19, AuditComponent_div_19_Template, 10, 7, "div", 13);
        \u0275\u0275elementEnd();
        \u0275\u0275template(20, AuditComponent_p_20_Template, 2, 0, "p", 14);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(13);
        \u0275\u0275twoWayProperty("ngModel", ctx.q);
        \u0275\u0275advance();
        \u0275\u0275twoWayProperty("ngModel", ctx.who);
        \u0275\u0275advance(3);
        \u0275\u0275property("ngForOf", ctx.people);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngForOf", ctx.shown);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.shown.length);
      }
    }, dependencies: [CommonModule, NgForOf, NgIf, DatePipe, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AuditComponent, { className: "AuditComponent", filePath: "src\\app\\admin\\audit.component.ts", lineNumber: 7 });
})();
export {
  AuditComponent
};
//# sourceMappingURL=chunk-FAYHLTHB.js.map
