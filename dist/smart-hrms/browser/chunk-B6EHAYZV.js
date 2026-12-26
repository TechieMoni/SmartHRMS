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
  RouterModule
} from "./chunk-WUANADL7.js";
import {
  AuthService,
  CommonModule,
  DatePipe,
  NgClass,
  NgForOf,
  NgIf,
  TalentApi,
  TenantService,
  inject,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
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
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-MGKAZ666.js";
import {
  __async
} from "./chunk-67KAOBVB.js";

// src/app/performance/performance.component.ts
var _c0 = () => ["My goals", "Team reviews"];
var _c1 = () => [1, 2, 3, 4, 5];
function PerformanceComponent_div_9_button_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 10);
    \u0275\u0275listener("click", function PerformanceComponent_div_9_button_1_Template_button_click_0_listener() {
      const t_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.tab = t_r2);
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r2.tab === t_r2 ? "bg-white text-brand shadow-sm" : "text-ink/50");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r2);
  }
}
function PerformanceComponent_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275template(1, PerformanceComponent_div_9_button_1_Template, 2, 2, "button", 9);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", \u0275\u0275pureFunction0(1, _c0));
  }
}
function PerformanceComponent_div_10_div_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 26)(1, "div", 27)(2, "span", 28);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 29);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 30);
    \u0275\u0275listener("click", function PerformanceComponent_div_10_div_7_Template_button_click_9_listener() {
      const g_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.remove(g_r6));
    });
    \u0275\u0275text(10, "Remove");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "input", 31);
    \u0275\u0275listener("change", function PerformanceComponent_div_10_div_7_Template_input_change_11_listener($event) {
      const g_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.setProgress(g_r6, $event.target.value));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const g_r6 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(g_r6.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Due ", \u0275\u0275pipeBind1(6, 5, g_r6.due), "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", g_r6.progress, "%");
    \u0275\u0275advance(3);
    \u0275\u0275property("value", g_r6.progress);
    \u0275\u0275attribute("aria-label", "Progress for " + g_r6.title);
  }
}
function PerformanceComponent_div_10_p_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 32);
    \u0275\u0275text(1, "No goals yet. Add your first one.");
    \u0275\u0275elementEnd();
  }
}
function PerformanceComponent_div_10_p_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 33);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.error);
  }
}
function PerformanceComponent_div_10_ng_container_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "p", 34);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 35);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 36);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const r_r7 = ctx.ngIf;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", r_r7.rating, " / 5");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(r_r7.comment);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("By ", r_r7.by, "");
  }
}
function PerformanceComponent_div_10_ng_template_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 37);
    \u0275\u0275text(1, "No review yet.");
    \u0275\u0275elementEnd();
  }
}
function PerformanceComponent_div_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 11)(1, "section", 12)(2, "div", 13)(3, "h2", 14);
    \u0275\u0275text(4, "My goals");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 15);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(7, PerformanceComponent_div_10_div_7_Template, 12, 7, "div", 16)(8, PerformanceComponent_div_10_p_8_Template, 2, 0, "p", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 18)(10, "section", 19)(11, "h2", 14);
    \u0275\u0275text(12, "Add a goal");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "input", 20);
    \u0275\u0275twoWayListener("ngModelChange", function PerformanceComponent_div_10_Template_input_ngModelChange_13_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.title, $event) || (ctx_r2.title = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "input", 21);
    \u0275\u0275twoWayListener("ngModelChange", function PerformanceComponent_div_10_Template_input_ngModelChange_14_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.due, $event) || (ctx_r2.due = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(15, PerformanceComponent_div_10_p_15_Template, 2, 1, "p", 22);
    \u0275\u0275elementStart(16, "button", 23);
    \u0275\u0275listener("click", function PerformanceComponent_div_10_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.add());
    });
    \u0275\u0275text(17, "Add goal");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "section", 24)(19, "h2", 14);
    \u0275\u0275text(20, "My review");
    \u0275\u0275elementEnd();
    \u0275\u0275template(21, PerformanceComponent_div_10_ng_container_21_Template, 7, 3, "ng-container", 25)(22, PerformanceComponent_div_10_ng_template_22_Template, 2, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const none_r8 = \u0275\u0275reference(23);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("", ctx_r2.avg(ctx_r2.me), "%");
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.mine);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.mine.length);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.title);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.due);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.error);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngIf", ctx_r2.review(ctx_r2.me))("ngIfElse", none_r8);
  }
}
function PerformanceComponent_div_11_button_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 41);
    \u0275\u0275listener("click", function PerformanceComponent_div_11_button_4_Template_button_click_0_listener() {
      const u_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.pick(u_r10.id));
    });
    \u0275\u0275elementStart(1, "span", 42);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 43);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 44);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_6_0;
    const u_r10 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r2.person === u_r10.id ? "border-brand bg-brand-soft/30" : "border-ink/5");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(u_r10.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r2.avg(u_r10.id), "% goals");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(((tmp_6_0 = ctx_r2.review(u_r10.id)) == null ? null : tmp_6_0.rating) || "-");
  }
}
function PerformanceComponent_div_11_section_5_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 54)(1, "div", 55)(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 56);
    \u0275\u0275element(7, "div", 57);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const g_r12 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(g_r12.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", g_r12.progress, "%");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", g_r12.progress, "%");
  }
}
function PerformanceComponent_div_11_section_5_p_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 58);
    \u0275\u0275text(1, "No goals set yet.");
    \u0275\u0275elementEnd();
  }
}
function PerformanceComponent_div_11_section_5_option_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 59);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const n_r13 = ctx.$implicit;
    \u0275\u0275property("ngValue", n_r13);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(n_r13);
  }
}
function PerformanceComponent_div_11_section_5_p_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 33);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.error);
  }
}
function PerformanceComponent_div_11_section_5_p_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 60);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.saved);
  }
}
function PerformanceComponent_div_11_section_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 45)(1, "h2", 14);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, PerformanceComponent_div_11_section_5_div_3_Template, 8, 4, "div", 46)(4, PerformanceComponent_div_11_section_5_p_4_Template, 2, 0, "p", 47);
    \u0275\u0275elementStart(5, "label", 48);
    \u0275\u0275text(6, "Rating");
    \u0275\u0275elementStart(7, "select", 49);
    \u0275\u0275twoWayListener("ngModelChange", function PerformanceComponent_div_11_section_5_Template_select_ngModelChange_7_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.rating, $event) || (ctx_r2.rating = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275template(8, PerformanceComponent_div_11_section_5_option_8_Template, 2, 2, "option", 50);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "textarea", 51);
    \u0275\u0275twoWayListener("ngModelChange", function PerformanceComponent_div_11_section_5_Template_textarea_ngModelChange_9_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.comment, $event) || (ctx_r2.comment = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, PerformanceComponent_div_11_section_5_p_10_Template, 2, 1, "p", 22)(11, PerformanceComponent_div_11_section_5_p_11_Template, 2, 1, "p", 52);
    \u0275\u0275elementStart(12, "button", 53);
    \u0275\u0275listener("click", function PerformanceComponent_div_11_section_5_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.submit());
    });
    \u0275\u0275text(13, "Save review");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_2_0 = ctx_r2.tenant.user(ctx_r2.person)) == null ? null : tmp_2_0.name);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.of(ctx_r2.person));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.of(ctx_r2.person).length);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.rating);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", \u0275\u0275pureFunction0(8, _c1));
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.comment);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.error);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.saved);
  }
}
function PerformanceComponent_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11)(1, "section", 38)(2, "h2", 14);
    \u0275\u0275text(3, "Team");
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, PerformanceComponent_div_11_button_4_Template, 7, 4, "button", 39);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, PerformanceComponent_div_11_section_5_Template, 14, 9, "section", 40);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275property("ngForOf", ctx_r2.team);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.person);
  }
}
var PerformanceComponent = class _PerformanceComponent {
  get goals() {
    return this.talent.goals;
  }
  get reviews() {
    return this.talent.reviews;
  }
  constructor() {
    this.auth = inject(AuthService);
    this.tenant = inject(TenantService);
    this.talent = inject(TalentApi);
    this.me = this.auth.currentUser.id;
    this.tab = "My goals";
    this.title = "";
    this.due = "";
    this.error = "";
    this.saved = "";
    this.person = "";
    this.rating = 3;
    this.comment = "";
    void this.talent.loadGoals();
  }
  get team() {
    return this.tenant.scope();
  }
  get mine() {
    return this.goals.filter((g) => g.userId === this.me);
  }
  of(id) {
    return this.goals.filter((g) => g.userId === id);
  }
  avg(id) {
    const g = this.of(id);
    return g.length ? Math.round(g.reduce((n, x) => n + x.progress, 0) / g.length) : 0;
  }
  review(id) {
    return this.reviews.find((r) => r.userId === id);
  }
  add() {
    return __async(this, null, function* () {
      this.error = "";
      if (!this.title.trim() || !this.due) {
        this.error = "Enter a goal and a due date.";
        return;
      }
      try {
        yield this.talent.addGoal(this.title.trim(), this.due);
        this.title = this.due = "";
      } catch (e) {
        this.error = e.message;
      }
    });
  }
  setProgress(g, v) {
    return __async(this, null, function* () {
      if (g.userId === this.me)
        yield this.talent.setProgress(g.id, +v);
    });
  }
  remove(g) {
    return __async(this, null, function* () {
      if (g.userId === this.me)
        yield this.talent.deleteGoal(g.id);
    });
  }
  pick(id) {
    this.person = id;
    const r = this.review(id);
    this.rating = r?.rating ?? 3;
    this.comment = r?.comment ?? "";
    this.saved = this.error = "";
  }
  submit() {
    return __async(this, null, function* () {
      if (!this.team.some((u) => u.id === this.person)) {
        this.error = "You cannot review this person.";
        return;
      }
      if (!this.comment.trim()) {
        this.error = "Add a short comment.";
        return;
      }
      try {
        yield this.talent.review(this.person, this.rating, this.comment.trim());
        this.error = "";
        this.saved = "Review saved.";
      } catch (e) {
        this.error = e.message;
      }
    });
  }
  static {
    this.\u0275fac = function PerformanceComponent_Factory(t) {
      return new (t || _PerformanceComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PerformanceComponent, selectors: [["app-performance"]], decls: 12, vars: 3, consts: [["none", ""], [1, "mx-auto", "space-y-5"], [1, "flex", "flex-col", "gap-3", "sm:flex-row", "sm:items-end", "sm:justify-between"], [1, "text-xs", "font-bold", "uppercase", "tracking-[0.18em]", "text-brand"], [1, "mt-1", "font-display", "text-3xl", "font-extrabold"], [1, "mt-1", "text-sm", "text-ink/50"], ["class", "flex w-fit gap-1 rounded-xl bg-paper p-1 text-sm font-bold", 4, "ngIf"], ["class", "grid items-start gap-5 xl:grid-cols-3", 4, "ngIf"], [1, "flex", "w-fit", "gap-1", "rounded-xl", "bg-paper", "p-1", "text-sm", "font-bold"], ["class", "rounded-lg px-4 py-1.5", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], [1, "rounded-lg", "px-4", "py-1.5", 3, "click", "ngClass"], [1, "grid", "items-start", "gap-5", "xl:grid-cols-3"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5", "shadow-[0_16px_40px_rgba(23,19,46,.05)]", "space-y-4", "xl:col-span-2"], [1, "flex", "items-center"], [1, "font-display", "text-lg", "font-extrabold"], [1, "ml-auto", "font-display", "text-2xl", "font-extrabold", "text-brand"], ["class", "rounded-2xl bg-paper p-4", 4, "ngFor", "ngForOf"], ["class", "py-6 text-center text-sm text-ink/50", 4, "ngIf"], [1, "space-y-5"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5", "shadow-[0_16px_40px_rgba(23,19,46,.05)]", "space-y-3"], ["placeholder", "Goal", 1, "input", 3, "ngModelChange", "ngModel"], ["type", "date", "aria-label", "Due date", 1, "input", 3, "ngModelChange", "ngModel"], ["class", "text-sm font-bold text-rose", "role", "alert", 4, "ngIf"], [1, "btn-brand", "w-full", 3, "click"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5", "shadow-[0_16px_40px_rgba(23,19,46,.05)]"], [4, "ngIf", "ngIfElse"], [1, "rounded-2xl", "bg-paper", "p-4"], [1, "flex", "items-center", "gap-2", "text-sm", "font-bold"], [1, "flex-1"], [1, "text-xs", "font-normal", "text-ink/50"], [1, "text-xs", "text-rose", 3, "click"], ["type", "range", "min", "0", "max", "100", "step", "5", 1, "mt-2", "w-full", "accent-brand", 3, "change", "value"], [1, "py-6", "text-center", "text-sm", "text-ink/50"], ["role", "alert", 1, "text-sm", "font-bold", "text-rose"], [1, "mt-2", "font-display", "text-3xl", "font-extrabold", "text-brand"], [1, "mt-2", "text-sm"], [1, "mt-1", "text-xs", "text-ink/50"], [1, "mt-2", "text-sm", "text-ink/50"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5", "shadow-[0_16px_40px_rgba(23,19,46,.05)]", "space-y-2"], ["class", "flex w-full items-center gap-3 rounded-2xl border p-3 text-left", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], ["class", "rounded-[28px] border border-ink/10 bg-white p-5 shadow-[0_16px_40px_rgba(23,19,46,.05)] space-y-3 xl:col-span-2", 4, "ngIf"], [1, "flex", "w-full", "items-center", "gap-3", "rounded-2xl", "border", "p-3", "text-left", 3, "click", "ngClass"], [1, "flex-1", "text-sm", "font-bold"], [1, "text-xs", "text-ink/50"], [1, "text-xs", "font-bold", "text-brand"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5", "shadow-[0_16px_40px_rgba(23,19,46,.05)]", "space-y-3", "xl:col-span-2"], ["class", "rounded-xl bg-paper p-3 text-sm", 4, "ngFor", "ngForOf"], ["class", "text-sm text-ink/50", 4, "ngIf"], [1, "block", "text-sm", "font-bold"], [1, "input", "mt-1", 3, "ngModelChange", "ngModel"], [3, "ngValue", 4, "ngFor", "ngForOf"], ["rows", "3", "placeholder", "Feedback", 1, "input", 3, "ngModelChange", "ngModel"], ["class", "text-sm font-bold", "role", "status", 4, "ngIf"], [1, "btn-brand", 3, "click"], [1, "rounded-xl", "bg-paper", "p-3", "text-sm"], [1, "flex", "justify-between", "font-bold"], [1, "mt-2", "h-2", "rounded-full", "bg-white"], [1, "h-full", "rounded-full", "bg-mint"], [1, "text-sm", "text-ink/50"], [3, "ngValue"], ["role", "status", 1, "text-sm", "font-bold"]], template: function PerformanceComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "div")(3, "p", 3);
        \u0275\u0275text(4, "My work");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "h1", 4);
        \u0275\u0275text(6, "Performance");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "p", 5);
        \u0275\u0275text(8, "Set goals, track progress and receive reviews.");
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(9, PerformanceComponent_div_9_Template, 2, 2, "div", 6)(10, PerformanceComponent_div_10_Template, 24, 8, "div", 7)(11, PerformanceComponent_div_11_Template, 6, 2, "div", 7);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(9);
        \u0275\u0275property("ngIf", ctx.team.length);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.tab === "My goals");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.tab === "Team reviews");
      }
    }, dependencies: [NgClass, NgForOf, NgIf, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel, DatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PerformanceComponent, { className: "PerformanceComponent", filePath: "src\\app\\performance\\performance.component.ts", lineNumber: 10 });
})();

// src/app/performance/performance-routing.module.ts
var routes = [{ path: "", component: PerformanceComponent }];
var PerformanceRoutingModule = class _PerformanceRoutingModule {
  static {
    this.\u0275fac = function PerformanceRoutingModule_Factory(t) {
      return new (t || _PerformanceRoutingModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _PerformanceRoutingModule });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
  }
};

// src/app/performance/performance.module.ts
var PerformanceModule = class _PerformanceModule {
  static {
    this.\u0275fac = function PerformanceModule_Factory(t) {
      return new (t || _PerformanceModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _PerformanceModule });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [CommonModule, FormsModule, PerformanceRoutingModule] });
  }
};
export {
  PerformanceModule
};
//# sourceMappingURL=chunk-B6EHAYZV.js.map
