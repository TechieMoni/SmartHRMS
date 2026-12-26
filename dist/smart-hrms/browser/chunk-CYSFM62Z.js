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
  AuthService,
  CommonModule,
  DecimalPipe,
  NgClass,
  NgForOf,
  NgIf,
  TalentApi,
  TenantService,
  inject,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵdefineComponent,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-MGKAZ666.js";
import {
  __async
} from "./chunk-67KAOBVB.js";

// src/app/declarations/declarations.component.ts
var _c0 = () => ["New", "Old"];
function DeclarationsComponent_button_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 9);
    \u0275\u0275listener("click", function DeclarationsComponent_button_10_Template_button_click_0_listener() {
      const t_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.tab = t_r2);
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r2.tab === t_r2 ? "bg-white text-brand shadow-sm" : "text-ink/50");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r2);
  }
}
function DeclarationsComponent_section_11_p_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 24);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Returned: ", ctx_r2.f.note, "");
  }
}
function DeclarationsComponent_section_11_button_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 25);
    \u0275\u0275listener("click", function DeclarationsComponent_section_11_button_8_Template_button_click_0_listener() {
      const r_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.f.regime = r_r6);
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r6 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", !ctx_r2.editable)("ngClass", ctx_r2.f.regime === r_r6 ? "border-brand bg-brand-soft text-brand" : "border-ink/10");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", r_r6, " tax regime");
  }
}
function DeclarationsComponent_section_11_p_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 26);
    \u0275\u0275text(1, "Most deductions do not apply under the new regime. You only need to declare rent paid.");
    \u0275\u0275elementEnd();
  }
}
function DeclarationsComponent_section_11_span_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 27);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.fe["rent"]);
  }
}
function DeclarationsComponent_section_11_ng_container_15_label_1_span_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 31);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const k_r8 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.fe[k_r8]);
  }
}
function DeclarationsComponent_section_11_ng_container_15_label_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 19);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "number");
    \u0275\u0275elementStart(3, "input", 29);
    \u0275\u0275twoWayListener("ngModelChange", function DeclarationsComponent_section_11_ng_container_15_label_1_Template_input_ngModelChange_3_listener($event) {
      const k_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r2.f[k_r8], $event) || (ctx_r2.f[k_r8] = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, DeclarationsComponent_section_11_ng_container_15_label_1_span_4_Template, 2, 1, "span", 30);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const k_r8 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", ctx_r2.caps[k_r8][1], " (max \u20B9", \u0275\u0275pipeBind1(2, 6, ctx_r2.caps[k_r8][0]), ")");
    \u0275\u0275advance(2);
    \u0275\u0275property("name", k_r8);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.f[k_r8]);
    \u0275\u0275property("disabled", !ctx_r2.editable);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.fe[k_r8]);
  }
}
function DeclarationsComponent_section_11_ng_container_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, DeclarationsComponent_section_11_ng_container_15_label_1_Template, 5, 8, "label", 28);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.keys);
  }
}
function DeclarationsComponent_section_11_button_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 32);
    \u0275\u0275listener("click", function DeclarationsComponent_section_11_button_16_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.submit());
    });
    \u0275\u0275text(1, "Submit for review");
    \u0275\u0275elementEnd();
  }
}
function DeclarationsComponent_section_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 10)(1, "div", 11)(2, "h2", 12);
    \u0275\u0275text(3, "My declaration");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 13);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(6, DeclarationsComponent_section_11_p_6_Template, 2, 1, "p", 14);
    \u0275\u0275elementStart(7, "div", 15);
    \u0275\u0275template(8, DeclarationsComponent_section_11_button_8_Template, 2, 3, "button", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, DeclarationsComponent_section_11_p_9_Template, 2, 0, "p", 17);
    \u0275\u0275elementStart(10, "div", 18)(11, "label", 19);
    \u0275\u0275text(12, "Annual rent paid (\u20B9)");
    \u0275\u0275elementStart(13, "input", 20);
    \u0275\u0275twoWayListener("ngModelChange", function DeclarationsComponent_section_11_Template_input_ngModelChange_13_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.f.rent, $event) || (ctx_r2.f.rent = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(14, DeclarationsComponent_section_11_span_14_Template, 2, 1, "span", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275template(15, DeclarationsComponent_section_11_ng_container_15_Template, 2, 1, "ng-container", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275template(16, DeclarationsComponent_section_11_button_16_Template, 2, 0, "button", 23);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.f.status);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.f.status === "Returned" && ctx_r2.f.note);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", \u0275\u0275pureFunction0(9, _c0));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.f.regime === "New");
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.f.rent);
    \u0275\u0275property("disabled", !ctx_r2.editable);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.fe["rent"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.f.regime === "Old");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.editable);
  }
}
function DeclarationsComponent_section_12_article_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 36)(1, "div", 37)(2, "div", 38)(3, "b");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 26);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "number");
    \u0275\u0275pipe(8, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "input", 39);
    \u0275\u0275twoWayListener("ngModelChange", function DeclarationsComponent_section_12_article_1_Template_input_ngModelChange_9_listener($event) {
      const d_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.note[d_r11.uid], $event) || (ctx_r2.note[d_r11.uid] = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "button", 32);
    \u0275\u0275listener("click", function DeclarationsComponent_section_12_article_1_Template_button_click_10_listener() {
      const d_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.decide(d_r11, "Approved"));
    });
    \u0275\u0275text(11, "Approve");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 40);
    \u0275\u0275listener("click", function DeclarationsComponent_section_12_article_1_Template_button_click_12_listener() {
      const d_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.decide(d_r11, "Returned"));
    });
    \u0275\u0275text(13, "Return");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const d_r11 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r2.who(d_r11.uid));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3("", d_r11.regime, " regime, deductions \u20B9", \u0275\u0275pipeBind1(7, 6, ctx_r2.total(d_r11)), ", rent \u20B9", \u0275\u0275pipeBind1(8, 8, d_r11.rent), "");
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.note[d_r11.uid]);
    \u0275\u0275attribute("aria-label", "Note for " + ctx_r2.who(d_r11.uid));
  }
}
function DeclarationsComponent_section_12_p_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 41);
    \u0275\u0275text(1, "No declarations waiting for review.");
    \u0275\u0275elementEnd();
  }
}
function DeclarationsComponent_section_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 33);
    \u0275\u0275template(1, DeclarationsComponent_section_12_article_1_Template, 14, 10, "article", 34)(2, DeclarationsComponent_section_12_p_2_Template, 2, 0, "p", 35);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.queue);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.queue.length);
  }
}
var CAPS = { c80: [15e4, "Section 80C"], loan: [2e5, "Home loan interest"], nps: [5e4, "NPS (80CCD 1B)"], med: [1e5, "Medical insurance"] };
var DeclarationsComponent = class _DeclarationsComponent {
  constructor() {
    this.talent = inject(TalentApi);
    this.auth = inject(AuthService);
    this.tenant = inject(TenantService);
    this.toast = inject(ToastService);
    this.fy = (() => {
      const d = /* @__PURE__ */ new Date(), y = d.getMonth() >= 3 ? d.getFullYear() : d.getFullYear() - 1;
      return `${y}-${String(y + 1).slice(2)}`;
    })();
    this.review = this.auth.can("payroll.manage");
    this.me = this.auth.currentUser.id;
    this.tab = "My declaration";
    this.tabs = this.review ? ["My declaration", "Review"] : ["My declaration"];
    this.fe = {};
    this.note = {};
    this.f = { uid: this.me, fy: this.fy, regime: "New", c80: 0, rent: 0, loan: 0, nps: 0, med: 0, status: "Draft" };
    this.caps = CAPS;
    this.keys = Object.keys(CAPS);
    void this.refresh();
  }
  get all() {
    return (this.talent.declarations ?? []).map((d) => this.map(d));
  }
  get editable() {
    return this.f.status === "Draft" || this.f.status === "Returned";
  }
  get queue() {
    return this.all.filter((d) => d.fy === this.fy && d.status === "Submitted");
  }
  who(id) {
    return this.tenant.user(id)?.name ?? "";
  }
  total(d) {
    return d.regime === "Old" ? d.c80 + d.loan + d.nps + d.med : 0;
  }
  map(d) {
    return { uid: d.userId ?? d.uid, fy: d.fy, regime: d.regime, c80: d.c80 ?? 0, rent: d.rent ?? 0, loan: d.loan ?? 0, nps: d.nps ?? 0, med: d.med ?? 0, status: d.status, note: d.note };
  }
  refresh() {
    return __async(this, null, function* () {
      yield this.talent.loadDeclarations();
      if (this.talent.declaration)
        this.f = this.map(this.talent.declaration);
    });
  }
  submit() {
    return __async(this, null, function* () {
      this.fe = {};
      const f = this.f;
      for (const k of this.keys) {
        const v = +f[k];
        if (!(v >= 0))
          this.fe[k] = "Enter 0 or more.";
        else if (f.regime === "Old" && v > CAPS[k][0])
          this.fe[k] = `Maximum \u20B9${CAPS[k][0].toLocaleString("en-IN")}.`;
      }
      if (!(+f.rent >= 0))
        this.fe["rent"] = "Enter 0 or more.";
      if (Object.keys(this.fe).length) {
        this.toast.err("Please fix the highlighted fields.");
        return;
      }
      try {
        yield this.talent.submitDeclaration(f);
        yield this.refresh();
        this.toast.ok("Declaration submitted for review.");
      } catch (e) {
        this.toast.err(e.message);
      }
    });
  }
  decide(d, status) {
    return __async(this, null, function* () {
      const n = (this.note[d.uid] ?? "").trim();
      if (status === "Returned" && !n) {
        this.toast.err("Add a note explaining what to correct.");
        return;
      }
      try {
        yield this.talent.decideDeclaration(d.uid, status === "Approved", n);
        this.toast.ok(`Declaration ${status.toLowerCase()}.`);
      } catch (e) {
        this.toast.err(e.message);
      }
    });
  }
  static {
    this.\u0275fac = function DeclarationsComponent_Factory(t) {
      return new (t || _DeclarationsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DeclarationsComponent, selectors: [["ng-component"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 13, vars: 4, consts: [[1, "mx-auto", "space-y-5"], [1, "flex", "flex-col", "gap-3", "sm:flex-row", "sm:items-end", "sm:justify-between"], [1, "text-xs", "font-bold", "uppercase", "tracking-[0.18em]", "text-brand"], [1, "mt-1", "font-display", "text-3xl", "font-extrabold"], [1, "mt-1", "text-sm", "text-ink/50"], [1, "flex", "w-fit", "flex-wrap", "gap-1", "rounded-xl", "bg-paper", "p-1", "text-sm", "font-bold"], ["type", "button", "class", "rounded-lg px-4 py-1.5", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], ["class", "rounded-[28px] border border-ink/10 bg-white p-5 shadow-[0_16px_40px_rgba(23,19,46,.05)] max-w-3xl space-y-4", 4, "ngIf"], ["class", "rounded-[28px] border border-ink/10 bg-white p-5 shadow-[0_16px_40px_rgba(23,19,46,.05)] space-y-2", 4, "ngIf"], ["type", "button", 1, "rounded-lg", "px-4", "py-1.5", 3, "click", "ngClass"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5", "shadow-[0_16px_40px_rgba(23,19,46,.05)]", "max-w-3xl", "space-y-4"], [1, "flex", "items-center", "gap-3"], [1, "flex-1", "font-display", "text-lg", "font-extrabold"], [1, "rounded-full", "bg-paper", "px-3", "py-1", "text-xs", "font-bold"], ["class", "rounded-xl bg-sun/30 px-3 py-2 text-sm font-bold", 4, "ngIf"], [1, "flex", "gap-2"], ["type", "button", "class", "rounded-xl border px-4 py-2 text-sm font-bold", 3, "disabled", "ngClass", "click", 4, "ngFor", "ngForOf"], ["class", "text-xs text-ink/50", 4, "ngIf"], [1, "grid", "gap-3", "sm:grid-cols-2"], [1, "text-sm", "font-bold"], ["type", "number", "min", "0", "name", "rent", 1, "input", "mt-1", 3, "ngModelChange", "ngModel", "disabled"], ["class", "text-xs font-bold text-rose", 4, "ngIf"], [4, "ngIf"], ["class", "btn-brand", 3, "click", 4, "ngIf"], [1, "rounded-xl", "bg-sun/30", "px-3", "py-2", "text-sm", "font-bold"], ["type", "button", 1, "rounded-xl", "border", "px-4", "py-2", "text-sm", "font-bold", 3, "click", "disabled", "ngClass"], [1, "text-xs", "text-ink/50"], [1, "text-xs", "font-bold", "text-rose"], ["class", "text-sm font-bold", 4, "ngFor", "ngForOf"], ["type", "number", "min", "0", 1, "input", "mt-1", 3, "ngModelChange", "name", "ngModel", "disabled"], ["class", "text-xs font-bold text-rose", "role", "alert", 4, "ngIf"], ["role", "alert", 1, "text-xs", "font-bold", "text-rose"], [1, "btn-brand", 3, "click"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5", "shadow-[0_16px_40px_rgba(23,19,46,.05)]", "space-y-2"], ["class", "rounded-2xl border border-ink/5 p-3", 4, "ngFor", "ngForOf"], ["class", "py-10 text-center text-sm text-ink/50", 4, "ngIf"], [1, "rounded-2xl", "border", "border-ink/5", "p-3"], [1, "flex", "flex-wrap", "items-center", "gap-3"], [1, "flex-1"], ["placeholder", "Note (required to return)", 1, "input", "!w-56", 3, "ngModelChange", "ngModel"], [1, "btn-ghost", 3, "click"], [1, "py-10", "text-center", "text-sm", "text-ink/50"]], template: function DeclarationsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "p", 2);
        \u0275\u0275text(4, "Finance");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "h1", 3);
        \u0275\u0275text(6, "Tax declarations");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "p", 4);
        \u0275\u0275text(8);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(9, "div", 5);
        \u0275\u0275template(10, DeclarationsComponent_button_10_Template, 2, 2, "button", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275template(11, DeclarationsComponent_section_11_Template, 17, 10, "section", 7)(12, DeclarationsComponent_section_12_Template, 3, 2, "section", 8);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate1("Investment declaration for FY ", ctx.fy, ". Payroll uses approved declarations to set your monthly tax.");
        \u0275\u0275advance(2);
        \u0275\u0275property("ngForOf", ctx.tabs);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.tab === "My declaration");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.tab === "Review");
      }
    }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, DecimalPipe, FormsModule, DefaultValueAccessor, NumberValueAccessor, NgControlStatus, MinValidator, NgModel], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DeclarationsComponent, { className: "DeclarationsComponent", filePath: "src\\app\\declarations\\declarations.component.ts", lineNumber: 13 });
})();
export {
  DeclarationsComponent
};
//# sourceMappingURL=chunk-CYSFM62Z.js.map
