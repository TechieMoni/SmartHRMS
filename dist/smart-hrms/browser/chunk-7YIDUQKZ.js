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
  NgClass,
  NgForOf,
  NgIf,
  TalentApi,
  inject,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpropertyInterpolate1,
  ɵɵpureFunction0,
  ɵɵresetView,
  ɵɵrestoreView,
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

// src/app/surveys/surveys.component.ts
var _c0 = () => [1, 2, 3, 4, 5];
function SurveysComponent_button_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 11);
    \u0275\u0275listener("click", function SurveysComponent_button_9_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.modal = "create";
      return \u0275\u0275resetView(ctx_r1.error = "");
    });
    \u0275\u0275text(1, "New survey");
    \u0275\u0275elementEnd();
  }
}
function SurveysComponent_button_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 12);
    \u0275\u0275listener("click", function SurveysComponent_button_11_Template_button_click_0_listener() {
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
function SurveysComponent_section_12_article_1_span_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 20);
    \u0275\u0275text(1, "Responded");
    \u0275\u0275elementEnd();
  }
}
function SurveysComponent_section_12_article_1_button_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 11);
    \u0275\u0275listener("click", function SurveysComponent_section_12_article_1_button_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const s_r6 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.take(s_r6));
    });
    \u0275\u0275text(1, "Take survey");
    \u0275\u0275elementEnd();
  }
}
function SurveysComponent_section_12_article_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 16)(1, "div", 17)(2, "b");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 18);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(6, SurveysComponent_section_12_article_1_span_6_Template, 2, 0, "span", 19)(7, SurveysComponent_section_12_article_1_button_7_Template, 2, 0, "button", 5);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(s_r6.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", s_r6.qs.length, " questions, ", s_r6.anon ? "anonymous" : "named", "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.done(s_r6));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.done(s_r6));
  }
}
function SurveysComponent_section_12_p_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 21);
    \u0275\u0275text(1, "No open surveys.");
    \u0275\u0275elementEnd();
  }
}
function SurveysComponent_section_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 13);
    \u0275\u0275template(1, SurveysComponent_section_12_article_1_Template, 8, 5, "article", 14)(2, SurveysComponent_section_12_p_2_Template, 2, 0, "p", 15);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.open);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.open.length);
  }
}
function SurveysComponent_section_13_article_1_button_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 29);
    \u0275\u0275listener("click", function SurveysComponent_section_13_article_1_button_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const s_r8 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.close(s_r8));
    });
    \u0275\u0275text(1, "Close survey");
    \u0275\u0275elementEnd();
  }
}
function SurveysComponent_section_13_article_1_div_8_p_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 33);
    \u0275\u0275text(1, "Average ");
    \u0275\u0275elementStart(2, "b", 34);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " / 5");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const q_r9 = \u0275\u0275nextContext().$implicit;
    const s_r8 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.avg(s_r8, q_r9));
  }
}
function SurveysComponent_section_13_article_1_div_8_ul_4_li_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r10 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r10);
  }
}
function SurveysComponent_section_13_article_1_div_8_ul_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 35);
    \u0275\u0275template(1, SurveysComponent_section_13_article_1_div_8_ul_4_li_1_Template, 2, 1, "li", 36);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const q_r9 = \u0275\u0275nextContext().$implicit;
    const s_r8 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.texts(s_r8, q_r9));
  }
}
function SurveysComponent_section_13_article_1_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 30)(1, "b");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, SurveysComponent_section_13_article_1_div_8_p_3_Template, 5, 1, "p", 31)(4, SurveysComponent_section_13_article_1_div_8_ul_4_Template, 2, 1, "ul", 32);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const q_r9 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(q_r9.text);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", q_r9.type === "rating");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", q_r9.type === "text");
  }
}
function SurveysComponent_section_13_article_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 24)(1, "div", 25)(2, "div", 17)(3, "h2", 26);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 18);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(7, SurveysComponent_section_13_article_1_button_7_Template, 2, 0, "button", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, SurveysComponent_section_13_article_1_div_8_Template, 5, 3, "div", 28);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r8 = ctx.$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(s_r8.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", s_r8.answers.length, " responses, ", s_r8.open ? "open" : "closed", "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", s_r8.open);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", s_r8.qs);
  }
}
function SurveysComponent_section_13_p_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 21);
    \u0275\u0275text(1, "No surveys yet.");
    \u0275\u0275elementEnd();
  }
}
function SurveysComponent_section_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 22);
    \u0275\u0275template(1, SurveysComponent_section_13_article_1_Template, 9, 5, "article", 23)(2, SurveysComponent_section_13_p_2_Template, 2, 0, "p", 15);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.list);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.list.length);
  }
}
function SurveysComponent_div_14_p_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 53);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.fe["title"]);
  }
}
function SurveysComponent_div_14_div_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 54)(1, "input", 55);
    \u0275\u0275twoWayListener("ngModelChange", function SurveysComponent_div_14_div_17_Template_input_ngModelChange_1_listener($event) {
      const q_r13 = \u0275\u0275restoreView(_r12).$implicit;
      \u0275\u0275twoWayBindingSet(q_r13.text, $event) || (q_r13.text = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "select", 56);
    \u0275\u0275twoWayListener("ngModelChange", function SurveysComponent_div_14_div_17_Template_select_ngModelChange_2_listener($event) {
      const q_r13 = \u0275\u0275restoreView(_r12).$implicit;
      \u0275\u0275twoWayBindingSet(q_r13.type, $event) || (q_r13.type = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(3, "option", 57);
    \u0275\u0275text(4, "Rating");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "option", 58);
    \u0275\u0275text(6, "Text");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "button", 59);
    \u0275\u0275listener("click", function SurveysComponent_div_14_div_17_Template_button_click_7_listener() {
      const i_r14 = \u0275\u0275restoreView(_r12).index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.delQ(i_r14));
    });
    \u0275\u0275text(8, "\xD7");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const q_r13 = ctx.$implicit;
    const i_r14 = ctx.index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275propertyInterpolate1("placeholder", "Question ", i_r14 + 1, " *");
    \u0275\u0275property("name", "q" + i_r14);
    \u0275\u0275twoWayProperty("ngModel", q_r13.text);
    \u0275\u0275attribute("aria-label", "Question " + (i_r14 + 1));
    \u0275\u0275advance();
    \u0275\u0275property("name", "t" + i_r14);
    \u0275\u0275twoWayProperty("ngModel", q_r13.type);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx_r1.f.qs.length < 2);
  }
}
function SurveysComponent_div_14_p_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 60);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.fe["qs"]);
  }
}
function SurveysComponent_div_14_p_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 61);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.error);
  }
}
function SurveysComponent_div_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 37)(1, "form", 38);
    \u0275\u0275listener("ngSubmit", function SurveysComponent_div_14_Template_form_ngSubmit_1_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.create());
    });
    \u0275\u0275elementStart(2, "h2", 39);
    \u0275\u0275text(3, "New survey");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 18)(5, "span", 40);
    \u0275\u0275text(6, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275text(7, " marks required fields.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "label", 41);
    \u0275\u0275text(9, "Title ");
    \u0275\u0275elementStart(10, "span", 42);
    \u0275\u0275text(11, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "input", 43);
    \u0275\u0275twoWayListener("ngModelChange", function SurveysComponent_div_14_Template_input_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.f.title, $event) || (ctx_r1.f.title = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, SurveysComponent_div_14_p_13_Template, 2, 1, "p", 44);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "label", 45)(15, "input", 46);
    \u0275\u0275twoWayListener("ngModelChange", function SurveysComponent_div_14_Template_input_ngModelChange_15_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.f.anon, $event) || (ctx_r1.f.anon = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(16, "Anonymous responses");
    \u0275\u0275elementEnd();
    \u0275\u0275template(17, SurveysComponent_div_14_div_17_Template, 9, 8, "div", 47)(18, SurveysComponent_div_14_p_18_Template, 2, 1, "p", 48);
    \u0275\u0275elementStart(19, "button", 49);
    \u0275\u0275listener("click", function SurveysComponent_div_14_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.addQ());
    });
    \u0275\u0275text(20, "Add question");
    \u0275\u0275elementEnd();
    \u0275\u0275template(21, SurveysComponent_div_14_p_21_Template, 2, 1, "p", 50);
    \u0275\u0275elementStart(22, "div", 51)(23, "button", 49);
    \u0275\u0275listener("click", function SurveysComponent_div_14_Template_button_click_23_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.modal = "");
    });
    \u0275\u0275text(24, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "button", 52);
    \u0275\u0275text(26, "Publish survey");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(12);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.f.title);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.fe["title"]);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.f.anon);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.f.qs);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.fe["qs"]);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.error);
  }
}
function SurveysComponent_div_15_div_6_span_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 40);
    \u0275\u0275text(1, "*");
    \u0275\u0275elementEnd();
  }
}
function SurveysComponent_div_15_div_6_div_4_button_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 69);
    \u0275\u0275listener("click", function SurveysComponent_div_15_div_6_div_4_button_1_Template_button_click_0_listener() {
      const n_r17 = \u0275\u0275restoreView(_r16).$implicit;
      const q_r18 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.ans[q_r18.id] = n_r17);
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const n_r17 = ctx.$implicit;
    const q_r18 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r1.ans[q_r18.id] === n_r17 ? "border-brand bg-brand text-white" : "border-ink/10");
    \u0275\u0275attribute("aria-label", n_r17 + " out of 5");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(n_r17);
  }
}
function SurveysComponent_div_15_div_6_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 67);
    \u0275\u0275template(1, SurveysComponent_div_15_div_6_div_4_button_1_Template, 2, 3, "button", 68);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", \u0275\u0275pureFunction0(1, _c0));
  }
}
function SurveysComponent_div_15_div_6_textarea_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "textarea", 70);
    \u0275\u0275twoWayListener("ngModelChange", function SurveysComponent_div_15_div_6_textarea_5_Template_textarea_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r19);
      const q_r18 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.ans[q_r18.id], $event) || (ctx_r1.ans[q_r18.id] = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const q_r18 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("name", q_r18.id);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.ans[q_r18.id]);
  }
}
function SurveysComponent_div_15_div_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "p", 63);
    \u0275\u0275text(2);
    \u0275\u0275template(3, SurveysComponent_div_15_div_6_span_3_Template, 2, 0, "span", 64);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, SurveysComponent_div_15_div_6_div_4_Template, 2, 2, "div", 65)(5, SurveysComponent_div_15_div_6_textarea_5_Template, 1, 2, "textarea", 66);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const q_r18 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", q_r18.text, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", q_r18.type === "rating");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", q_r18.type === "rating");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", q_r18.type === "text");
  }
}
function SurveysComponent_div_15_p_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 61);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.error);
  }
}
function SurveysComponent_div_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 37)(1, "form", 62);
    \u0275\u0275listener("ngSubmit", function SurveysComponent_div_15_Template_form_ngSubmit_1_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.submit());
    });
    \u0275\u0275elementStart(2, "h2", 39);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 18);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, SurveysComponent_div_15_div_6_Template, 6, 4, "div", 36)(7, SurveysComponent_div_15_p_7_Template, 2, 1, "p", 50);
    \u0275\u0275elementStart(8, "div", 51)(9, "button", 49);
    \u0275\u0275listener("click", function SurveysComponent_div_15_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.modal = "");
    });
    \u0275\u0275text(10, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "button", 52);
    \u0275\u0275text(12, "Submit");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const s_r20 = ctx.ngIf;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(s_r20.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r20.anon ? "Your answers are anonymous." : "Your name is attached to your answers.");
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", s_r20.qs);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.error);
  }
}
var SurveysComponent = class _SurveysComponent {
  get list() {
    return this.talent.surveys;
  }
  constructor() {
    this.talent = inject(TalentApi);
    this.auth = inject(AuthService);
    this.toast = inject(ToastService);
    this.manage = this.auth.can("employees.manage");
    this.me = this.auth.currentUser.id;
    this.tab = "Open surveys";
    this.tabs = this.manage ? ["Open surveys", "Results"] : ["Open surveys"];
    this.modal = "";
    this.error = "";
    this.fe = {};
    this.f = { title: "", anon: true, qs: [{ id: "q1", text: "", type: "rating" }] };
    this.taking = null;
    this.ans = {};
    void this.talent.loadSurveys();
  }
  get open() {
    return this.list.filter((s) => s.open);
  }
  done(s) {
    return s.by.includes(this.me);
  }
  addQ() {
    this.f.qs = [...this.f.qs, { id: "q" + (this.f.qs.length + 1) + Date.now() % 1e3, text: "", type: "rating" }];
  }
  delQ(i) {
    this.f.qs = this.f.qs.filter((_, n) => n !== i);
  }
  create() {
    return __async(this, null, function* () {
      this.fe = {};
      this.error = "";
      if (this.f.title.trim().length < 3)
        this.fe["title"] = "Enter a survey title.";
      if (!this.f.qs.length || this.f.qs.some((q) => q.text.trim().length < 3))
        this.fe["qs"] = "Every question needs at least 3 characters.";
      if (Object.keys(this.fe).length) {
        this.error = "Please fix the highlighted fields.";
        return;
      }
      try {
        yield this.talent.addSurvey({ title: this.f.title.trim(), anon: this.f.anon, qs: this.f.qs.map((q) => __spreadProps(__spreadValues({}, q), { text: q.text.trim() })) });
        this.modal = "";
        this.f = { title: "", anon: true, qs: [{ id: "q1", text: "", type: "rating" }] };
        this.toast.ok("Survey published to everyone.");
      } catch (e) {
        this.error = e.message;
      }
    });
  }
  take(s) {
    this.taking = s;
    this.ans = {};
    this.error = "";
    this.modal = "take";
  }
  submit() {
    return __async(this, null, function* () {
      const s = this.taking;
      if (s.qs.some((q) => q.type === "rating" && !this.ans[q.id])) {
        this.error = "Please rate every rating question.";
        return;
      }
      if (this.done(s)) {
        this.error = "You have already responded.";
        return;
      }
      try {
        yield this.talent.respond(s.id, this.ans);
        this.modal = "";
        this.toast.ok("Thank you. Your response was recorded.");
      } catch (e) {
        this.error = e.message;
      }
    });
  }
  close(s) {
    return __async(this, null, function* () {
      yield this.talent.closeSurvey(s.id);
      this.toast.ok("Survey closed.");
    });
  }
  avg(s, q) {
    const row = s.results?.results?.find((x) => x.id === q.id);
    if (row?.average != null)
      return Number(row.average).toFixed(1);
    const v = s.answers.map((a) => +a.a[q.id]).filter((n) => n > 0);
    return v.length ? (v.reduce((x, y) => x + y, 0) / v.length).toFixed(1) : "-";
  }
  texts(s, q) {
    const row = s.results?.results?.find((x) => x.id === q.id);
    if (row?.answers)
      return row.answers;
    return s.answers.map((a) => String(a.a[q.id] ?? "")).filter(Boolean);
  }
  static {
    this.\u0275fac = function SurveysComponent_Factory(t) {
      return new (t || _SurveysComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SurveysComponent, selectors: [["ng-component"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 16, vars: 6, consts: [[1, "mx-auto", "space-y-5"], [1, "flex", "flex-col", "gap-3", "sm:flex-row", "sm:items-end", "sm:justify-between"], [1, "text-xs", "font-bold", "uppercase", "tracking-[0.18em]", "text-brand"], [1, "mt-1", "font-display", "text-3xl", "font-extrabold"], [1, "mt-1", "text-sm", "text-ink/50"], ["class", "btn-brand", 3, "click", 4, "ngIf"], [1, "flex", "w-fit", "flex-wrap", "gap-1", "rounded-xl", "bg-paper", "p-1", "text-sm", "font-bold"], ["type", "button", "class", "rounded-lg px-4 py-1.5", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], ["class", "rounded-[28px] border border-ink/10 bg-white p-5 shadow-[0_16px_40px_rgba(23,19,46,.05)] space-y-2", 4, "ngIf"], ["class", "space-y-4", 4, "ngIf"], ["class", "fixed inset-0 z-50 grid place-items-center bg-ink/60 p-4 backdrop-blur-md", 4, "ngIf"], [1, "btn-brand", 3, "click"], ["type", "button", 1, "rounded-lg", "px-4", "py-1.5", 3, "click", "ngClass"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5", "shadow-[0_16px_40px_rgba(23,19,46,.05)]", "space-y-2"], ["class", "flex flex-wrap items-center gap-3 rounded-2xl border border-ink/5 p-3", 4, "ngFor", "ngForOf"], ["class", "py-10 text-center text-sm text-ink/50", 4, "ngIf"], [1, "flex", "flex-wrap", "items-center", "gap-3", "rounded-2xl", "border", "border-ink/5", "p-3"], [1, "flex-1"], [1, "text-xs", "text-ink/50"], ["class", "rounded-full bg-mint/25 px-3 py-1 text-xs font-bold", 4, "ngIf"], [1, "rounded-full", "bg-mint/25", "px-3", "py-1", "text-xs", "font-bold"], [1, "py-10", "text-center", "text-sm", "text-ink/50"], [1, "space-y-4"], ["class", "rounded-[28px] border border-ink/10 bg-white p-5 shadow-[0_16px_40px_rgba(23,19,46,.05)]", 4, "ngFor", "ngForOf"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5", "shadow-[0_16px_40px_rgba(23,19,46,.05)]"], [1, "flex", "items-center", "gap-3"], [1, "font-display", "text-lg", "font-extrabold"], ["class", "btn-ghost", 3, "click", 4, "ngIf"], ["class", "mt-3 rounded-2xl bg-paper p-3 text-sm", 4, "ngFor", "ngForOf"], [1, "btn-ghost", 3, "click"], [1, "mt-3", "rounded-2xl", "bg-paper", "p-3", "text-sm"], ["class", "mt-1", 4, "ngIf"], ["class", "mt-1 list-disc pl-5 text-ink/70", 4, "ngIf"], [1, "mt-1"], [1, "text-brand"], [1, "mt-1", "list-disc", "pl-5", "text-ink/70"], [4, "ngFor", "ngForOf"], [1, "fixed", "inset-0", "z-50", "grid", "place-items-center", "bg-ink/60", "p-4", "backdrop-blur-md"], [1, "max-h-[90dvh]", "w-full", "max-w-lg", "space-y-3", "overflow-y-auto", "rounded-[28px]", "bg-white", "p-6", 3, "ngSubmit"], [1, "font-display", "text-2xl", "font-extrabold"], [1, "text-rose"], [1, "block", "text-sm", "font-bold"], ["aria-hidden", "true", 1, "text-rose"], ["type", "text", "name", "f.title", "placeholder", "", "autocomplete", "off", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], ["class", "mt-1 text-xs font-bold text-rose", "role", "alert", 4, "ngIf"], [1, "flex", "items-center", "gap-2", "text-sm", "font-bold"], ["type", "checkbox", "name", "anon", 1, "accent-brand", 3, "ngModelChange", "ngModel"], ["class", "flex gap-2", 4, "ngFor", "ngForOf"], ["class", "text-xs font-bold text-rose", "role", "alert", 4, "ngIf"], ["type", "button", 1, "btn-ghost", 3, "click"], ["class", "rounded-xl bg-rose/10 px-3 py-2 text-sm font-bold text-rose", "role", "alert", 4, "ngIf"], [1, "flex", "justify-end", "gap-2"], [1, "btn-brand"], ["role", "alert", 1, "mt-1", "text-xs", "font-bold", "text-rose"], [1, "flex", "gap-2"], [1, "input", 3, "ngModelChange", "name", "ngModel", "placeholder"], ["aria-label", "Type", 1, "input", "!w-28", 3, "ngModelChange", "name", "ngModel"], ["value", "rating"], ["value", "text"], ["type", "button", 1, "btn-ghost", 3, "click", "disabled"], ["role", "alert", 1, "text-xs", "font-bold", "text-rose"], ["role", "alert", 1, "rounded-xl", "bg-rose/10", "px-3", "py-2", "text-sm", "font-bold", "text-rose"], [1, "max-h-[90dvh]", "w-full", "max-w-lg", "space-y-4", "overflow-y-auto", "rounded-[28px]", "bg-white", "p-6", 3, "ngSubmit"], [1, "text-sm", "font-bold"], ["class", "text-rose", 4, "ngIf"], ["class", "mt-2 flex gap-2", 4, "ngIf"], ["class", "input mt-2", "rows", "2", 3, "name", "ngModel", "ngModelChange", 4, "ngIf"], [1, "mt-2", "flex", "gap-2"], ["type", "button", "class", "h-10 w-10 rounded-xl border font-bold", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], ["type", "button", 1, "h-10", "w-10", "rounded-xl", "border", "font-bold", 3, "click", "ngClass"], ["rows", "2", 1, "input", "mt-2", 3, "ngModelChange", "name", "ngModel"]], template: function SurveysComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "p", 2);
        \u0275\u0275text(4, "My work");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "h1", 3);
        \u0275\u0275text(6, "Surveys");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "p", 4);
        \u0275\u0275text(8, "Share feedback and see how the company feels.");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(9, SurveysComponent_button_9_Template, 2, 0, "button", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "div", 6);
        \u0275\u0275template(11, SurveysComponent_button_11_Template, 2, 2, "button", 7);
        \u0275\u0275elementEnd();
        \u0275\u0275template(12, SurveysComponent_section_12_Template, 3, 2, "section", 8)(13, SurveysComponent_section_13_Template, 3, 2, "section", 9)(14, SurveysComponent_div_14_Template, 27, 6, "div", 10)(15, SurveysComponent_div_15_Template, 13, 4, "div", 10);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(9);
        \u0275\u0275property("ngIf", ctx.manage);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngForOf", ctx.tabs);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.tab === "Open surveys");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.tab === "Results");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.modal === "create");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.modal === "take" && ctx.taking);
      }
    }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, FormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, NgModel, NgForm], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SurveysComponent, { className: "SurveysComponent", filePath: "src\\app\\surveys\\surveys.component.ts", lineNumber: 12 });
})();
export {
  SurveysComponent
};
//# sourceMappingURL=chunk-7YIDUQKZ.js.map
