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
  AttendanceService,
  AuthService,
  CommonModule,
  NgClass,
  NgForOf,
  NgIf,
  NgStyle,
  TenantService,
  dur,
  inject,
  isoDate,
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
  ɵɵproperty,
  ɵɵpropertyInterpolate,
  ɵɵpureFunction1,
  ɵɵpureFunction4,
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
  __async
} from "./chunk-67KAOBVB.js";

// src/app/attendance/attendance.component.ts
var _c0 = (a0) => ({ width: a0 });
var _c1 = (a0, a1, a2, a3) => [a0, a1, a2, a3];
function AttendanceComponent_select_10_option_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 87);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const u_r3 = ctx.$implicit;
    \u0275\u0275property("value", u_r3.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(u_r3.name);
  }
}
function AttendanceComponent_select_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "select", 86);
    \u0275\u0275listener("ngModelChange", function AttendanceComponent_select_10_Template_select_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.view($event));
    });
    \u0275\u0275elementStart(1, "option", 87);
    \u0275\u0275text(2, "My attendance");
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, AttendanceComponent_select_10_option_3_Template, 2, 2, "option", 88);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngModel", ctx_r1.viewId);
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx_r1.me.id);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.team);
  }
}
function AttendanceComponent_article_16__svg_svg_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "svg", 50);
    \u0275\u0275element(1, "path", 99);
    \u0275\u0275elementEnd();
  }
}
function AttendanceComponent_article_16__svg_svg_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "svg", 50);
    \u0275\u0275element(1, "circle", 36)(2, "path", 37);
    \u0275\u0275elementEnd();
  }
}
function AttendanceComponent_article_16__svg_svg_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "svg", 50);
    \u0275\u0275element(1, "path", 100);
    \u0275\u0275elementEnd();
  }
}
function AttendanceComponent_article_16__svg_svg_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "svg", 50);
    \u0275\u0275element(1, "path", 101);
    \u0275\u0275elementEnd();
  }
}
function AttendanceComponent_article_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 89);
    \u0275\u0275element(1, "span", 90);
    \u0275\u0275elementStart(2, "div", 91)(3, "p", 92);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 93);
    \u0275\u0275template(6, AttendanceComponent_article_16__svg_svg_6_Template, 2, 0, "svg", 94)(7, AttendanceComponent_article_16__svg_svg_7_Template, 3, 0, "svg", 94)(8, AttendanceComponent_article_16__svg_svg_8_Template, 2, 0, "svg", 94)(9, AttendanceComponent_article_16__svg_svg_9_Template, 2, 0, "svg", 94);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "p", 95);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 96);
    \u0275\u0275element(13, "span", 97)(14, "span", 98);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const s_r4 = ctx.$implicit;
    const i_r5 = ctx.index;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", s_r4[2]);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(s_r4[0]);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", i_r5 === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", i_r5 === 1);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", i_r5 === 2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", i_r5 === 3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r4[1]);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngStyle", \u0275\u0275pureFunction1(8, _c0, i_r5 === 0 ? "72%" : i_r5 === 1 ? "28%" : i_r5 === 2 ? "34%" : ctx_r1.workProgress + "%"));
  }
}
function AttendanceComponent_span_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 102);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const h_r6 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(h_r6);
  }
}
function AttendanceComponent_span_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 103);
  }
}
function AttendanceComponent_button_38_span_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 109);
  }
  if (rf & 2) {
    const x_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("ngClass", x_r8.s === "Present" ? "bg-mint" : x_r8.s === "Late" ? "bg-sun" : x_r8.s === "Leave" ? "bg-rose" : x_r8.s === "Absent" ? "bg-rose" : x_r8.s === "Scheduled" ? "bg-brand" : "bg-ink/20");
  }
}
function AttendanceComponent_button_38_span_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 110);
    \u0275\u0275text(1, "\u2713");
    \u0275\u0275elementEnd();
  }
}
function AttendanceComponent_button_38_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 104);
    \u0275\u0275listener("click", function AttendanceComponent_button_38_Template_button_click_0_listener() {
      const x_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.selectDay(x_r8);
      return \u0275\u0275resetView(ctx_r1.openRegularization(x_r8));
    });
    \u0275\u0275elementStart(1, "span", 105);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, AttendanceComponent_button_38_span_3_Template, 1, 1, "span", 106)(4, AttendanceComponent_button_38_span_4_Template, 2, 0, "span", 107);
    \u0275\u0275elementStart(5, "span", 108);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const x_r8 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction4(5, _c1, x_r8.cls, x_r8.today ? "ring-2 ring-brand/60 ring-offset-2" : "", (ctx_r1.selectedDay == null ? null : ctx_r1.selectedDay.d) === x_r8.d ? "ring-2 ring-brand/25 ring-offset-1 shadow-sm scale-[1.01] z-10" : "", x_r8.s === "Late" || x_r8.s === "Absent" ? "cursor-pointer hover:-translate-y-0.5 hover:shadow-md" : ""));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(x_r8.d);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", x_r8.s && !ctx_r1.isRegularized(x_r8.d));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isRegularized(x_r8.d));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(x_r8.s);
  }
}
function AttendanceComponent_span_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 111);
    \u0275\u0275element(1, "i", 112);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const l_r9 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", l_r9[1]);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", l_r9[0], " ");
  }
}
function AttendanceComponent_button_80_span_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 119);
    \u0275\u0275text(1, "Pending");
    \u0275\u0275elementEnd();
  }
}
function AttendanceComponent_button_80_span_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 120);
    \u0275\u0275text(1, "\u203A");
    \u0275\u0275elementEnd();
  }
}
function AttendanceComponent_button_80_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 113);
    \u0275\u0275listener("click", function AttendanceComponent_button_80_Template_button_click_0_listener() {
      const day_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openRegularization(day_r11));
    });
    \u0275\u0275elementStart(1, "span", 114);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 115)(4, "span", 116);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 53);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(8, AttendanceComponent_button_80_span_8_Template, 2, 0, "span", 117)(9, AttendanceComponent_button_80_span_9_Template, 2, 0, "span", 118);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const day_r11 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", day_r11.s === "Late" ? "bg-sun/50" : "bg-rose/20");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(day_r11.d);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(day_r11.s === "Late" ? "Late arrival" : "Absent day");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.isRegularized(day_r11.d) ? "Request pending" : "Regularize this day");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isRegularized(day_r11.d));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isRegularized(day_r11.d));
  }
}
function AttendanceComponent_p_81_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 121);
    \u0275\u0275text(1, "No exceptions found.");
    \u0275\u0275elementEnd();
  }
}
function AttendanceComponent_div_93_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 122)(1, "span", 123);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 124);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 125);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const day_r12 = ctx.$implicit;
    \u0275\u0275property("ngClass", day_r12.status === "current" ? "border-brand bg-brand text-white shadow-[0_8px_20px_rgba(91,61,245,.18)]" : day_r12.status === "leave" ? "border-rose/20 bg-rose/10 text-ink" : day_r12.status === "late" ? "border-sun/40 bg-sun/25 text-ink" : day_r12.status === "scheduled" ? "border-brand/15 bg-brand-soft/50 text-brand" : day_r12.status === "weekend" ? "border-ink/5 bg-paper text-ink/35" : "border-ink/5 bg-mint/10 text-ink");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(day_r12.day);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(day_r12.date);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(day_r12.hours);
  }
}
function AttendanceComponent_div_133_p_57_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 154);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.regularizationError);
  }
}
function AttendanceComponent_div_133_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 126);
    \u0275\u0275listener("click", function AttendanceComponent_div_133_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeRegularization());
    });
    \u0275\u0275elementStart(1, "section", 127);
    \u0275\u0275listener("click", function AttendanceComponent_div_133_Template_section_click_1_listener($event) {
      \u0275\u0275restoreView(_r13);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 128);
    \u0275\u0275element(3, "div", 129);
    \u0275\u0275elementStart(4, "div", 91)(5, "div")(6, "p", 130);
    \u0275\u0275text(7, "Regularization request");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "h2", 131);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p", 132);
    \u0275\u0275text(11, "Review the exception and provide accurate attendance details.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "button", 133);
    \u0275\u0275listener("click", function AttendanceComponent_div_133_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeRegularization());
    });
    \u0275\u0275text(13, "\xD7");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "div", 134)(15, "div", 135)(16, "div", 136)(17, "p", 137);
    \u0275\u0275text(18, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "p", 138);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 136)(22, "p", 137);
    \u0275\u0275text(23, "Shift");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "p", 46);
    \u0275\u0275text(25, "09\u201318");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 136)(27, "p", 137);
    \u0275\u0275text(28, "Request");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "p", 139);
    \u0275\u0275text(30);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(31, "div", 140)(32, "label", 141);
    \u0275\u0275text(33, "Category ");
    \u0275\u0275elementStart(34, "select", 142);
    \u0275\u0275twoWayListener("ngModelChange", function AttendanceComponent_div_133_Template_select_ngModelChange_34_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.regularizationCategory, $event) || (ctx_r1.regularizationCategory = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(35, "option", 143);
    \u0275\u0275text(36, "Select category");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "option");
    \u0275\u0275text(38, "Late arrival");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "option");
    \u0275\u0275text(40, "Missing punch");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "option");
    \u0275\u0275text(42, "Early departure");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "option");
    \u0275\u0275text(44, "Absent day");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(45, "label", 141);
    \u0275\u0275text(46, "Expected shift ");
    \u0275\u0275element(47, "input", 144);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "label", 141);
    \u0275\u0275text(49, "Correct punch-in ");
    \u0275\u0275elementStart(50, "input", 145);
    \u0275\u0275twoWayListener("ngModelChange", function AttendanceComponent_div_133_Template_input_ngModelChange_50_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.regularizationPunchIn, $event) || (ctx_r1.regularizationPunchIn = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(51, "label", 141);
    \u0275\u0275text(52, "Correct punch-out ");
    \u0275\u0275elementStart(53, "input", 146);
    \u0275\u0275twoWayListener("ngModelChange", function AttendanceComponent_div_133_Template_input_ngModelChange_53_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.regularizationPunchOut, $event) || (ctx_r1.regularizationPunchOut = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(54, "label", 147);
    \u0275\u0275text(55, "Reason ");
    \u0275\u0275elementStart(56, "textarea", 148);
    \u0275\u0275twoWayListener("ngModelChange", function AttendanceComponent_div_133_Template_textarea_ngModelChange_56_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.regularizationReason, $event) || (ctx_r1.regularizationReason = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(57, AttendanceComponent_div_133_p_57_Template, 2, 1, "p", 149);
    \u0275\u0275elementStart(58, "div", 150)(59, "button", 151);
    \u0275\u0275listener("click", function AttendanceComponent_div_133_Template_button_click_59_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeRegularization());
    });
    \u0275\u0275text(60, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(61, "button", 152);
    \u0275\u0275listener("click", function AttendanceComponent_div_133_Template_button_click_61_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.submitRegularization());
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(62, "svg", 8);
    \u0275\u0275element(63, "path", 153);
    \u0275\u0275elementEnd();
    \u0275\u0275text(64, " Submit request ");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate2("", ctx_r1.selectedDay == null ? null : ctx_r1.selectedDay.d, " ", ctx_r1.monthTitle, "");
    \u0275\u0275advance(10);
    \u0275\u0275property("ngClass", (ctx_r1.selectedDay == null ? null : ctx_r1.selectedDay.s) === "Late" ? "text-amber-600" : "text-rose");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.selectedDay == null ? null : ctx_r1.selectedDay.s);
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate(ctx_r1.regularizationStatus);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.regularizationCategory);
    \u0275\u0275advance(16);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.regularizationPunchIn);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.regularizationPunchOut);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.regularizationReason);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.regularizationError);
  }
}
var CLS = {
  Present: "bg-mint/25 border-mint/30 text-ink",
  Late: "bg-sun/45 border-sun/50 text-ink",
  Leave: "bg-rose/20 border-rose/25 text-ink",
  Absent: "bg-rose/60 border-rose/70 text-white",
  Scheduled: "bg-brand-soft/70 border-brand/15 text-brand",
  Weekend: "bg-ink/5 border-ink/5 text-ink/40"
};
var AttendanceComponent = class _AttendanceComponent {
  constructor() {
    this.att = inject(AttendanceService);
    this.auth = inject(AuthService);
    this.tenant = inject(TenantService);
    this.heads = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    this.legend = [["Present", "bg-mint"], ["Late", "bg-sun"], ["Leave", "bg-rose"], ["Weekend", "bg-ink/15"], ["Absent", "bg-rose/70"], ["Scheduled", "bg-brand-soft"]];
    this.monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    this.me = this.auth.currentUser;
    this.viewId = this.me.id;
    this.team = this.tenant.scope();
    this.monthIndex = (/* @__PURE__ */ new Date()).getMonth();
    this.year = (/* @__PURE__ */ new Date()).getFullYear();
    this.blanks = [];
    this.days = [];
    this.summary = [];
    this.rhythm = [];
    this.regularizationModal = false;
    this.selectedDay = null;
    this.regularizationReason = "";
    this.regularizationError = "";
    this.regularizationCategory = "";
    this.regularizationPunchIn = "";
    this.regularizationPunchOut = "";
    this.regularizationStatus = "Draft";
    this.selectedDateLabel = "";
    this.selectedWorkingHours = "\u2014";
    this.workingHours = "\u2014";
    this.workProgress = 0;
    this.punchIn = "-";
    this.punchOut = "-";
    this.breakTime = "\u2014";
    this.streak = 0;
    this.onTimePercentage = 0;
    this.currentDateLabel = "";
    this.firstName = this.me.name.split(" ")[0];
    this.initials = this.me.initials;
    this.buildMonth();
  }
  get monthTitle() {
    return `${this.monthNames[this.monthIndex]} ${this.year}`;
  }
  get isSelf() {
    return this.viewId === this.me.id;
  }
  get exceptionDays() {
    return this.days.filter((d) => d.s === "Late" || d.s === "Absent");
  }
  get viewName() {
    return this.isSelf ? this.firstName : this.tenant.user(this.viewId)?.name.split(" ")[0];
  }
  view(id) {
    this.viewId = id;
    this.firstName = this.tenant.user(id)?.name.split(" ")[0] ?? "";
    this.initials = (this.tenant.user(id)?.name ?? "").split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
    this.buildMonth();
  }
  goToday() {
    this.monthIndex = (/* @__PURE__ */ new Date()).getMonth();
    this.year = (/* @__PURE__ */ new Date()).getFullYear();
    this.buildMonth();
  }
  shiftMonth(delta) {
    this.monthIndex += delta;
    if (this.monthIndex < 0) {
      this.monthIndex = 11;
      this.year--;
    }
    if (this.monthIndex > 11) {
      this.monthIndex = 0;
      this.year++;
    }
    this.buildMonth();
  }
  fmt(t) {
    if (!t)
      return "-";
    const h = +t.slice(0, 2);
    return `${String(h % 12 || 12).padStart(2, "0")}:${t.slice(3)} ${h < 12 ? "AM" : "PM"}`;
  }
  hours(date) {
    const r = this.att.rec(this.viewId, date);
    return r.in && r.out ? dur(this.att.minutes(r)) : r.in ? "In progress" : "\u2014";
  }
  buildMonth() {
    const uid = this.viewId, today = /* @__PURE__ */ new Date(), todayIso = isoDate(today);
    const count = new Date(this.year, this.monthIndex + 1, 0).getDate();
    this.blanks = Array.from({ length: new Date(this.year, this.monthIndex, 1).getDay() }, (_, i) => i);
    this.currentDateLabel = new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(today);
    this.days = Array.from({ length: count }, (_, i) => {
      const d = i + 1, date = isoDate(new Date(this.year, this.monthIndex, d)), s = this.att.status(uid, date);
      return { d, s, date, cls: CLS[s] ?? "bg-white border-ink/10 text-ink/35", today: date === todayIso };
    });
    const n = (s) => this.days.filter((d) => d.s === s).length;
    const worked = this.days.filter((d) => d.s === "Present" || d.s === "Late").map((d) => this.att.minutes(this.att.rec(uid, d.date))).filter((m) => m > 0);
    const avg = worked.length ? Math.round(worked.reduce((a, b) => a + b, 0) / worked.length) : 0;
    this.summary = [
      ["Present", `${n("Present") + n("Late")} days`, "bg-mint/20 text-ink"],
      ["Late arrivals", `${n("Late")} days`, "bg-sun/35 text-ink"],
      ["Leave", `${n("Leave")} days`, "bg-rose/20 text-ink"],
      ["Avg. workday", dur(avg), "bg-brand-soft text-brand"]
    ];
    this.onTimePercentage = n("Present") + n("Late") ? Math.round(n("Present") / (n("Present") + n("Late")) * 100) : 0;
    this.streak = 0;
    for (let d = /* @__PURE__ */ new Date(); this.streak < 365; d.setDate(d.getDate() - 1)) {
      const s = this.att.status(uid, isoDate(d));
      if (s === "Present")
        this.streak++;
      else if (s === "Weekend" || s === "Scheduled" || s === "Leave")
        continue;
      else
        break;
    }
    const anchor = this.monthIndex === today.getMonth() && this.year === today.getFullYear() ? today : new Date(this.year, this.monthIndex, 15);
    const mon = new Date(anchor);
    mon.setDate(anchor.getDate() - (anchor.getDay() + 6) % 7);
    this.rhythm = Array.from({ length: 7 }, (_, i) => {
      const dt = new Date(mon);
      dt.setDate(mon.getDate() + i);
      const date = isoDate(dt), s = this.att.status(uid, date);
      const status = date === todayIso ? "current" : s === "Leave" || s === "Absent" ? "leave" : s === "Late" ? "late" : s === "Weekend" || !s ? "weekend" : s === "Scheduled" ? "scheduled" : "complete";
      return { day: new Intl.DateTimeFormat("en-US", { weekday: "short" }).format(dt), date: dt.getDate(), status, hours: s === "Scheduled" ? "Scheduled" : this.hours(date) };
    });
    this.selectDay(this.days.find((d) => d.today) ?? this.days.find((d) => d.s !== "Weekend") ?? this.days[0]);
  }
  selectDay(day) {
    this.selectedDay = day;
    this.selectedDateLabel = new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" }).format(/* @__PURE__ */ new Date(day.date + "T00:00"));
    const r = this.att.rec(this.viewId, day.date);
    this.punchIn = this.fmt(r.in);
    this.punchOut = this.fmt(r.out);
    this.selectedWorkingHours = this.hours(day.date);
    this.workingHours = this.selectedWorkingHours;
    this.workProgress = Math.min(100, Math.round(this.att.minutes(r) / 600 * 100));
  }
  isRegularized(day) {
    const d = this.days.find((x) => x.d === day);
    return !!d && !!this.att.reg(this.viewId, d.date) && this.att.reg(this.viewId, d.date).status !== "Rejected";
  }
  openRegularization(day) {
    if (!this.isSelf || day.s !== "Late" && day.s !== "Absent")
      return;
    this.selectDay(day);
    const q = this.att.reg(this.viewId, day.date), r = this.att.rec(this.viewId, day.date);
    this.regularizationCategory = q?.category ?? (day.s === "Late" ? "Late arrival" : r.in ? "Missing punch" : "Absent day");
    this.regularizationPunchIn = q?.in ?? r.in ?? "09:00";
    this.regularizationPunchOut = q?.out ?? r.out ?? "18:00";
    this.regularizationReason = q?.reason ?? "";
    this.regularizationStatus = q?.status ?? "Draft";
    this.regularizationError = "";
    this.regularizationModal = true;
  }
  closeRegularization() {
    this.regularizationModal = false;
  }
  submitRegularization() {
    return __async(this, null, function* () {
      if (!this.selectedDay)
        return;
      try {
        yield this.att.request(this.selectedDay.date, this.regularizationCategory, this.regularizationPunchIn, this.regularizationPunchOut, this.regularizationReason);
        this.regularizationModal = false;
        this.buildMonth();
      } catch (e) {
        this.regularizationError = e.message;
      }
    });
  }
  exportCsv() {
    const q = (v) => `"${String(v).replace(/"/g, '""')}"`;
    const rows = this.days.map((d) => {
      const r = this.att.rec(this.viewId, d.date), g = this.att.reg(this.viewId, d.date);
      return [d.date, d.s || "-", r.in ?? "-", r.out ?? "-", this.hours(d.date), g?.status ?? "-", g?.reason ?? "-"].map(q).join(",");
    });
    const csv = [["Date", "Status", "Punch In", "Punch Out", "Work Hours", "Regularization", "Reason"].map(q).join(","), ...rows].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" }));
    a.download = `attendance-${this.tenant.user(this.viewId)?.name.replace(/\s+/g, "-").toLowerCase()}-${this.year}-${this.monthIndex + 1}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  }
  static {
    this.\u0275fac = function AttendanceComponent_Factory(t) {
      return new (t || _AttendanceComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AttendanceComponent, selectors: [["app-attendance"]], decls: 134, vars: 28, consts: [[1, "mx-auto", "space-y-5"], [1, "flex", "flex-col", "gap-4", "sm:flex-row", "sm:items-end", "sm:justify-between"], [1, "text-xs", "font-bold", "uppercase", "tracking-[0.18em]", "text-brand"], [1, "mt-1", "font-display", "text-3xl", "font-extrabold"], [1, "mt-1", "text-sm", "text-ink/50"], [1, "flex", "flex-wrap", "items-center", "gap-2", "self-start", "sm:self-auto"], ["class", "input !w-52", "aria-label", "Whose attendance", 3, "ngModel", "ngModelChange", 4, "ngIf"], [1, "btn-ghost", 3, "click"], ["fill", "none", "stroke", "currentColor", "stroke-width", "2", "viewBox", "0 0 24 24", 1, "h-4", "w-4"], ["stroke-linecap", "round", "stroke-linejoin", "round", "d", "M12 3v12m0 0l-4-4m4 4l4-4M5 21h14"], [1, "grid", "grid-cols-2", "gap-3", "lg:grid-cols-4", "lg:gap-5"], ["class", "group relative min-h-28 overflow-hidden rounded-[24px] p-4 transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-5", 3, "ngClass", 4, "ngFor", "ngForOf"], [1, "grid", "gap-5", "xl:grid-cols-[1fr_280px]"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-4", "shadow-[0_16px_40px_rgba(23,19,46,.05)]", "sm:p-6"], [1, "flex", "items-center", "justify-between", "gap-3"], ["aria-label", "Previous month", 1, "grid", "h-10", "w-10", "place-items-center", "rounded-xl", "bg-ink/5", "text-ink", "transition", "hover:bg-brand-soft", "hover:text-brand", 3, "click"], ["fill", "none", "stroke", "currentColor", "stroke-width", "2", "viewBox", "0 0 24 24", 1, "h-5", "w-5"], ["d", "M15 18l-6-6 6-6"], [1, "text-center"], [1, "text-xs", "font-bold", "uppercase", "tracking-[0.16em]", "text-brand"], [1, "mt-1", "font-display", "text-xl", "font-extrabold"], [1, "flex", "items-center", "gap-2"], [1, "hidden", "rounded-xl", "border", "border-brand/10", "bg-brand-soft/60", "px-3", "py-2", "text-xs", "font-extrabold", "text-brand", "sm:inline-flex", 3, "click"], ["aria-label", "Next month", 1, "grid", "h-10", "w-10", "place-items-center", "rounded-xl", "bg-ink/5", "text-ink", "transition", "hover:bg-brand-soft", "hover:text-brand", 3, "click"], ["d", "M9 18l6-6-6-6"], [1, "mt-6", "grid", "grid-cols-7", "gap-1", "text-center", "text-[11px]", "font-extrabold", "uppercase", "tracking-wide", "text-ink/40", "sm:gap-2", "sm:text-xs"], ["class", "py-2", 4, "ngFor", "ngForOf"], [1, "mt-1", "grid", "grid-cols-7", "gap-1", "sm:gap-1.5"], ["class", "h-14 sm:h-16", 4, "ngFor", "ngForOf"], ["class", "group relative h-14 rounded-[12px] border p-1 text-left transition sm:h-16 sm:rounded-xl sm:p-2", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], [1, "mt-5", "flex", "flex-wrap", "items-center", "gap-x-5", "gap-y-2", "border-t", "border-ink/5", "pt-4"], ["class", "flex items-center gap-2 text-xs font-bold text-ink/55", 4, "ngFor", "ngForOf"], [1, "space-y-5"], [1, "rounded-[28px]", "bg-ink", "p-5", "text-white", "shadow-[0_16px_40px_rgba(23,19,46,.12)]"], [1, "flex", "items-center", "justify-between"], [1, "grid", "h-10", "w-10", "place-items-center", "rounded-xl", "bg-mint", "text-ink"], ["cx", "12", "cy", "12", "r", "9"], ["d", "M12 7v5l3 2"], [1, "rounded-full", "bg-white/10", "px-3", "py-1", "text-xs", "font-bold", "text-mint", 3, "title"], [1, "mt-5", "text-sm", "text-white/55"], [1, "mt-4", "h-2", "overflow-hidden", "rounded-full", "bg-white/10"], [1, "h-full", "rounded-full", "bg-mint"], [1, "mt-2", "text-xs", "text-white/45"], [1, "mt-4", "grid", "grid-cols-2", "gap-2"], [1, "rounded-xl", "border", "border-white/10", "bg-white/[0.07]", "px-3", "py-2.5"], [1, "text-[9px]", "font-bold", "uppercase", "tracking-wider", "text-white/40"], [1, "mt-1", "text-sm", "font-extrabold"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5"], [1, "flex", "items-center", "gap-3"], [1, "grid", "h-9", "w-9", "place-items-center", "rounded-xl", "bg-brand-soft", "text-brand"], ["fill", "none", "stroke", "currentColor", "stroke-width", "1.9", "viewBox", "0 0 24 24", 1, "h-5", "w-5"], ["d", "M12 9v4m0 4h.01M10.3 4.5L3.2 17a2 2 0 001.7 3h14.2a2 2 0 001.7-3L13.7 4.5a2 2 0 00-3.4 0z"], [1, "text-sm", "font-extrabold"], [1, "text-xs", "text-ink/45"], [1, "mt-4", "max-h-52", "space-y-2", "overflow-y-auto", "pr-1"], ["class", "flex w-full items-center gap-3 rounded-xl border border-transparent bg-paper p-3 text-left transition hover:border-brand/10 hover:bg-brand-soft/30", 3, "click", 4, "ngFor", "ngForOf"], ["class", "rounded-xl bg-mint/15 px-4 py-5 text-center text-sm font-bold text-ink", 4, "ngIf"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-4", "shadow-[0_16px_40px_rgba(23,19,46,.05)]", "sm:p-5"], [1, "flex", "flex-col", "gap-4", "lg:flex-row", "lg:items-center"], [1, "flex", "min-w-[220px]", "items-center", "gap-3"], [1, "grid", "h-12", "w-12", "shrink-0", "place-items-center", "rounded-2xl", "bg-gradient-to-br", "from-brand", "to-brand-dark", "text-sm", "font-extrabold", "text-white", "shadow-md"], [1, "mt-0.5", "font-display", "text-lg", "font-extrabold"], [1, "grid", "flex-1", "grid-cols-7", "gap-1.5"], ["class", "rounded-2xl border px-1 py-2 text-center transition", 3, "ngClass", 4, "ngFor", "ngForOf"], [1, "relative", "overflow-hidden", "rounded-[32px]", "bg-ink", "p-5", "text-white", "shadow-[0_24px_60px_rgba(23,19,46,.16)]", "sm:p-7"], [1, "absolute", "-right-16", "-top-24", "h-72", "w-72", "rounded-full", "bg-brand", "opacity-60", "blur-3xl"], [1, "absolute", "bottom-[-100px]", "left-1/3", "h-52", "w-52", "rounded-full", "bg-mint", "opacity-10", "blur-3xl"], [1, "relative", "grid", "gap-6", "lg:grid-cols-[1fr_auto]", "lg:items-center"], [1, "h-2.5", "w-2.5", "rounded-full", "bg-mint", "shadow-[0_0_16px_rgba(39,211,162,.8)]"], [1, "text-xs", "font-extrabold", "uppercase", "tracking-[0.18em]", "text-mint"], [1, "mt-4", "max-w-xl", "font-display", "text-3xl", "font-extrabold", "leading-tight", "sm:text-4xl"], [1, "mt-2", "max-w-lg", "text-sm", "leading-6", "text-white/60"], [1, "mt-5", "flex", "flex-wrap", "gap-3"], [1, "rounded-2xl", "border", "border-white/10", "bg-white/10", "px-4", "py-3", "backdrop-blur"], [1, "block", "text-[10px]", "font-bold", "uppercase", "tracking-wider", "text-white/45"], [1, "mt-1", "block", "font-display", "text-lg", "font-extrabold"], [1, "rounded-2xl", "border", "border-mint/20", "bg-mint/10", "px-4", "py-3", "backdrop-blur"], [1, "block", "text-[10px]", "font-bold", "uppercase", "tracking-wider", "text-mint/70"], [1, "mt-1", "block", "font-display", "text-lg", "font-extrabold", "text-mint"], [1, "relative", "grid", "h-44", "w-44", "place-items-center", "justify-self-center", "rounded-full", "border", "border-white/10", "bg-white/[0.06]", "sm:h-52", "sm:w-52"], [1, "absolute", "inset-3", "rounded-full", "border-[9px]", "border-white/10", "border-r-mint", "border-t-mint"], [1, "relative", "text-center"], ["fill", "none", "stroke", "currentColor", "stroke-width", "1.8", "viewBox", "0 0 24 24", 1, "mx-auto", "h-7", "w-7", "text-mint"], [1, "mt-2", "font-display", "text-3xl", "font-extrabold", "sm:text-4xl"], [1, "mt-1", "text-[10px]", "font-bold", "uppercase", "tracking-[0.16em]", "text-white/45"], ["class", "fixed inset-0 z-50 grid place-items-center bg-ink/60 p-4 backdrop-blur-md", 3, "click", 4, "ngIf"], ["aria-label", "Whose attendance", 1, "input", "!w-52", 3, "ngModelChange", "ngModel"], [3, "value"], [3, "value", 4, "ngFor", "ngForOf"], [1, "group", "relative", "min-h-28", "overflow-hidden", "rounded-[24px]", "p-4", "transition", "duration-300", "hover:-translate-y-1", "hover:shadow-lg", "sm:p-5", 3, "ngClass"], [1, "absolute", "-right-5", "-top-5", "h-16", "w-16", "rounded-full", "bg-white/25"], [1, "relative", "flex", "items-start", "justify-between"], [1, "text-sm", "font-bold", "opacity-70"], [1, "grid", "h-9", "w-9", "place-items-center", "rounded-xl", "bg-white/45"], ["class", "h-5 w-5", "fill", "none", "stroke", "currentColor", "stroke-width", "1.9", "viewBox", "0 0 24 24", 4, "ngIf"], [1, "relative", "mt-3", "font-display", "text-2xl", "font-extrabold", "sm:text-3xl"], [1, "relative", "mt-3", "flex", "h-1.5", "gap-1"], [1, "h-full", "rounded-full", "bg-current", "opacity-70", 3, "ngStyle"], [1, "h-full", "flex-1", "rounded-full", "bg-white/45"], ["stroke-linecap", "round", "stroke-linejoin", "round", "d", "M9 12l2 2 4-4M21 12a9 9 0 11-18 0 9 9 0 0118 0z"], ["d", "M8 7V3m8 4V3M4 11h16M5 5h14v16H5z"], ["d", "M4 19V9m5 10V5m5 14v-7m5 7V7"], [1, "py-2"], [1, "h-14", "sm:h-16"], [1, "group", "relative", "h-14", "rounded-[12px]", "border", "p-1", "text-left", "transition", "sm:h-16", "sm:rounded-xl", "sm:p-2", 3, "click", "ngClass"], [1, "absolute", "left-2", "top-1.5", "text-xs", "font-extrabold", "sm:left-3", "sm:top-2", "sm:text-sm"], ["class", "absolute bottom-1.5 right-1.5 hidden h-2 w-2 rounded-full sm:block", 3, "ngClass", 4, "ngIf"], ["class", "absolute right-1.5 top-1.5 grid h-4 w-4 place-items-center rounded-full bg-brand text-[8px] font-bold text-white ring-2 ring-white", "title", "Regularization submitted", 4, "ngIf"], [1, "absolute", "bottom-2", "left-3", "hidden", "text-[9px]", "font-bold", "opacity-60", "sm:block", "lg:hidden", "xl:block"], [1, "absolute", "bottom-1.5", "right-1.5", "hidden", "h-2", "w-2", "rounded-full", "sm:block", 3, "ngClass"], ["title", "Regularization submitted", 1, "absolute", "right-1.5", "top-1.5", "grid", "h-4", "w-4", "place-items-center", "rounded-full", "bg-brand", "text-[8px]", "font-bold", "text-white", "ring-2", "ring-white"], [1, "flex", "items-center", "gap-2", "text-xs", "font-bold", "text-ink/55"], [1, "h-2.5", "w-2.5", "rounded-full", 3, "ngClass"], [1, "flex", "w-full", "items-center", "gap-3", "rounded-xl", "border", "border-transparent", "bg-paper", "p-3", "text-left", "transition", "hover:border-brand/10", "hover:bg-brand-soft/30", 3, "click"], [1, "grid", "h-9", "w-9", "place-items-center", "rounded-xl", "text-xs", "font-extrabold", 3, "ngClass"], [1, "flex-1"], [1, "block", "text-sm", "font-extrabold"], ["class", "rounded-full bg-brand-soft px-2 py-1 text-[10px] font-extrabold text-brand", 4, "ngIf"], ["class", "text-brand", 4, "ngIf"], [1, "rounded-full", "bg-brand-soft", "px-2", "py-1", "text-[10px]", "font-extrabold", "text-brand"], [1, "text-brand"], [1, "rounded-xl", "bg-mint/15", "px-4", "py-5", "text-center", "text-sm", "font-bold", "text-ink"], [1, "rounded-2xl", "border", "px-1", "py-2", "text-center", "transition", 3, "ngClass"], [1, "block", "text-[9px]", "font-extrabold", "uppercase"], [1, "mt-1", "block", "text-sm", "font-extrabold"], [1, "mt-1", "hidden", "text-[9px]", "font-bold", "opacity-60", "sm:block"], [1, "fixed", "inset-0", "z-50", "grid", "place-items-center", "bg-ink/60", "p-4", "backdrop-blur-md", 3, "click"], [1, "w-full", "max-w-xl", "overflow-hidden", "rounded-[32px]", "border", "border-white/40", "bg-white", "shadow-[0_24px_70px_rgba(23,19,46,.24)]", 3, "click"], [1, "relative", "overflow-hidden", "bg-ink", "px-6", "py-5", "text-white"], [1, "absolute", "-right-12", "-top-16", "h-36", "w-36", "rounded-full", "bg-brand/60", "blur-2xl"], [1, "text-xs", "font-bold", "uppercase", "tracking-[0.18em]", "text-mint"], [1, "mt-1", "font-display", "text-2xl", "font-extrabold"], [1, "mt-1", "text-xs", "text-white/55"], ["aria-label", "Close", 1, "grid", "h-9", "w-9", "place-items-center", "rounded-xl", "bg-white/10", "text-xl", "transition", "hover:bg-white/20", 3, "click"], [1, "p-5", "sm:p-6"], [1, "grid", "grid-cols-3", "gap-2", "rounded-2xl", "bg-paper", "p-2"], [1, "rounded-xl", "bg-white", "p-3", "text-center", "shadow-sm"], [1, "text-[10px]", "font-bold", "uppercase", "text-ink/40"], [1, "mt-1", "text-sm", "font-extrabold", 3, "ngClass"], [1, "mt-1", "text-sm", "font-extrabold", "text-brand"], [1, "mt-5", "grid", "gap-4", "sm:grid-cols-2"], [1, "block", "text-sm", "font-bold"], ["name", "regularizationCategory", 1, "input", "mt-1.5", 3, "ngModelChange", "ngModel"], ["value", ""], ["value", "09:00 AM \u2013 06:00 PM", "readonly", "", 1, "input", "mt-1.5", "bg-paper"], ["type", "time", "name", "regularizationPunchIn", 1, "input", "mt-1.5", 3, "ngModelChange", "ngModel"], ["type", "time", "name", "regularizationPunchOut", 1, "input", "mt-1.5", 3, "ngModelChange", "ngModel"], [1, "mt-4", "block", "text-sm", "font-bold"], ["name", "regularizationReason", "rows", "3", "placeholder", "Describe why attendance needs correction...", 1, "input", "mt-1.5", "resize-none", 3, "ngModelChange", "ngModel"], ["class", "mt-2 rounded-xl bg-rose/10 px-3 py-2 text-xs font-bold text-rose", "role", "alert", 4, "ngIf"], [1, "mt-5", "flex", "flex-col-reverse", "gap-2", "sm:flex-row", "sm:justify-end"], [1, "btn-ghost", "sm:min-w-28", 3, "click"], [1, "btn-brand", "sm:min-w-40", 3, "click"], ["d", "M20 6L9 17l-5-5"], ["role", "alert", 1, "mt-2", "rounded-xl", "bg-rose/10", "px-3", "py-2", "text-xs", "font-bold", "text-rose"]], template: function AttendanceComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "p", 2);
        \u0275\u0275text(4, "Time & presence");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "h1", 3);
        \u0275\u0275text(6, "Attendance");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "p", 4);
        \u0275\u0275text(8);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "div", 5);
        \u0275\u0275template(10, AttendanceComponent_select_10_Template, 4, 3, "select", 6);
        \u0275\u0275elementStart(11, "button", 7);
        \u0275\u0275listener("click", function AttendanceComponent_Template_button_click_11_listener() {
          return ctx.exportCsv();
        });
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(12, "svg", 8);
        \u0275\u0275element(13, "path", 9);
        \u0275\u0275elementEnd();
        \u0275\u0275text(14, " Export report ");
        \u0275\u0275elementEnd()()();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(15, "div", 10);
        \u0275\u0275template(16, AttendanceComponent_article_16_Template, 15, 10, "article", 11);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(17, "div", 12)(18, "section", 13)(19, "div", 14)(20, "button", 15);
        \u0275\u0275listener("click", function AttendanceComponent_Template_button_click_20_listener() {
          return ctx.shiftMonth(-1);
        });
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(21, "svg", 16);
        \u0275\u0275element(22, "path", 17);
        \u0275\u0275elementEnd()();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(23, "div", 18)(24, "p", 19);
        \u0275\u0275text(25, "Monthly view");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(26, "h2", 20);
        \u0275\u0275text(27);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(28, "div", 21)(29, "button", 22);
        \u0275\u0275listener("click", function AttendanceComponent_Template_button_click_29_listener() {
          return ctx.goToday();
        });
        \u0275\u0275text(30, "Today");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(31, "button", 23);
        \u0275\u0275listener("click", function AttendanceComponent_Template_button_click_31_listener() {
          return ctx.shiftMonth(1);
        });
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(32, "svg", 16);
        \u0275\u0275element(33, "path", 24);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(34, "div", 25);
        \u0275\u0275template(35, AttendanceComponent_span_35_Template, 2, 1, "span", 26);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(36, "div", 27);
        \u0275\u0275template(37, AttendanceComponent_span_37_Template, 1, 0, "span", 28)(38, AttendanceComponent_button_38_Template, 7, 10, "button", 29);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(39, "div", 30);
        \u0275\u0275template(40, AttendanceComponent_span_40_Template, 3, 2, "span", 31);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(41, "aside", 32)(42, "section", 33)(43, "div", 34)(44, "span", 35);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(45, "svg", 16);
        \u0275\u0275element(46, "circle", 36)(47, "path", 37);
        \u0275\u0275elementEnd()();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(48, "span", 38);
        \u0275\u0275text(49);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(50, "p", 39);
        \u0275\u0275text(51, "Working hours");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(52, "p", 3);
        \u0275\u0275text(53);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(54, "div", 40);
        \u0275\u0275element(55, "div", 41);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(56, "p", 42);
        \u0275\u0275text(57);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(58, "div", 43)(59, "div", 44)(60, "p", 45);
        \u0275\u0275text(61, "Punch in");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(62, "p", 46);
        \u0275\u0275text(63);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(64, "div", 44)(65, "p", 45);
        \u0275\u0275text(66, "Punch out");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(67, "p", 46);
        \u0275\u0275text(68);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(69, "section", 47)(70, "div", 48)(71, "span", 49);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(72, "svg", 50);
        \u0275\u0275element(73, "path", 51);
        \u0275\u0275elementEnd()();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(74, "div")(75, "p", 52);
        \u0275\u0275text(76, "Exceptions");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(77, "p", 53);
        \u0275\u0275text(78);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(79, "div", 54);
        \u0275\u0275template(80, AttendanceComponent_button_80_Template, 10, 6, "button", 55)(81, AttendanceComponent_p_81_Template, 2, 0, "p", 56);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(82, "section", 57)(83, "div", 58)(84, "div", 59)(85, "span", 60);
        \u0275\u0275text(86);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(87, "div")(88, "p", 19);
        \u0275\u0275text(89, "Personal rhythm");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(90, "h2", 61);
        \u0275\u0275text(91);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(92, "div", 62);
        \u0275\u0275template(93, AttendanceComponent_div_93_Template, 7, 4, "div", 63);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(94, "section", 64);
        \u0275\u0275element(95, "div", 65)(96, "div", 66);
        \u0275\u0275elementStart(97, "div", 67)(98, "div")(99, "div", 21);
        \u0275\u0275element(100, "span", 68);
        \u0275\u0275elementStart(101, "span", 69);
        \u0275\u0275text(102, "Currently active");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(103, "h2", 70);
        \u0275\u0275text(104, "Your work rhythm is looking strong.");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(105, "p", 71);
        \u0275\u0275text(106);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(107, "div", 72)(108, "span", 73)(109, "span", 74);
        \u0275\u0275text(110, "Punch in");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(111, "span", 75);
        \u0275\u0275text(112);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(113, "span", 73)(114, "span", 74);
        \u0275\u0275text(115, "Break");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(116, "span", 75);
        \u0275\u0275text(117);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(118, "span", 76)(119, "span", 77);
        \u0275\u0275text(120, "Streak");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(121, "span", 78);
        \u0275\u0275text(122);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(123, "div", 79);
        \u0275\u0275element(124, "div", 80);
        \u0275\u0275elementStart(125, "div", 81);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(126, "svg", 82);
        \u0275\u0275element(127, "circle", 36)(128, "path", 37);
        \u0275\u0275elementEnd();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(129, "p", 83);
        \u0275\u0275text(130);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(131, "p", 84);
        \u0275\u0275text(132, "day complete");
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275template(133, AttendanceComponent_div_133_Template, 65, 10, "div", 85);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate1("", ctx.currentDateLabel, " \xB7 Review work activity and regularize exceptions.");
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", ctx.team.length);
        \u0275\u0275advance(6);
        \u0275\u0275property("ngForOf", ctx.summary);
        \u0275\u0275advance(11);
        \u0275\u0275textInterpolate(ctx.monthTitle);
        \u0275\u0275advance(8);
        \u0275\u0275property("ngForOf", ctx.heads);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngForOf", ctx.blanks);
        \u0275\u0275advance();
        \u0275\u0275property("ngForOf", ctx.days);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngForOf", ctx.legend);
        \u0275\u0275advance(8);
        \u0275\u0275propertyInterpolate("title", ctx.selectedDateLabel);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate(ctx.selectedDateLabel);
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(ctx.selectedWorkingHours);
        \u0275\u0275advance(2);
        \u0275\u0275styleProp("width", ctx.workProgress, "%");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1("", ctx.workProgress, "% of 10-hour target");
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate(ctx.punchIn);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.punchOut);
        \u0275\u0275advance(10);
        \u0275\u0275textInterpolate1("", ctx.exceptionDays.length, " require attention");
        \u0275\u0275advance(2);
        \u0275\u0275property("ngForOf", ctx.exceptionDays);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.exceptionDays.length);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.initials);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate1("", ctx.viewName, "\u2019s week");
        \u0275\u0275advance(2);
        \u0275\u0275property("ngForOf", ctx.rhythm);
        \u0275\u0275advance(13);
        \u0275\u0275textInterpolate1("You have maintained ", ctx.onTimePercentage, "% on-time attendance over the selected period.");
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate(ctx.punchIn);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.breakTime);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate1("", ctx.streak, " days \u{1F525}");
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate1("", ctx.workProgress, "%");
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", ctx.regularizationModal);
      }
    }, dependencies: [NgClass, NgForOf, NgIf, NgStyle, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AttendanceComponent, { className: "AttendanceComponent", filePath: "src\\app\\attendance\\attendance.component.ts", lineNumber: 13 });
})();

// src/app/attendance/attendance-routing.module.ts
var routes = [{ path: "", component: AttendanceComponent }];
var AttendanceRoutingModule = class _AttendanceRoutingModule {
  static {
    this.\u0275fac = function AttendanceRoutingModule_Factory(t) {
      return new (t || _AttendanceRoutingModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _AttendanceRoutingModule });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
  }
};

// src/app/attendance/attendance.module.ts
var AttendanceModule = class _AttendanceModule {
  static {
    this.\u0275fac = function AttendanceModule_Factory(t) {
      return new (t || _AttendanceModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _AttendanceModule });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [CommonModule, FormsModule, AttendanceRoutingModule] });
  }
};
export {
  AttendanceModule
};
//# sourceMappingURL=chunk-FJU7EDG6.js.map
