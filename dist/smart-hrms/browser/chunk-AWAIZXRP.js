import {
  ToastService
} from "./chunk-CP6NNRT3.js";
import {
  CheckboxControlValueAccessor,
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
  NgClass,
  NgForOf,
  NgIf,
  TalentApi,
  TenantService,
  inject,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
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

// src/app/training/training.component.ts
function TrainingComponent_button_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 17);
    \u0275\u0275listener("click", function TrainingComponent_button_9_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.open = true;
      return \u0275\u0275resetView(ctx_r1.error = "");
    });
    \u0275\u0275text(1, "New course");
    \u0275\u0275elementEnd();
  }
}
function TrainingComponent_button_32_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 18);
    \u0275\u0275listener("click", function TrainingComponent_button_32_Template_button_click_0_listener() {
      const t_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.tab = t_r4);
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r1.tab === t_r4 ? "bg-white text-brand shadow-sm" : "text-ink/50");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r4);
  }
}
function TrainingComponent_section_33_article_1_span_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 29);
    \u0275\u0275text(1, "Mandatory");
    \u0275\u0275elementEnd();
  }
}
function TrainingComponent_section_33_article_1_span_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 30);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Completed ", \u0275\u0275pipeBind1(2, 1, c_r5.done[ctx_r1.me]), "");
  }
}
function TrainingComponent_section_33_article_1_span_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 31);
    \u0275\u0275text(1, "Overdue");
    \u0275\u0275elementEnd();
  }
}
function TrainingComponent_section_33_article_1_button_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 17);
    \u0275\u0275listener("click", function TrainingComponent_section_33_article_1_button_10_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const c_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.complete(c_r5));
    });
    \u0275\u0275text(1, "Mark complete");
    \u0275\u0275elementEnd();
  }
}
function TrainingComponent_section_33_article_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 22)(1, "div", 23)(2, "p", 24);
    \u0275\u0275text(3);
    \u0275\u0275template(4, TrainingComponent_section_33_article_1_span_4_Template, 2, 0, "span", 25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 26);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(8, TrainingComponent_section_33_article_1_span_8_Template, 3, 3, "span", 27)(9, TrainingComponent_section_33_article_1_span_9_Template, 2, 0, "span", 28)(10, TrainingComponent_section_33_article_1_button_10_Template, 2, 0, "button", 5);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", c_r5.title, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", c_r5.mandatory);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", c_r5.desc || "No description", "", c_r5.due ? ", due " + \u0275\u0275pipeBind1(7, 7, c_r5.due) : "", "");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", c_r5.done[ctx_r1.me]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !c_r5.done[ctx_r1.me] && c_r5.due && c_r5.due < ctx_r1.today);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !c_r5.done[ctx_r1.me]);
  }
}
function TrainingComponent_section_33_p_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 32);
    \u0275\u0275text(1, "No training assigned to you.");
    \u0275\u0275elementEnd();
  }
}
function TrainingComponent_section_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 19);
    \u0275\u0275template(1, TrainingComponent_section_33_article_1_Template, 11, 9, "article", 20)(2, TrainingComponent_section_33_p_2_Template, 2, 0, "p", 21);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.mine);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.mine.length);
  }
}
function TrainingComponent_section_34_article_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 22)(1, "div", 23)(2, "b");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 26);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 33)(8, "div", 34);
    \u0275\u0275element(9, "div", 35);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p", 36);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "button", 37);
    \u0275\u0275listener("click", function TrainingComponent_section_34_article_1_Template_button_click_12_listener() {
      const c_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.remove(c_r8));
    });
    \u0275\u0275text(13, "Delete");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const c_r8 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(c_r8.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3("", c_r8.dept || "Everyone", ", ", ctx_r1.size(c_r8), " people", c_r8.due ? ", due " + \u0275\u0275pipeBind1(6, 7, c_r8.due) : "", "");
    \u0275\u0275advance(4);
    \u0275\u0275styleProp("width", ctx_r1.pct(c_r8), "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r1.pct(c_r8), "% complete");
  }
}
function TrainingComponent_section_34_p_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 32);
    \u0275\u0275text(1, "No courses yet.");
    \u0275\u0275elementEnd();
  }
}
function TrainingComponent_section_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 19);
    \u0275\u0275template(1, TrainingComponent_section_34_article_1_Template, 14, 9, "article", 20)(2, TrainingComponent_section_34_p_2_Template, 2, 0, "p", 21);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.courses);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.courses.length);
  }
}
function TrainingComponent_div_35_p_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 57);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.fe["title"]);
  }
}
function TrainingComponent_div_35_p_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 57);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.fe["due"]);
  }
}
function TrainingComponent_div_35_option_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 58);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r10 = ctx.$implicit;
    \u0275\u0275property("value", d_r10);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", d_r10, " only");
  }
}
function TrainingComponent_div_35_p_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 59);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.error);
  }
}
function TrainingComponent_div_35_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 38)(1, "form", 39);
    \u0275\u0275listener("ngSubmit", function TrainingComponent_div_35_Template_form_ngSubmit_1_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.create());
    });
    \u0275\u0275elementStart(2, "h2", 40);
    \u0275\u0275text(3, "New course");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 26)(5, "span", 41);
    \u0275\u0275text(6, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275text(7, " marks required fields.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "label", 42);
    \u0275\u0275text(9, "Title ");
    \u0275\u0275elementStart(10, "span", 43);
    \u0275\u0275text(11, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "input", 44);
    \u0275\u0275twoWayListener("ngModelChange", function TrainingComponent_div_35_Template_input_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.f.title, $event) || (ctx_r1.f.title = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, TrainingComponent_div_35_p_13_Template, 2, 1, "p", 45);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "label", 42);
    \u0275\u0275text(15, "Description");
    \u0275\u0275elementStart(16, "textarea", 46);
    \u0275\u0275twoWayListener("ngModelChange", function TrainingComponent_div_35_Template_textarea_ngModelChange_16_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.f.desc, $event) || (ctx_r1.f.desc = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "label", 42);
    \u0275\u0275text(18, "Due date");
    \u0275\u0275elementStart(19, "input", 47);
    \u0275\u0275twoWayListener("ngModelChange", function TrainingComponent_div_35_Template_input_ngModelChange_19_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.f.due, $event) || (ctx_r1.f.due = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(20, TrainingComponent_div_35_p_20_Template, 2, 1, "p", 45);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "label", 42);
    \u0275\u0275text(22, "Audience");
    \u0275\u0275elementStart(23, "select", 48);
    \u0275\u0275twoWayListener("ngModelChange", function TrainingComponent_div_35_Template_select_ngModelChange_23_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.f.dept, $event) || (ctx_r1.f.dept = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(24, "option", 49);
    \u0275\u0275text(25, "Everyone");
    \u0275\u0275elementEnd();
    \u0275\u0275template(26, TrainingComponent_div_35_option_26_Template, 2, 2, "option", 50);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "label", 51)(28, "input", 52);
    \u0275\u0275twoWayListener("ngModelChange", function TrainingComponent_div_35_Template_input_ngModelChange_28_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.f.mandatory, $event) || (ctx_r1.f.mandatory = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(29, "Mandatory");
    \u0275\u0275elementEnd();
    \u0275\u0275template(30, TrainingComponent_div_35_p_30_Template, 2, 1, "p", 53);
    \u0275\u0275elementStart(31, "div", 54)(32, "button", 55);
    \u0275\u0275listener("click", function TrainingComponent_div_35_Template_button_click_32_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.open = false;
      ctx_r1.error = "";
      return \u0275\u0275resetView(ctx_r1.fe = {});
    });
    \u0275\u0275text(33, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "button", 56);
    \u0275\u0275text(35, "Create course");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(12);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.f.title);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.fe["title"]);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.f.desc);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.f.due);
    \u0275\u0275property("min", ctx_r1.today);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.fe["due"]);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.f.dept);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.depts);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.f.mandatory);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.error);
  }
}
var TrainingComponent = class _TrainingComponent {
  get courses() {
    return this.talent.courses;
  }
  audience(c) {
    return this.tenant.users(this.auth.companyId).filter((u) => u.active && (!c.dept || u.dept === c.dept));
  }
  get mine() {
    const d = this.tenant.user(this.me)?.dept;
    return this.courses.filter((c) => !c.dept || c.dept === d);
  }
  get pending() {
    return this.mine.filter((c) => !c.done[this.me]).length;
  }
  get overdue() {
    return this.mine.filter((c) => !c.done[this.me] && c.due && c.due < this.today).length;
  }
  pct(c) {
    const a = this.audience(c);
    return a.length ? Math.round(a.filter((u) => c.done[u.id]).length / a.length * 100) : 0;
  }
  size(c) {
    return this.audience(c).length;
  }
  constructor() {
    this.talent = inject(TalentApi);
    this.auth = inject(AuthService);
    this.tenant = inject(TenantService);
    this.toast = inject(ToastService);
    this.manage = this.auth.can("employees.manage");
    this.tab = "My learning";
    this.tabs = this.manage ? ["My learning", "Manage"] : ["My learning"];
    this.today = (/* @__PURE__ */ new Date()).toLocaleDateString("en-CA");
    this.me = this.auth.currentUser.id;
    this.open = false;
    this.error = "";
    this.fe = {};
    this.f = { title: "", desc: "", due: "", mandatory: true, dept: "" };
    this.depts = [...new Set(this.tenant.users(this.auth.companyId).map((u) => u.dept).filter(Boolean))];
    void this.talent.loadTraining();
  }
  complete(c) {
    return __async(this, null, function* () {
      yield this.talent.completeCourse(c.id);
      this.toast.ok(`Marked "${c.title}" complete.`);
    });
  }
  create() {
    return __async(this, null, function* () {
      this.fe = {};
      this.error = "";
      const f = this.f;
      if (f.title.trim().length < 3)
        this.fe["title"] = "Enter a course title (3+ characters).";
      if (f.due && f.due < this.today)
        this.fe["due"] = "The due date cannot be in the past.";
      if (Object.keys(this.fe).length) {
        this.error = "Please fix the highlighted fields.";
        return;
      }
      try {
        yield this.talent.addCourse(f);
        this.open = false;
        this.f = { title: "", desc: "", due: "", mandatory: true, dept: "" };
        this.toast.ok("Course created and assigned.");
      } catch (e) {
        this.error = e.message;
      }
    });
  }
  remove(c) {
    return __async(this, null, function* () {
      if (!window.confirm(`Delete "${c.title}"?`))
        return;
      yield this.talent.deleteCourse(c.id);
    });
  }
  static {
    this.\u0275fac = function TrainingComponent_Factory(t) {
      return new (t || _TrainingComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TrainingComponent, selectors: [["ng-component"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 36, vars: 9, consts: [[1, "mx-auto", "space-y-5"], [1, "flex", "flex-col", "gap-3", "sm:flex-row", "sm:items-end", "sm:justify-between"], [1, "text-xs", "font-bold", "uppercase", "tracking-[0.18em]", "text-brand"], [1, "mt-1", "font-display", "text-3xl", "font-extrabold"], [1, "mt-1", "text-sm", "text-ink/50"], ["class", "btn-brand", 3, "click", 4, "ngIf"], [1, "grid", "grid-cols-2", "gap-3", "lg:grid-cols-4"], [1, "rounded-[24px]", "p-5", "bg-brand", "text-white"], [1, "text-sm", "font-bold", "opacity-70"], [1, "mt-2", "font-display", "text-3xl", "font-extrabold"], [1, "rounded-[24px]", "p-5", "bg-mint", "text-ink"], [1, "rounded-[24px]", "p-5", "bg-sun", "text-ink"], [1, "rounded-[24px]", "p-5", "bg-white", "text-ink", "border", "border-ink/10"], [1, "flex", "w-fit", "flex-wrap", "gap-1", "rounded-xl", "bg-paper", "p-1", "text-sm", "font-bold"], ["type", "button", "class", "rounded-lg px-4 py-1.5", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], ["class", "rounded-[28px] border border-ink/10 bg-white p-5 shadow-[0_16px_40px_rgba(23,19,46,.05)] space-y-2", 4, "ngIf"], ["class", "fixed inset-0 z-50 grid place-items-center bg-ink/60 p-4 backdrop-blur-md", 4, "ngIf"], [1, "btn-brand", 3, "click"], ["type", "button", 1, "rounded-lg", "px-4", "py-1.5", 3, "click", "ngClass"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5", "shadow-[0_16px_40px_rgba(23,19,46,.05)]", "space-y-2"], ["class", "flex flex-wrap items-center gap-3 rounded-2xl border border-ink/5 p-3", 4, "ngFor", "ngForOf"], ["class", "py-10 text-center text-sm text-ink/50", 4, "ngIf"], [1, "flex", "flex-wrap", "items-center", "gap-3", "rounded-2xl", "border", "border-ink/5", "p-3"], [1, "min-w-0", "flex-1"], [1, "font-bold"], ["class", "ml-1 rounded-full bg-rose/15 px-2 py-0.5 text-xs text-rose", 4, "ngIf"], [1, "text-xs", "text-ink/50"], ["class", "rounded-full bg-mint/25 px-3 py-1 text-xs font-bold", 4, "ngIf"], ["class", "rounded-full bg-rose/20 px-3 py-1 text-xs font-bold text-rose", 4, "ngIf"], [1, "ml-1", "rounded-full", "bg-rose/15", "px-2", "py-0.5", "text-xs", "text-rose"], [1, "rounded-full", "bg-mint/25", "px-3", "py-1", "text-xs", "font-bold"], [1, "rounded-full", "bg-rose/20", "px-3", "py-1", "text-xs", "font-bold", "text-rose"], [1, "py-10", "text-center", "text-sm", "text-ink/50"], [1, "w-40"], [1, "h-2", "rounded-full", "bg-paper"], [1, "h-full", "rounded-full", "bg-mint"], [1, "mt-1", "text-xs", "text-ink/50"], [1, "btn-ghost", "text-rose", 3, "click"], [1, "fixed", "inset-0", "z-50", "grid", "place-items-center", "bg-ink/60", "p-4", "backdrop-blur-md"], [1, "max-h-[90dvh]", "w-full", "max-w-md", "space-y-3", "overflow-y-auto", "rounded-[28px]", "bg-white", "p-6", "shadow-2xl", 3, "ngSubmit"], [1, "font-display", "text-2xl", "font-extrabold"], [1, "text-rose"], [1, "block", "text-sm", "font-bold"], ["aria-hidden", "true", 1, "text-rose"], ["type", "text", "name", "f.title", "placeholder", "", "autocomplete", "off", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], ["class", "mt-1 text-xs font-bold text-rose", "role", "alert", 4, "ngIf"], ["rows", "2", "name", "f.desc", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], ["type", "date", "name", "f.due", "placeholder", "", "autocomplete", "off", 1, "input", "mt-1", 3, "ngModelChange", "ngModel", "min"], ["name", "f.dept", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], ["value", ""], [3, "value", 4, "ngFor", "ngForOf"], [1, "flex", "items-center", "gap-2", "text-sm", "font-bold"], ["type", "checkbox", "name", "f.mandatory", 1, "accent-brand", 3, "ngModelChange", "ngModel"], ["class", "rounded-xl bg-rose/10 px-3 py-2 text-sm font-bold text-rose", "role", "alert", 4, "ngIf"], [1, "flex", "justify-end", "gap-2"], ["type", "button", 1, "btn-ghost", 3, "click"], [1, "btn-brand"], ["role", "alert", 1, "mt-1", "text-xs", "font-bold", "text-rose"], [3, "value"], ["role", "alert", 1, "rounded-xl", "bg-rose/10", "px-3", "py-2", "text-sm", "font-bold", "text-rose"]], template: function TrainingComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "p", 2);
        \u0275\u0275text(4, "My work");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "h1", 3);
        \u0275\u0275text(6, "Training");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "p", 4);
        \u0275\u0275text(8, "Courses assigned to you and your team.");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(9, TrainingComponent_button_9_Template, 2, 0, "button", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "div", 6)(11, "div", 7)(12, "p", 8);
        \u0275\u0275text(13, "Assigned to me");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "p", 9);
        \u0275\u0275text(15);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(16, "div", 10)(17, "p", 8);
        \u0275\u0275text(18, "Pending");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(19, "p", 9);
        \u0275\u0275text(20);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(21, "div", 11)(22, "p", 8);
        \u0275\u0275text(23, "Overdue");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(24, "p", 9);
        \u0275\u0275text(25);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(26, "div", 12)(27, "p", 8);
        \u0275\u0275text(28, "Completed");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(29, "p", 9);
        \u0275\u0275text(30);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(31, "div", 13);
        \u0275\u0275template(32, TrainingComponent_button_32_Template, 2, 2, "button", 14);
        \u0275\u0275elementEnd();
        \u0275\u0275template(33, TrainingComponent_section_33_Template, 3, 2, "section", 15)(34, TrainingComponent_section_34_Template, 3, 2, "section", 15)(35, TrainingComponent_div_35_Template, 36, 10, "div", 16);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(9);
        \u0275\u0275property("ngIf", ctx.manage);
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate(ctx.mine.length);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.pending);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.overdue);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.mine.length - ctx.pending);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngForOf", ctx.tabs);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.tab === "My learning");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.tab === "Manage");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.open);
      }
    }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, DatePipe, FormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, NgModel, NgForm], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TrainingComponent, { className: "TrainingComponent", filePath: "src\\app\\training\\training.component.ts", lineNumber: 12 });
})();
export {
  TrainingComponent
};
//# sourceMappingURL=chunk-AWAIZXRP.js.map
