import {
  DefaultValueAccessor,
  FormsModule,
  MinValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  NgSelectOption,
  NumberValueAccessor,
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
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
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
  ɵɵtextInterpolate3,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-MGKAZ666.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-67KAOBVB.js";

// src/app/recruitment/recruitment.component.ts
var _c0 = () => ["Pipeline", "Jobs"];
function RecruitmentComponent_p_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 27);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error);
  }
}
function RecruitmentComponent_p_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 28);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.saved);
  }
}
function RecruitmentComponent_button_39_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 29);
    \u0275\u0275listener("click", function RecruitmentComponent_button_39_Template_button_click_0_listener() {
      const t_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.tab = t_r3);
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r0.tab === t_r3 ? "bg-white text-brand shadow-sm" : "text-ink/50");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r3);
  }
}
function RecruitmentComponent_ng_container_40_option_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 34);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const j_r5 = ctx.$implicit;
    \u0275\u0275property("value", j_r5.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(j_r5.title);
  }
}
function RecruitmentComponent_ng_container_40_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "input", 30);
    \u0275\u0275twoWayListener("ngModelChange", function RecruitmentComponent_ng_container_40_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.q, $event) || (ctx_r0.q = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "select", 31);
    \u0275\u0275twoWayListener("ngModelChange", function RecruitmentComponent_ng_container_40_Template_select_ngModelChange_2_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.filter, $event) || (ctx_r0.filter = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(3, "option", 32);
    \u0275\u0275text(4, "All jobs");
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, RecruitmentComponent_ng_container_40_option_5_Template, 2, 2, "option", 33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.q);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.filter);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r0.jobs);
  }
}
function RecruitmentComponent_div_41_section_1_article_5_p_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 51);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(2, 1, c_r7.interview, "d MMM, h:mm a"));
  }
}
function RecruitmentComponent_div_41_section_1_article_5_p_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 52);
    \u0275\u0275text(1, "Employee created");
    \u0275\u0275elementEnd();
  }
}
function RecruitmentComponent_div_41_section_1_article_5_button_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 50);
    \u0275\u0275listener("click", function RecruitmentComponent_div_41_section_1_article_5_button_9_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const c_r7 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.move(c_r7, -1));
    });
    \u0275\u0275text(1, "Back");
    \u0275\u0275elementEnd();
  }
}
function RecruitmentComponent_div_41_section_1_article_5_button_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 50);
    \u0275\u0275listener("click", function RecruitmentComponent_div_41_section_1_article_5_button_10_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const c_r7 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.move(c_r7, 1));
    });
    \u0275\u0275text(1, "Next");
    \u0275\u0275elementEnd();
  }
}
function RecruitmentComponent_div_41_section_1_article_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 42)(1, "button", 43);
    \u0275\u0275listener("click", function RecruitmentComponent_div_41_section_1_article_5_Template_button_click_1_listener() {
      const c_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.open(c_r7));
    });
    \u0275\u0275elementStart(2, "b", 44);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 45);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(6, RecruitmentComponent_div_41_section_1_article_5_p_6_Template, 3, 4, "p", 46)(7, RecruitmentComponent_div_41_section_1_article_5_p_7_Template, 2, 0, "p", 47);
    \u0275\u0275elementStart(8, "div", 48);
    \u0275\u0275template(9, RecruitmentComponent_div_41_section_1_article_5_button_9_Template, 2, 0, "button", 49)(10, RecruitmentComponent_div_41_section_1_article_5_button_10_Template, 2, 0, "button", 49);
    \u0275\u0275elementStart(11, "button", 50);
    \u0275\u0275listener("click", function RecruitmentComponent_div_41_section_1_article_5_Template_button_click_11_listener() {
      const c_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.open(c_r7));
    });
    \u0275\u0275text(12, "Open");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_7_0;
    const c_r7 = ctx.$implicit;
    const i_r10 = \u0275\u0275nextContext().index;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(c_r7.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_7_0 = ctx_r0.job(c_r7.jobId)) == null ? null : tmp_7_0.title);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", c_r7.interview && i_r10 === 2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", c_r7.employeeId);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", i_r10 > 0 && !c_r7.employeeId);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", i_r10 < 4);
  }
}
function RecruitmentComponent_div_41_section_1_p_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 53);
    \u0275\u0275text(1, "No candidates");
    \u0275\u0275elementEnd();
  }
}
function RecruitmentComponent_div_41_section_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 37)(1, "h2", 38);
    \u0275\u0275text(2);
    \u0275\u0275elementStart(3, "span", 39);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(5, RecruitmentComponent_div_41_section_1_article_5_Template, 13, 6, "article", 40)(6, RecruitmentComponent_div_41_section_1_p_6_Template, 2, 0, "p", 41);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r11 = ctx.$implicit;
    const i_r10 = ctx.index;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", s_r11, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.at(i_r10).length);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.at(i_r10));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.at(i_r10).length);
  }
}
function RecruitmentComponent_div_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35);
    \u0275\u0275template(1, RecruitmentComponent_div_41_section_1_Template, 7, 4, "section", 36);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.stages);
  }
}
function RecruitmentComponent_section_42_div_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 56)(1, "span", 57)(2, "b");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 6);
    \u0275\u0275listener("click", function RecruitmentComponent_section_42_div_3_Template_button_click_5_listener() {
      const c_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.reconsider(c_r13));
    });
    \u0275\u0275text(6, "Reconsider");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_4_0;
    const c_r13 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(c_r13.name);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(", ", (tmp_4_0 = ctx_r0.job(c_r13.jobId)) == null ? null : tmp_4_0.title, ": ", c_r13.reason, "");
  }
}
function RecruitmentComponent_section_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 54)(1, "h2", 38);
    \u0275\u0275text(2, "Rejected");
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, RecruitmentComponent_section_42_div_3_Template, 7, 3, "div", 55);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r0.rejected);
  }
}
function RecruitmentComponent_div_43_article_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 54)(1, "div", 61)(2, "div", 57)(3, "h2", 62);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 63);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "span", 64);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "p", 65);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 66);
    \u0275\u0275element(13, "div", 67);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 68)(15, "label", 69);
    \u0275\u0275text(16, "Openings ");
    \u0275\u0275elementStart(17, "input", 70);
    \u0275\u0275listener("change", function RecruitmentComponent_div_43_article_1_Template_input_change_17_listener($event) {
      const j_r15 = \u0275\u0275restoreView(_r14).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.setOpenings(j_r15, +$event.target.value));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "button", 71);
    \u0275\u0275listener("click", function RecruitmentComponent_div_43_article_1_Template_button_click_18_listener() {
      const j_r15 = \u0275\u0275restoreView(_r14).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.toggleJob(j_r15));
    });
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const j_r15 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(j_r15.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3("", j_r15.dept || "No department", ", ", j_r15.location || "No location", ", posted ", \u0275\u0275pipeBind1(7, 13, j_r15.posted), "");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", j_r15.open ? "bg-mint/25" : "bg-paper");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(j_r15.open ? "Open" : "Closed");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3("", ctx_r0.total(j_r15), " candidates, ", ctx_r0.hired(j_r15), " of ", j_r15.openings, " hired");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", ctx_r0.hired(j_r15) / j_r15.openings * 100, "%");
    \u0275\u0275advance(4);
    \u0275\u0275property("value", j_r15.openings);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(j_r15.open ? "Close job" : "Reopen");
  }
}
function RecruitmentComponent_div_43_p_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 72);
    \u0275\u0275text(1, "No jobs yet. Create the first one.");
    \u0275\u0275elementEnd();
  }
}
function RecruitmentComponent_div_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 58);
    \u0275\u0275template(1, RecruitmentComponent_div_43_article_1_Template, 20, 15, "article", 59)(2, RecruitmentComponent_div_43_p_2_Template, 2, 0, "p", 60);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.jobs);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.jobs.length);
  }
}
function RecruitmentComponent_div_44_p_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 27);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error);
  }
}
function RecruitmentComponent_div_44_p_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 28);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.saved);
  }
}
function RecruitmentComponent_div_44_button_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 6);
    \u0275\u0275listener("click", function RecruitmentComponent_div_44_button_31_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r18);
      const c_r17 = \u0275\u0275nextContext().ngIf;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.move(c_r17, -1));
    });
    \u0275\u0275text(1, "Back");
    \u0275\u0275elementEnd();
  }
}
function RecruitmentComponent_div_44_button_32_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 7);
    \u0275\u0275listener("click", function RecruitmentComponent_div_44_button_32_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r19);
      const c_r17 = \u0275\u0275nextContext().ngIf;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.move(c_r17, 1));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r17 = \u0275\u0275nextContext().ngIf;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Move to ", ctx_r0.stages[c_r17.stage + 1], "");
  }
}
function RecruitmentComponent_div_44_button_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 7);
    \u0275\u0275listener("click", function RecruitmentComponent_div_44_button_33_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r0 = \u0275\u0275nextContext(2);
      ctx_r0.modal = "hire";
      return \u0275\u0275resetView(ctx_r0.error = "");
    });
    \u0275\u0275text(1, "Create employee login");
    \u0275\u0275elementEnd();
  }
}
function RecruitmentComponent_div_44_button_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 6);
    \u0275\u0275listener("click", function RecruitmentComponent_div_44_button_34_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r21);
      const c_r17 = \u0275\u0275nextContext().ngIf;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.reconsider(c_r17));
    });
    \u0275\u0275text(1, "Reconsider");
    \u0275\u0275elementEnd();
  }
}
function RecruitmentComponent_div_44_div_35_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "input", 92);
    \u0275\u0275twoWayListener("ngModelChange", function RecruitmentComponent_div_44_div_35_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r22);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.reason, $event) || (ctx_r0.reason = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "button", 93);
    \u0275\u0275listener("click", function RecruitmentComponent_div_44_div_35_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r22);
      const c_r17 = \u0275\u0275nextContext().ngIf;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.reject(c_r17));
    });
    \u0275\u0275text(3, "Reject");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.reason);
  }
}
function RecruitmentComponent_div_44_li_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const l_r23 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind2(2, 2, l_r23.at, "d MMM, h:mm a"), ": ", l_r23.text, "");
  }
}
function RecruitmentComponent_div_44_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 73);
    \u0275\u0275listener("click", function RecruitmentComponent_div_44_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.id = "");
    });
    \u0275\u0275elementStart(1, "aside", 74);
    \u0275\u0275listener("click", function RecruitmentComponent_div_44_Template_aside_click_1_listener($event) {
      \u0275\u0275restoreView(_r16);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 75)(3, "div", 57)(4, "h2", 76);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 77);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "button", 6);
    \u0275\u0275listener("click", function RecruitmentComponent_div_44_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.id = "");
    });
    \u0275\u0275text(9, "Close");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(10, RecruitmentComponent_div_44_p_10_Template, 2, 1, "p", 15)(11, RecruitmentComponent_div_44_p_11_Template, 2, 1, "p", 16);
    \u0275\u0275elementStart(12, "div", 78)(13, "label", 79);
    \u0275\u0275text(14, "Email");
    \u0275\u0275elementStart(15, "input", 80);
    \u0275\u0275twoWayListener("ngModelChange", function RecruitmentComponent_div_44_Template_input_ngModelChange_15_listener($event) {
      const c_r17 = \u0275\u0275restoreView(_r16).ngIf;
      \u0275\u0275twoWayBindingSet(c_r17.email, $event) || (c_r17.email = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "label", 79);
    \u0275\u0275text(17, "Phone");
    \u0275\u0275elementStart(18, "input", 81);
    \u0275\u0275twoWayListener("ngModelChange", function RecruitmentComponent_div_44_Template_input_ngModelChange_18_listener($event) {
      const c_r17 = \u0275\u0275restoreView(_r16).ngIf;
      \u0275\u0275twoWayBindingSet(c_r17.phone, $event) || (c_r17.phone = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "label", 79);
    \u0275\u0275text(20, "Interview");
    \u0275\u0275elementStart(21, "input", 82);
    \u0275\u0275twoWayListener("ngModelChange", function RecruitmentComponent_div_44_Template_input_ngModelChange_21_listener($event) {
      const c_r17 = \u0275\u0275restoreView(_r16).ngIf;
      \u0275\u0275twoWayBindingSet(c_r17.interview, $event) || (c_r17.interview = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "label", 79);
    \u0275\u0275text(23, "Offered CTC");
    \u0275\u0275elementStart(24, "input", 83);
    \u0275\u0275twoWayListener("ngModelChange", function RecruitmentComponent_div_44_Template_input_ngModelChange_24_listener($event) {
      const c_r17 = \u0275\u0275restoreView(_r16).ngIf;
      \u0275\u0275twoWayBindingSet(c_r17.ctc, $event) || (c_r17.ctc = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "label", 84);
    \u0275\u0275text(26, "Notes");
    \u0275\u0275elementStart(27, "textarea", 85);
    \u0275\u0275twoWayListener("ngModelChange", function RecruitmentComponent_div_44_Template_textarea_ngModelChange_27_listener($event) {
      const c_r17 = \u0275\u0275restoreView(_r16).ngIf;
      \u0275\u0275twoWayBindingSet(c_r17.note, $event) || (c_r17.note = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(28, "button", 6);
    \u0275\u0275listener("click", function RecruitmentComponent_div_44_Template_button_click_28_listener() {
      const c_r17 = \u0275\u0275restoreView(_r16).ngIf;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.saveDetails(c_r17));
    });
    \u0275\u0275text(29, "Save details");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "div", 86);
    \u0275\u0275template(31, RecruitmentComponent_div_44_button_31_Template, 2, 0, "button", 87)(32, RecruitmentComponent_div_44_button_32_Template, 2, 1, "button", 88)(33, RecruitmentComponent_div_44_button_33_Template, 2, 0, "button", 88)(34, RecruitmentComponent_div_44_button_34_Template, 2, 0, "button", 87);
    \u0275\u0275elementEnd();
    \u0275\u0275template(35, RecruitmentComponent_div_44_div_35_Template, 4, 1, "div", 89);
    \u0275\u0275elementStart(36, "h3", 38);
    \u0275\u0275text(37, "History");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "ul", 90);
    \u0275\u0275template(39, RecruitmentComponent_div_44_li_39_Template, 3, 5, "li", 91);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_3_0;
    const c_r17 = ctx.ngIf;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(c_r17.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", (tmp_3_0 = ctx_r0.job(c_r17.jobId)) == null ? null : tmp_3_0.title, ", ", c_r17.stage < 0 ? "Rejected" : ctx_r0.stages[c_r17.stage], "");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r0.error);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.saved);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", c_r17.email);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", c_r17.phone);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", c_r17.interview);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", c_r17.ctc);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", c_r17.note);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", c_r17.stage > 0 && !c_r17.employeeId);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", c_r17.stage >= 0 && c_r17.stage < 4);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", c_r17.stage === 4 && !c_r17.employeeId && ctx_r0.canHire);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", c_r17.stage < 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", c_r17.stage >= 0 && c_r17.stage < 4 || c_r17.stage === 4 && !c_r17.employeeId);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngForOf", c_r17.log);
  }
}
function RecruitmentComponent_div_45_p_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 105);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error);
  }
}
function RecruitmentComponent_div_45_Template(rf, ctx) {
  if (rf & 1) {
    const _r24 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 94)(1, "form", 95);
    \u0275\u0275listener("ngSubmit", function RecruitmentComponent_div_45_Template_form_ngSubmit_1_listener() {
      \u0275\u0275restoreView(_r24);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.addJob());
    });
    \u0275\u0275elementStart(2, "h2", 76);
    \u0275\u0275text(3, "New job");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 96);
    \u0275\u0275twoWayListener("ngModelChange", function RecruitmentComponent_div_45_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r24);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.jobForm.title, $event) || (ctx_r0.jobForm.title = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "input", 97);
    \u0275\u0275twoWayListener("ngModelChange", function RecruitmentComponent_div_45_Template_input_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r24);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.jobForm.dept, $event) || (ctx_r0.jobForm.dept = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "input", 98);
    \u0275\u0275twoWayListener("ngModelChange", function RecruitmentComponent_div_45_Template_input_ngModelChange_6_listener($event) {
      \u0275\u0275restoreView(_r24);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.jobForm.location, $event) || (ctx_r0.jobForm.location = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "label", 99);
    \u0275\u0275text(8, "Openings");
    \u0275\u0275elementStart(9, "input", 100);
    \u0275\u0275twoWayListener("ngModelChange", function RecruitmentComponent_div_45_Template_input_ngModelChange_9_listener($event) {
      \u0275\u0275restoreView(_r24);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.jobForm.openings, $event) || (ctx_r0.jobForm.openings = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(10, RecruitmentComponent_div_45_p_10_Template, 2, 1, "p", 101);
    \u0275\u0275elementStart(11, "div", 102)(12, "button", 103);
    \u0275\u0275listener("click", function RecruitmentComponent_div_45_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r24);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.modal = "");
    });
    \u0275\u0275text(13, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "button", 104);
    \u0275\u0275text(15, "Create job");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.jobForm.title);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.jobForm.dept);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.jobForm.location);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.jobForm.openings);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.error);
  }
}
function RecruitmentComponent_div_46_option_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 34);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const j_r26 = ctx.$implicit;
    \u0275\u0275property("value", j_r26.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(j_r26.title);
  }
}
function RecruitmentComponent_div_46_option_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r27 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(s_r27);
  }
}
function RecruitmentComponent_div_46_p_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 105);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error);
  }
}
function RecruitmentComponent_div_46_Template(rf, ctx) {
  if (rf & 1) {
    const _r25 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 94)(1, "form", 95);
    \u0275\u0275listener("ngSubmit", function RecruitmentComponent_div_46_Template_form_ngSubmit_1_listener() {
      \u0275\u0275restoreView(_r25);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.addCand());
    });
    \u0275\u0275elementStart(2, "h2", 76);
    \u0275\u0275text(3, "Add candidate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 106);
    \u0275\u0275twoWayListener("ngModelChange", function RecruitmentComponent_div_46_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r25);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.candForm.name, $event) || (ctx_r0.candForm.name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "input", 107);
    \u0275\u0275twoWayListener("ngModelChange", function RecruitmentComponent_div_46_Template_input_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r25);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.candForm.email, $event) || (ctx_r0.candForm.email = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "input", 108);
    \u0275\u0275twoWayListener("ngModelChange", function RecruitmentComponent_div_46_Template_input_ngModelChange_6_listener($event) {
      \u0275\u0275restoreView(_r25);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.candForm.phone, $event) || (ctx_r0.candForm.phone = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "select", 109);
    \u0275\u0275twoWayListener("ngModelChange", function RecruitmentComponent_div_46_Template_select_ngModelChange_7_listener($event) {
      \u0275\u0275restoreView(_r25);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.candForm.jobId, $event) || (ctx_r0.candForm.jobId = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(8, "option", 32);
    \u0275\u0275text(9, "Choose an open job");
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, RecruitmentComponent_div_46_option_10_Template, 2, 2, "option", 33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "select", 110);
    \u0275\u0275twoWayListener("ngModelChange", function RecruitmentComponent_div_46_Template_select_ngModelChange_11_listener($event) {
      \u0275\u0275restoreView(_r25);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.candForm.source, $event) || (ctx_r0.candForm.source = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275template(12, RecruitmentComponent_div_46_option_12_Template, 2, 1, "option", 91);
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, RecruitmentComponent_div_46_p_13_Template, 2, 1, "p", 101);
    \u0275\u0275elementStart(14, "div", 102)(15, "button", 103);
    \u0275\u0275listener("click", function RecruitmentComponent_div_46_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r25);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.modal = "");
    });
    \u0275\u0275text(16, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "button", 104);
    \u0275\u0275text(18, "Add candidate");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.candForm.name);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.candForm.email);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.candForm.phone);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.candForm.jobId);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r0.openJobs);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.candForm.source);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.sources);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.error);
  }
}
function RecruitmentComponent_div_47_option_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 34);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r30 = ctx.$implicit;
    \u0275\u0275property("value", r_r30.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(r_r30.name);
  }
}
function RecruitmentComponent_div_47_option_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 34);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r31 = ctx.$implicit;
    \u0275\u0275property("value", m_r31.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Reports to ", m_r31.name, "");
  }
}
function RecruitmentComponent_div_47_p_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 105);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error);
  }
}
function RecruitmentComponent_div_47_Template(rf, ctx) {
  if (rf & 1) {
    const _r28 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 111)(1, "form", 95);
    \u0275\u0275listener("ngSubmit", function RecruitmentComponent_div_47_Template_form_ngSubmit_1_listener() {
      const c_r29 = \u0275\u0275restoreView(_r28).ngIf;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.convert(c_r29));
    });
    \u0275\u0275elementStart(2, "h2", 76);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 112);
    \u0275\u0275twoWayListener("ngModelChange", function RecruitmentComponent_div_47_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r28);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.hire.password, $event) || (ctx_r0.hire.password = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "select", 113);
    \u0275\u0275twoWayListener("ngModelChange", function RecruitmentComponent_div_47_Template_select_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r28);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.hire.roleId, $event) || (ctx_r0.hire.roleId = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275template(6, RecruitmentComponent_div_47_option_6_Template, 2, 2, "option", 33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "label", 99);
    \u0275\u0275text(8, "Joining date");
    \u0275\u0275elementStart(9, "input", 114);
    \u0275\u0275twoWayListener("ngModelChange", function RecruitmentComponent_div_47_Template_input_ngModelChange_9_listener($event) {
      \u0275\u0275restoreView(_r28);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.hire.joinDate, $event) || (ctx_r0.hire.joinDate = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "select", 115);
    \u0275\u0275twoWayListener("ngModelChange", function RecruitmentComponent_div_47_Template_select_ngModelChange_10_listener($event) {
      \u0275\u0275restoreView(_r28);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.hire.managerId, $event) || (ctx_r0.hire.managerId = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(11, "option", 32);
    \u0275\u0275text(12, "No manager");
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, RecruitmentComponent_div_47_option_13_Template, 2, 2, "option", 33);
    \u0275\u0275elementEnd();
    \u0275\u0275template(14, RecruitmentComponent_div_47_p_14_Template, 2, 1, "p", 101);
    \u0275\u0275elementStart(15, "div", 102)(16, "button", 103);
    \u0275\u0275listener("click", function RecruitmentComponent_div_47_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r28);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.modal = "");
    });
    \u0275\u0275text(17, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "button", 104);
    \u0275\u0275text(19, "Create employee");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const c_r29 = ctx.ngIf;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Create login for ", c_r29.name, "");
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.hire.password);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.hire.roleId);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.roles);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.hire.joinDate);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.hire.managerId);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r0.managers);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.error);
  }
}
var blankJob = () => ({ title: "", dept: "", location: "", openings: 1 });
var blankCand = () => ({ name: "", email: "", phone: "", source: "Referral", jobId: "" });
var STAGES = ["Applied", "Screening", "Interview", "Offer", "Hired"];
var RecruitmentComponent = class _RecruitmentComponent {
  get jobs() {
    return this.talent.jobs;
  }
  get cands() {
    return this.talent.cands;
  }
  constructor() {
    this.talent = inject(TalentApi);
    this.auth = inject(AuthService);
    this.tenant = inject(TenantService);
    this.stages = STAGES;
    this.sources = ["Referral", "Job portal", "Website", "Agency", "Campus"];
    this.company = this.tenant.companies.find((c) => c.id === this.auth.companyId)?.name ?? "";
    this.tab = "Pipeline";
    this.filter = "";
    this.q = "";
    this.error = "";
    this.saved = "";
    this.jobForm = blankJob();
    this.candForm = blankCand();
    this.modal = "";
    this.id = "";
    this.reason = "";
    this.hire = { password: "", roleId: "employee", joinDate: "", managerId: "" };
    void this.talent.loadRecruitment();
  }
  get canHire() {
    return this.auth.can("users") && this.auth.can("employees.manage");
  }
  get roles() {
    return this.tenant.roles(this.auth.companyId).filter((r) => r.id !== "super" && this.auth.covers(r.permissions));
  }
  get managers() {
    return this.tenant.users(this.auth.companyId).filter((u) => u.active);
  }
  get openJobs() {
    return this.jobs.filter((j) => j.open);
  }
  get shown() {
    return this.cands.filter((c) => (!this.filter || c.jobId === this.filter) && (c.name + c.email).toLowerCase().includes(this.q.toLowerCase()));
  }
  get sel() {
    return this.cands.find((c) => c.id === this.id);
  }
  at(i) {
    return this.shown.filter((c) => c.stage === i);
  }
  get rejected() {
    return this.shown.filter((c) => c.stage < 0);
  }
  get inProcess() {
    return this.cands.filter((c) => c.stage >= 0 && c.stage < 4).length;
  }
  job(id) {
    return this.jobs.find((j) => j.id === id);
  }
  hired(j) {
    return this.cands.filter((c) => c.jobId === j.id && c.stage === 4).length;
  }
  total(j) {
    return this.cands.filter((c) => c.jobId === j.id && c.stage >= 0).length;
  }
  run(fn, ok = "") {
    return __async(this, null, function* () {
      this.error = this.saved = "";
      try {
        yield fn();
        this.saved = ok;
      } catch (e) {
        this.error = e.message;
      }
    });
  }
  addJob() {
    this.run(() => __async(this, null, function* () {
      const f = this.jobForm;
      if (!f.title.trim())
        throw new Error("Enter a job title.");
      if (!(f.openings >= 1))
        throw new Error("Openings must be at least 1.");
      yield this.talent.addJob(__spreadProps(__spreadValues({}, f), { title: f.title.trim() }));
      this.jobForm = blankJob();
      this.modal = "";
    }));
  }
  toggleJob(j) {
    this.run(() => __async(this, null, function* () {
      if (!j.open && this.hired(j) >= j.openings)
        throw new Error("All openings are filled. Raise the openings count first.");
      yield this.talent.saveJob(__spreadProps(__spreadValues({}, j), { open: !j.open }));
    }));
  }
  setOpenings(j, n) {
    this.run(() => __async(this, null, function* () {
      if (n < this.hired(j) || n < 1)
        throw new Error("Openings cannot be below the number already hired.");
      yield this.talent.saveJob(__spreadProps(__spreadValues({}, j), { openings: n }));
    }));
  }
  addCand() {
    this.run(() => __async(this, null, function* () {
      const f = this.candForm, j = this.job(f.jobId);
      if (!f.name.trim() || !/^\S+@\S+\.\S+$/.test(f.email))
        throw new Error("Enter a name and a valid email.");
      if (!j?.open)
        throw new Error("Choose an open job.");
      if (this.cands.some((c) => c.jobId === j.id && c.stage >= -1 && c.email.toLowerCase() === f.email.toLowerCase()))
        throw new Error("This candidate already applied for that job.");
      yield this.talent.addCand(__spreadProps(__spreadValues({}, f), { name: f.name.trim() }));
      this.candForm = blankCand();
      this.modal = "";
    }));
  }
  open(c) {
    this.id = c.id;
    this.error = this.saved = "";
    this.reason = "";
  }
  saveDetails(c) {
    this.run(() => __async(this, null, function* () {
      return this.talent.saveCand(c);
    }), "Saved.");
  }
  move(c, by) {
    this.run(() => __async(this, null, function* () {
      const to = c.stage + by, j = this.job(c.jobId);
      if (to < 0 || to > 4)
        return;
      if (to === 2 && !c.interview) {
        this.open(c);
        throw new Error("Set the interview date before moving to Interview.");
      }
      if (to === 3 && c.stage === 2 && c.interview > (/* @__PURE__ */ new Date()).toISOString().slice(0, 16))
        throw new Error("The interview has not happened yet.");
      if (to === 4) {
        if (!c.ctc.trim()) {
          this.open(c);
          throw new Error("Enter the offered CTC before marking as Hired.");
        }
        if (j && this.hired(j) >= j.openings)
          throw new Error("All openings for this job are filled.");
      }
      yield this.talent.moveCand(c, STAGES[to], { note: `Moved to ${STAGES[to]}` });
      if (to === 4 && j && this.hired(j) + 1 >= j.openings)
        yield this.talent.saveJob(__spreadProps(__spreadValues({}, j), { open: false }));
    }));
  }
  reject(c) {
    this.run(() => __async(this, null, function* () {
      if (!this.reason.trim())
        throw new Error("Give a reason for rejecting.");
      yield this.talent.moveCand(c, "Rejected", { note: "Rejected: " + this.reason.trim() });
      this.id = "";
    }));
  }
  reconsider(c) {
    this.run(() => __async(this, null, function* () {
      return this.talent.moveCand(c, "Applied", { note: "Reconsidered" });
    }));
  }
  convert(c) {
    this.run(() => __async(this, null, function* () {
      yield this.talent.convert(c, this.hire);
      yield this.tenant.hydrate();
      this.hire = { password: "", roleId: "employee", joinDate: "", managerId: "" };
      this.modal = "";
    }), "Employee created. Continue onboarding in Employees.");
  }
  static {
    this.\u0275fac = function RecruitmentComponent_Factory(t) {
      return new (t || _RecruitmentComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RecruitmentComponent, selectors: [["ng-component"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 48, vars: 18, consts: [[1, "mx-auto", "space-y-5"], [1, "flex", "flex-col", "gap-3", "sm:flex-row", "sm:items-end", "sm:justify-between"], [1, "text-xs", "font-bold", "uppercase", "tracking-[0.18em]", "text-brand"], [1, "mt-1", "font-display", "text-3xl", "font-extrabold"], [1, "mt-1", "text-sm", "text-ink/50"], [1, "flex", "gap-2"], [1, "btn-ghost", 3, "click"], [1, "btn-brand", 3, "click"], [1, "grid", "grid-cols-2", "gap-3", "lg:grid-cols-4"], [1, "rounded-[24px]", "bg-brand", "p-5", "text-white"], [1, "text-sm", "font-bold", "opacity-70"], [1, "mt-2", "font-display", "text-3xl", "font-extrabold"], [1, "rounded-[24px]", "bg-sun", "p-5"], [1, "rounded-[24px]", "bg-mint", "p-5"], [1, "rounded-[24px]", "border", "border-ink/10", "bg-white", "p-5"], ["class", "rounded-xl bg-rose/10 px-3 py-2 text-sm font-bold text-rose", "role", "alert", 4, "ngIf"], ["class", "rounded-xl bg-mint/20 px-3 py-2 text-sm font-bold", "role", "status", 4, "ngIf"], [1, "flex", "flex-wrap", "items-center", "gap-3"], [1, "flex", "gap-1", "rounded-xl", "bg-paper", "p-1", "text-sm", "font-bold"], ["class", "rounded-lg px-4 py-1.5", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], [4, "ngIf"], ["class", "grid items-start gap-4 sm:grid-cols-2 xl:grid-cols-5", 4, "ngIf"], ["class", "rounded-[28px] border border-ink/10 bg-white p-5", 4, "ngIf"], ["class", "grid gap-4 md:grid-cols-2 xl:grid-cols-3", 4, "ngIf"], ["class", "fixed inset-0 z-50 flex justify-end bg-ink/60 backdrop-blur-sm", 3, "click", 4, "ngIf"], ["class", "fixed inset-0 z-50 grid place-items-center bg-ink/60 p-4 backdrop-blur-md", 4, "ngIf"], ["class", "fixed inset-0 z-[60] grid place-items-center bg-ink/60 p-4 backdrop-blur-md", 4, "ngIf"], ["role", "alert", 1, "rounded-xl", "bg-rose/10", "px-3", "py-2", "text-sm", "font-bold", "text-rose"], ["role", "status", 1, "rounded-xl", "bg-mint/20", "px-3", "py-2", "text-sm", "font-bold"], [1, "rounded-lg", "px-4", "py-1.5", 3, "click", "ngClass"], ["placeholder", "Search candidates", 1, "input", "!w-56", 3, "ngModelChange", "ngModel"], ["aria-label", "Filter by job", 1, "input", "!w-52", 3, "ngModelChange", "ngModel"], ["value", ""], [3, "value", 4, "ngFor", "ngForOf"], [3, "value"], [1, "grid", "items-start", "gap-4", "sm:grid-cols-2", "xl:grid-cols-5"], ["class", "rounded-[28px] border border-ink/10 bg-white p-4", 4, "ngFor", "ngForOf"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-4"], [1, "font-bold"], [1, "text-ink/40"], ["class", "mt-3 rounded-2xl bg-paper p-3 text-sm", 4, "ngFor", "ngForOf"], ["class", "mt-3 text-xs text-ink/40", 4, "ngIf"], [1, "mt-3", "rounded-2xl", "bg-paper", "p-3", "text-sm"], [1, "text-left", 3, "click"], [1, "block"], [1, "block", "text-xs", "text-ink/50"], ["class", "mt-1 text-xs font-bold text-brand", 4, "ngIf"], ["class", "mt-1 text-xs font-bold text-ink/60", 4, "ngIf"], [1, "mt-2", "flex", "gap-1"], ["class", "btn-ghost !px-2 !py-1 text-xs", 3, "click", 4, "ngIf"], [1, "btn-ghost", "!px-2", "!py-1", "text-xs", 3, "click"], [1, "mt-1", "text-xs", "font-bold", "text-brand"], [1, "mt-1", "text-xs", "font-bold", "text-ink/60"], [1, "mt-3", "text-xs", "text-ink/40"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5"], ["class", "mt-2 flex items-center gap-2 text-sm", 4, "ngFor", "ngForOf"], [1, "mt-2", "flex", "items-center", "gap-2", "text-sm"], [1, "flex-1"], [1, "grid", "gap-4", "md:grid-cols-2", "xl:grid-cols-3"], ["class", "rounded-[28px] border border-ink/10 bg-white p-5", 4, "ngFor", "ngForOf"], ["class", "col-span-full py-10 text-center text-sm text-ink/50", 4, "ngIf"], [1, "flex", "items-start", "gap-2"], [1, "font-display", "text-lg", "font-extrabold"], [1, "text-xs", "text-ink/50"], [1, "rounded-full", "px-3", "py-1", "text-xs", "font-bold", 3, "ngClass"], [1, "mt-3", "text-sm"], [1, "mt-2", "h-2", "rounded-full", "bg-paper"], [1, "h-full", "rounded-full", "bg-brand"], [1, "mt-4", "flex", "items-center", "gap-2"], [1, "text-xs", "font-bold"], ["type", "number", "min", "1", 1, "input", "ml-1", "!inline-block", "!w-16", "!py-1", 3, "change", "value"], [1, "btn-ghost", "ml-auto", 3, "click"], [1, "col-span-full", "py-10", "text-center", "text-sm", "text-ink/50"], [1, "fixed", "inset-0", "z-50", "flex", "justify-end", "bg-ink/60", "backdrop-blur-sm", 3, "click"], [1, "h-full", "w-full", "max-w-lg", "space-y-4", "overflow-y-auto", "bg-white", "p-6", 3, "click"], [1, "flex", "items-start", "gap-3"], [1, "font-display", "text-2xl", "font-extrabold"], [1, "text-sm", "text-ink/55"], [1, "grid", "gap-3", "sm:grid-cols-2"], [1, "text-sm", "font-bold"], ["disabled", "", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], [1, "input", "mt-1", 3, "ngModelChange", "ngModel"], ["type", "datetime-local", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], ["placeholder", "e.g. 8 LPA", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], [1, "text-sm", "font-bold", "sm:col-span-2"], ["rows", "2", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], [1, "flex", "flex-wrap", "gap-2", "border-t", "border-ink/10", "pt-4"], ["class", "btn-ghost", 3, "click", 4, "ngIf"], ["class", "btn-brand", 3, "click", 4, "ngIf"], ["class", "flex gap-2", 4, "ngIf"], [1, "space-y-1", "text-xs", "text-ink/60"], [4, "ngFor", "ngForOf"], ["placeholder", "Reason for rejecting", 1, "input", 3, "ngModelChange", "ngModel"], [1, "btn-ghost", "text-rose", 3, "click"], [1, "fixed", "inset-0", "z-50", "grid", "place-items-center", "bg-ink/60", "p-4", "backdrop-blur-md"], [1, "w-full", "max-w-md", "space-y-3", "rounded-[28px]", "bg-white", "p-6", 3, "ngSubmit"], ["name", "t", "placeholder", "Job title", 1, "input", 3, "ngModelChange", "ngModel"], ["name", "d", "placeholder", "Department", 1, "input", 3, "ngModelChange", "ngModel"], ["name", "l", "placeholder", "Location", 1, "input", 3, "ngModelChange", "ngModel"], [1, "block", "text-sm", "font-bold"], ["type", "number", "min", "1", "name", "o", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], ["class", "text-sm font-bold text-rose", "role", "alert", 4, "ngIf"], [1, "flex", "justify-end", "gap-2"], ["type", "button", 1, "btn-ghost", 3, "click"], [1, "btn-brand"], ["role", "alert", 1, "text-sm", "font-bold", "text-rose"], ["name", "n", "placeholder", "Name", 1, "input", 3, "ngModelChange", "ngModel"], ["name", "e", "placeholder", "Email", 1, "input", 3, "ngModelChange", "ngModel"], ["name", "p", "placeholder", "Phone", 1, "input", 3, "ngModelChange", "ngModel"], ["name", "j", "aria-label", "Job", 1, "input", 3, "ngModelChange", "ngModel"], ["name", "s", "aria-label", "Source", 1, "input", 3, "ngModelChange", "ngModel"], [1, "fixed", "inset-0", "z-[60]", "grid", "place-items-center", "bg-ink/60", "p-4", "backdrop-blur-md"], ["type", "password", "name", "pw", "placeholder", "Temporary password (8+ characters)", "autocomplete", "new-password", 1, "input", 3, "ngModelChange", "ngModel"], ["name", "r", "aria-label", "Role", 1, "input", 3, "ngModelChange", "ngModel"], ["type", "date", "name", "jd", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], ["name", "m", "aria-label", "Reports to", 1, "input", 3, "ngModelChange", "ngModel"]], template: function RecruitmentComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "p", 2);
        \u0275\u0275text(4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "h1", 3);
        \u0275\u0275text(6, "Recruitment");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "p", 4);
        \u0275\u0275text(8);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "div", 5)(10, "button", 6);
        \u0275\u0275listener("click", function RecruitmentComponent_Template_button_click_10_listener() {
          ctx.modal = "job";
          return ctx.error = "";
        });
        \u0275\u0275text(11, "New job");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(12, "button", 7);
        \u0275\u0275listener("click", function RecruitmentComponent_Template_button_click_12_listener() {
          ctx.modal = "cand";
          return ctx.error = "";
        });
        \u0275\u0275text(13, "Add candidate");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(14, "div", 8)(15, "div", 9)(16, "p", 10);
        \u0275\u0275text(17, "Open jobs");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "p", 11);
        \u0275\u0275text(19);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(20, "div", 12)(21, "p", 10);
        \u0275\u0275text(22, "In process");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(23, "p", 11);
        \u0275\u0275text(24);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(25, "div", 13)(26, "p", 10);
        \u0275\u0275text(27, "Hired");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(28, "p", 11);
        \u0275\u0275text(29);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(30, "div", 14)(31, "p", 10);
        \u0275\u0275text(32, "Rejected");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(33, "p", 11);
        \u0275\u0275text(34);
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(35, RecruitmentComponent_p_35_Template, 2, 1, "p", 15)(36, RecruitmentComponent_p_36_Template, 2, 1, "p", 16);
        \u0275\u0275elementStart(37, "div", 17)(38, "div", 18);
        \u0275\u0275template(39, RecruitmentComponent_button_39_Template, 2, 2, "button", 19);
        \u0275\u0275elementEnd();
        \u0275\u0275template(40, RecruitmentComponent_ng_container_40_Template, 6, 3, "ng-container", 20);
        \u0275\u0275elementEnd();
        \u0275\u0275template(41, RecruitmentComponent_div_41_Template, 2, 1, "div", 21)(42, RecruitmentComponent_section_42_Template, 4, 1, "section", 22)(43, RecruitmentComponent_div_43_Template, 3, 2, "div", 23)(44, RecruitmentComponent_div_44_Template, 40, 16, "div", 24)(45, RecruitmentComponent_div_45_Template, 16, 5, "div", 25)(46, RecruitmentComponent_div_46_Template, 19, 8, "div", 25)(47, RecruitmentComponent_div_47_Template, 20, 8, "div", 26);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1("People, ", ctx.company, "");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1("Jobs and candidates belong to ", ctx.company, " only.");
        \u0275\u0275advance(11);
        \u0275\u0275textInterpolate(ctx.openJobs.length);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.inProcess);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.at(4).length);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.rejected.length);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.error && !ctx.modal && !ctx.sel);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.saved && !ctx.sel);
        \u0275\u0275advance(3);
        \u0275\u0275property("ngForOf", \u0275\u0275pureFunction0(17, _c0));
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.tab === "Pipeline");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.tab === "Pipeline");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.tab === "Pipeline" && ctx.rejected.length);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.tab === "Jobs");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.sel);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.modal === "job");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.modal === "cand");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.modal === "hire" && ctx.sel);
      }
    }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, DatePipe, FormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, MinValidator, NgModel, NgForm], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RecruitmentComponent, { className: "RecruitmentComponent", filePath: "src\\app\\recruitment\\recruitment.component.ts", lineNumber: 18 });
})();
export {
  RecruitmentComponent
};
//# sourceMappingURL=chunk-AIX6MCXK.js.map
