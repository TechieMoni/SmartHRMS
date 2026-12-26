import {
  ToastService
} from "./chunk-CP6NNRT3.js";
import {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormsModule,
  MaxValidator,
  MinValidator,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  NumberValueAccessor,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
} from "./chunk-FS3PD3K5.js";
import {
  AttendanceService,
  AuthService,
  CommonModule,
  DatePipe,
  NgClass,
  NgForOf,
  NgIf,
  SettingsService,
  TimesheetService,
  dur,
  inject,
  iso,
  mondayOf,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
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
  ɵɵpipeBind2,
  ɵɵproperty,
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
  __async
} from "./chunk-67KAOBVB.js";

// src/app/timesheets/timesheets.component.ts
function TimesheetsComponent_button_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 9);
    \u0275\u0275listener("click", function TimesheetsComponent_button_10_Template_button_click_0_listener() {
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
function TimesheetsComponent_ng_container_11_p_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 42);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Returned: ", ctx_r2.sheet.reason, ". Fix it and submit again.");
  }
}
function TimesheetsComponent_ng_container_11_th_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 43);
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "span", 44);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const d_r5 = ctx.$implicit;
    \u0275\u0275property("ngClass", d_r5.off ? "text-ink/30" : "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(d_r5.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r5.date);
  }
}
function TimesheetsComponent_ng_container_11_tr_49_option_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 53);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r8 = ctx.$implicit;
    \u0275\u0275property("value", p_r8.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", p_r8.code, ", ", p_r8.name, "");
  }
}
function TimesheetsComponent_ng_container_11_tr_49_td_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 54)(1, "input", 55);
    \u0275\u0275twoWayListener("ngModelChange", function TimesheetsComponent_ng_container_11_tr_49_td_6_Template_input_ngModelChange_1_listener($event) {
      const i_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const l_r7 = \u0275\u0275nextContext().$implicit;
      \u0275\u0275twoWayBindingSet(l_r7.hours[i_r10], $event) || (l_r7.hours[i_r10] = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const i_r10 = ctx.$implicit;
    const ctx_r10 = \u0275\u0275nextContext();
    const l_r7 = ctx_r10.$implicit;
    const r_r12 = ctx_r10.index;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", l_r7.hours[i_r10]);
    \u0275\u0275property("name", "h" + r_r12 + i_r10)("disabled", ctx_r2.locked || ctx_r2.days[i_r10].future || ctx_r2.days[i_r10].leave);
    \u0275\u0275attribute("aria-label", ctx_r2.days[i_r10].name + " hours");
  }
}
function TimesheetsComponent_ng_container_11_tr_49_button_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 56);
    \u0275\u0275listener("click", function TimesheetsComponent_ng_container_11_tr_49_button_10_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r13);
      const r_r12 = \u0275\u0275nextContext().index;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.delRow(r_r12));
    });
    \u0275\u0275text(1, "Remove");
    \u0275\u0275elementEnd();
  }
}
function TimesheetsComponent_ng_container_11_tr_49_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 45)(1, "td", 46)(2, "select", 47);
    \u0275\u0275twoWayListener("ngModelChange", function TimesheetsComponent_ng_container_11_tr_49_Template_select_ngModelChange_2_listener($event) {
      const l_r7 = \u0275\u0275restoreView(_r6).$implicit;
      \u0275\u0275twoWayBindingSet(l_r7.projectId, $event) || (l_r7.projectId = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(3, "option", 48);
    \u0275\u0275text(4, "Choose project");
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, TimesheetsComponent_ng_container_11_tr_49_option_5_Template, 2, 3, "option", 49);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(6, TimesheetsComponent_ng_container_11_tr_49_td_6_Template, 2, 4, "td", 50);
    \u0275\u0275elementStart(7, "td", 51);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td");
    \u0275\u0275template(10, TimesheetsComponent_ng_container_11_tr_49_button_10_Template, 2, 0, "button", 52);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const l_r7 = ctx.$implicit;
    const r_r12 = ctx.index;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", l_r7.projectId);
    \u0275\u0275property("name", "p" + r_r12)("disabled", ctx_r2.locked);
    \u0275\u0275attribute("aria-label", "Project for row " + (r_r12 + 1));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r2.active);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.idx);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r2.row(l_r7), " h");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", !ctx_r2.locked);
  }
}
function TimesheetsComponent_ng_container_11_td_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const i_r14 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("text-rose", ctx_r2.day(i_r14) > 24);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.day(i_r14));
  }
}
function TimesheetsComponent_ng_container_11_td_60_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r15 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(d_r15.leave ? "Leave" : d_r15.att);
  }
}
function TimesheetsComponent_ng_container_11_p_62_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 57);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("No projects exist yet. ", ctx_r2.manage ? "Add one in the Projects tab." : "Ask HR to add projects.", "");
  }
}
function TimesheetsComponent_ng_container_11_p_63_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 58);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.error);
  }
}
function TimesheetsComponent_ng_container_11_div_64_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 59)(1, "button", 14);
    \u0275\u0275listener("click", function TimesheetsComponent_ng_container_11_div_64_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.addRow());
    });
    \u0275\u0275text(2, "Add project row");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 14);
    \u0275\u0275listener("click", function TimesheetsComponent_ng_container_11_div_64_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.saveDraft());
    });
    \u0275\u0275text(4, "Save draft");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 60);
    \u0275\u0275listener("click", function TimesheetsComponent_ng_container_11_div_64_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.submit());
    });
    \u0275\u0275text(6, "Submit for approval");
    \u0275\u0275elementEnd()();
  }
}
function TimesheetsComponent_ng_container_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 10)(2, "button", 11);
    \u0275\u0275listener("click", function TimesheetsComponent_ng_container_11_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.move(-1));
    });
    \u0275\u0275text(3, "\u2039");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 12);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 13);
    \u0275\u0275listener("click", function TimesheetsComponent_ng_container_11_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.move(1));
    });
    \u0275\u0275text(8, "\u203A");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 14);
    \u0275\u0275listener("click", function TimesheetsComponent_ng_container_11_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.move(0));
    });
    \u0275\u0275text(10, "This week");
    \u0275\u0275elementEnd();
    \u0275\u0275element(11, "span", 15);
    \u0275\u0275elementStart(12, "span", 16);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(14, TimesheetsComponent_ng_container_11_p_14_Template, 2, 1, "p", 17);
    \u0275\u0275elementStart(15, "div", 18)(16, "div", 19)(17, "p", 20);
    \u0275\u0275text(18, "Logged");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "p", 21);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 22)(22, "p", 20);
    \u0275\u0275text(23, "Target");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "p", 21);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 23)(27, "p", 20);
    \u0275\u0275text(28, "Billable");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "p", 21);
    \u0275\u0275text(30);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "div", 24)(32, "p", 20);
    \u0275\u0275text(33, "Gap to target");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "p", 21);
    \u0275\u0275text(35);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(36, "section", 25)(37, "table", 26)(38, "thead", 27)(39, "tr")(40, "th", 28);
    \u0275\u0275text(41, "Project ");
    \u0275\u0275elementStart(42, "span", 29);
    \u0275\u0275text(43, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(44, TimesheetsComponent_ng_container_11_th_44_Template, 4, 3, "th", 30);
    \u0275\u0275elementStart(45, "th", 28);
    \u0275\u0275text(46, "Total");
    \u0275\u0275elementEnd();
    \u0275\u0275element(47, "th");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(48, "tbody");
    \u0275\u0275template(49, TimesheetsComponent_ng_container_11_tr_49_Template, 11, 8, "tr", 31);
    \u0275\u0275elementStart(50, "tr", 32)(51, "td", 33);
    \u0275\u0275text(52, "Daily total");
    \u0275\u0275elementEnd();
    \u0275\u0275template(53, TimesheetsComponent_ng_container_11_td_53_Template, 2, 3, "td", 34);
    \u0275\u0275elementStart(54, "td");
    \u0275\u0275text(55);
    \u0275\u0275elementEnd();
    \u0275\u0275element(56, "td");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "tr", 35)(58, "td", 36);
    \u0275\u0275text(59, "Attendance (reference)");
    \u0275\u0275elementEnd();
    \u0275\u0275template(60, TimesheetsComponent_ng_container_11_td_60_Template, 2, 1, "td", 37);
    \u0275\u0275element(61, "td", 38);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(62, TimesheetsComponent_ng_container_11_p_62_Template, 2, 1, "p", 39)(63, TimesheetsComponent_ng_container_11_p_63_Template, 2, 1, "p", 40)(64, TimesheetsComponent_ng_container_11_div_64_Template, 7, 0, "div", 41);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("Week of ", \u0275\u0275pipeBind2(6, 15, ctx_r2.week, "d MMM y"), "");
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r2.sheet.status);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.sheet.status === "Rejected" && ctx_r2.sheet.reason);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("", ctx_r2.week$, " h");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", ctx_r2.target, " h");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", ctx_r2.billable, " h");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", ctx_r2.target - ctx_r2.week$ > 0 ? ctx_r2.target - ctx_r2.week$ : 0, " h");
    \u0275\u0275advance(9);
    \u0275\u0275property("ngForOf", ctx_r2.days);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngForOf", ctx_r2.lines);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngForOf", ctx_r2.idx);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r2.week$, " h");
    \u0275\u0275advance(5);
    \u0275\u0275property("ngForOf", ctx_r2.days);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", !ctx_r2.active.length);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.error);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.locked);
  }
}
function TimesheetsComponent_div_12_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 74)(1, "div", 15)(2, "b");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275elementStart(5, "p", 35);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "button", 14);
    \u0275\u0275listener("click", function TimesheetsComponent_div_12_div_2_Template_button_click_7_listener() {
      const p_r19 = \u0275\u0275restoreView(_r18).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.toggle(p_r19));
    });
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const p_r19 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(p_r19.code);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(", ", p_r19.name, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(p_r19.billable ? "Billable" : "Non-billable");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(p_r19.active ? "Deactivate" : "Activate");
  }
}
function TimesheetsComponent_div_12_p_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 75);
    \u0275\u0275text(1, "No projects yet.");
    \u0275\u0275elementEnd();
  }
}
function TimesheetsComponent_div_12_p_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 76);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.pe);
  }
}
function TimesheetsComponent_div_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 61)(1, "section", 62);
    \u0275\u0275template(2, TimesheetsComponent_div_12_div_2_Template, 9, 4, "div", 63)(3, TimesheetsComponent_div_12_p_3_Template, 2, 0, "p", 64);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "section", 65)(5, "h2", 66);
    \u0275\u0275text(6, "Add project");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "label", 67);
    \u0275\u0275text(8, "Code ");
    \u0275\u0275elementStart(9, "span", 29);
    \u0275\u0275text(10, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "input", 68);
    \u0275\u0275twoWayListener("ngModelChange", function TimesheetsComponent_div_12_Template_input_ngModelChange_11_listener($event) {
      \u0275\u0275restoreView(_r17);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.pf.code, $event) || (ctx_r2.pf.code = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "label", 67);
    \u0275\u0275text(13, "Name ");
    \u0275\u0275elementStart(14, "span", 29);
    \u0275\u0275text(15, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "input", 69);
    \u0275\u0275twoWayListener("ngModelChange", function TimesheetsComponent_div_12_Template_input_ngModelChange_16_listener($event) {
      \u0275\u0275restoreView(_r17);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.pf.name, $event) || (ctx_r2.pf.name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "label", 70)(18, "input", 71);
    \u0275\u0275twoWayListener("ngModelChange", function TimesheetsComponent_div_12_Template_input_ngModelChange_18_listener($event) {
      \u0275\u0275restoreView(_r17);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.pf.billable, $event) || (ctx_r2.pf.billable = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(19, "Billable");
    \u0275\u0275elementEnd();
    \u0275\u0275template(20, TimesheetsComponent_div_12_p_20_Template, 2, 1, "p", 72);
    \u0275\u0275elementStart(21, "button", 73);
    \u0275\u0275listener("click", function TimesheetsComponent_div_12_Template_button_click_21_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.addProject());
    });
    \u0275\u0275text(22, "Add project");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r2.projects);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.projects.length);
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.pf.code);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.pf.name);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.pf.billable);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.pe);
  }
}
var TimesheetsComponent = class _TimesheetsComponent {
  constructor() {
    this.svc = inject(TimesheetService);
    this.att = inject(AttendanceService);
    this.auth = inject(AuthService);
    this.settings = inject(SettingsService);
    this.toast = inject(ToastService);
    this.me = this.auth.currentUser.id;
    this.manage = this.auth.can("employees.manage");
    this.tab = "My timesheet";
    this.tabs = this.manage ? ["My timesheet", "Projects"] : ["My timesheet"];
    this.offset = 0;
    this.week = mondayOf(0);
    this.days = [];
    this.target = 0;
    this.projects = this.svc.projects();
    this.lines = [];
    this.error = "";
    this.idx = [0, 1, 2, 3, 4, 5, 6];
    this.pf = { code: "", name: "", billable: true };
    this.pe = "";
    this.load();
  }
  get locked() {
    return this.sheet.status === "Submitted" || this.sheet.status === "Approved";
  }
  get active() {
    return this.projects.filter((p) => p.active);
  }
  load() {
    this.week = mondayOf(this.offset);
    const cfg = this.settings.get(), today = iso(/* @__PURE__ */ new Date()), perDay = (+cfg.workEnd.slice(0, 2) * 60 + +cfg.workEnd.slice(3) - +cfg.workStart.slice(0, 2) * 60 - +cfg.workStart.slice(3)) / 60;
    this.days = this.idx.map((i) => {
      const d = /* @__PURE__ */ new Date(this.week + "T00:00");
      d.setDate(d.getDate() + i);
      const s = iso(d), m = this.att.minutes(this.att.rec(this.me, s));
      return { iso: s, name: d.toLocaleDateString("en-US", { weekday: "short" }), date: d.toLocaleDateString("en-US", { day: "numeric", month: "short" }), off: cfg.weeklyOff.includes(d.getDay()), future: s > today, leave: this.att.onLeave(this.me, s), att: m ? dur(m) : "-" };
    });
    this.target = this.days.filter((d) => !d.off && !d.leave).length * perDay;
    this.sheet = this.svc.sheet(this.me, this.week);
    this.lines = this.sheet.lines;
    this.error = "";
    if (!this.lines.length && !this.locked)
      this.addRow();
  }
  move(n) {
    this.offset = n === 0 ? 0 : this.offset + n;
    this.load();
  }
  addRow() {
    this.lines = [...this.lines, { projectId: "", hours: [0, 0, 0, 0, 0, 0, 0], note: "" }];
  }
  delRow(i) {
    this.lines = this.lines.filter((_, n) => n !== i);
  }
  row(l) {
    return l.hours.reduce((a, b) => a + (+b || 0), 0);
  }
  day(i) {
    return this.lines.reduce((n, l) => n + (+l.hours[i] || 0), 0);
  }
  get week$() {
    return this.lines.reduce((n, l) => n + this.row(l), 0);
  }
  get billable() {
    return this.lines.filter((l) => this.projects.find((p) => p.id === l.projectId)?.billable).reduce((n, l) => n + this.row(l), 0);
  }
  run(fn, ok) {
    return __async(this, null, function* () {
      this.error = "";
      try {
        yield fn();
        this.toast.ok(ok);
        this.load();
      } catch (e) {
        this.error = e.message;
        this.toast.err(e.message);
      }
    });
  }
  saveDraft() {
    this.run(() => this.svc.save(this.week, this.lines), "Draft saved.");
  }
  submit() {
    this.run(() => this.svc.submit(this.week, this.lines), "Timesheet submitted for approval.");
  }
  addProject() {
    return __async(this, null, function* () {
      this.pe = "";
      try {
        yield this.svc.addProject(this.pf.code, this.pf.name, this.pf.billable);
        this.pf = { code: "", name: "", billable: true };
        this.projects = this.svc.projects();
        this.toast.ok("Project added.");
      } catch (e) {
        this.pe = e.message;
      }
    });
  }
  toggle(p) {
    return __async(this, null, function* () {
      try {
        yield this.svc.toggleProject(p.id);
        this.projects = this.svc.projects();
      } catch (e) {
        this.toast.err(e.message);
      }
    });
  }
  static {
    this.\u0275fac = function TimesheetsComponent_Factory(t) {
      return new (t || _TimesheetsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TimesheetsComponent, selectors: [["ng-component"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 13, vars: 3, consts: [[1, "mx-auto", "space-y-5"], [1, "flex", "flex-col", "gap-3", "sm:flex-row", "sm:items-end", "sm:justify-between"], [1, "text-xs", "font-bold", "uppercase", "tracking-[0.18em]", "text-brand"], [1, "mt-1", "font-display", "text-3xl", "font-extrabold"], [1, "mt-1", "text-sm", "text-ink/50"], [1, "flex", "w-fit", "flex-wrap", "gap-1", "rounded-xl", "bg-paper", "p-1", "text-sm", "font-bold"], ["type", "button", "class", "rounded-lg px-4 py-1.5", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], [4, "ngIf"], ["class", "grid items-start gap-5 xl:grid-cols-3", 4, "ngIf"], ["type", "button", 1, "rounded-lg", "px-4", "py-1.5", 3, "click", "ngClass"], [1, "flex", "flex-wrap", "items-center", "gap-2"], ["aria-label", "Previous week", 1, "btn-ghost", 3, "click"], [1, "min-w-48", "text-center", "font-display", "text-lg", "font-extrabold"], ["aria-label", "Next week", 1, "btn-ghost", 3, "click"], [1, "btn-ghost", 3, "click"], [1, "flex-1"], [1, "rounded-full", "bg-paper", "px-3", "py-1", "text-xs", "font-bold"], ["class", "rounded-xl bg-rose/10 px-3 py-2 text-sm font-bold text-rose", 4, "ngIf"], [1, "grid", "grid-cols-2", "gap-3", "lg:grid-cols-4"], [1, "rounded-[24px]", "bg-brand", "p-5", "text-white"], [1, "text-sm", "font-bold", "opacity-70"], [1, "mt-2", "font-display", "text-3xl", "font-extrabold"], [1, "rounded-[24px]", "bg-mint", "p-5"], [1, "rounded-[24px]", "bg-sun", "p-5"], [1, "rounded-[24px]", "border", "border-ink/10", "bg-white", "p-5"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5", "shadow-[0_16px_40px_rgba(23,19,46,.05)]", "overflow-x-auto"], [1, "w-full", "min-w-[860px]", "text-sm"], [1, "text-left", "text-xs", "text-ink/50"], [1, "pb-3"], [1, "text-rose"], ["class", "pb-3", 3, "ngClass", 4, "ngFor", "ngForOf"], ["class", "border-t border-ink/5", 4, "ngFor", "ngForOf"], [1, "border-t-2", "border-ink/10", "font-bold"], [1, "py-2"], [3, "text-rose", 4, "ngFor", "ngForOf"], [1, "text-xs", "text-ink/50"], [1, "py-1"], [4, "ngFor", "ngForOf"], ["colspan", "2"], ["class", "mt-3 rounded-xl bg-sun/25 px-3 py-2 text-sm font-bold", 4, "ngIf"], ["class", "mt-3 text-sm font-bold text-rose", "role", "alert", 4, "ngIf"], ["class", "mt-4 flex flex-wrap gap-2", 4, "ngIf"], [1, "rounded-xl", "bg-rose/10", "px-3", "py-2", "text-sm", "font-bold", "text-rose"], [1, "pb-3", 3, "ngClass"], [1, "block", "font-normal"], [1, "border-t", "border-ink/5"], [1, "py-2", "pr-2"], [1, "input", "!py-1.5", 3, "ngModelChange", "ngModel", "name", "disabled"], ["value", ""], [3, "value", 4, "ngFor", "ngForOf"], ["class", "pr-1", 4, "ngFor", "ngForOf"], [1, "font-bold"], ["class", "text-xs font-bold text-rose", "aria-label", "Remove row", 3, "click", 4, "ngIf"], [3, "value"], [1, "pr-1"], ["type", "number", "min", "0", "max", "24", "step", "0.5", 1, "input", "!w-16", "!px-2", "!py-1.5", "text-center", 3, "ngModelChange", "ngModel", "name", "disabled"], ["aria-label", "Remove row", 1, "text-xs", "font-bold", "text-rose", 3, "click"], [1, "mt-3", "rounded-xl", "bg-sun/25", "px-3", "py-2", "text-sm", "font-bold"], ["role", "alert", 1, "mt-3", "text-sm", "font-bold", "text-rose"], [1, "mt-4", "flex", "flex-wrap", "gap-2"], [1, "btn-brand", 3, "click"], [1, "grid", "items-start", "gap-5", "xl:grid-cols-3"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5", "shadow-[0_16px_40px_rgba(23,19,46,.05)]", "space-y-2", "xl:col-span-2"], ["class", "flex items-center gap-3 rounded-2xl border border-ink/5 p-3", 4, "ngFor", "ngForOf"], ["class", "py-8 text-center text-sm text-ink/50", 4, "ngIf"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5", "shadow-[0_16px_40px_rgba(23,19,46,.05)]", "space-y-3"], [1, "font-display", "text-lg", "font-extrabold"], [1, "block", "text-sm", "font-bold"], ["name", "pc", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], ["name", "pn", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], [1, "flex", "items-center", "gap-2", "text-sm", "font-bold"], ["type", "checkbox", "name", "pb", 1, "accent-brand", 3, "ngModelChange", "ngModel"], ["class", "text-sm font-bold text-rose", "role", "alert", 4, "ngIf"], [1, "btn-brand", "w-full", 3, "click"], [1, "flex", "items-center", "gap-3", "rounded-2xl", "border", "border-ink/5", "p-3"], [1, "py-8", "text-center", "text-sm", "text-ink/50"], ["role", "alert", 1, "text-sm", "font-bold", "text-rose"]], template: function TimesheetsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "p", 2);
        \u0275\u0275text(4, "My work");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "h1", 3);
        \u0275\u0275text(6, "Timesheets");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "p", 4);
        \u0275\u0275text(8, "Log your hours by project and submit the week for approval.");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(9, "div", 5);
        \u0275\u0275template(10, TimesheetsComponent_button_10_Template, 2, 2, "button", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275template(11, TimesheetsComponent_ng_container_11_Template, 65, 18, "ng-container", 7)(12, TimesheetsComponent_div_12_Template, 23, 6, "div", 8);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(10);
        \u0275\u0275property("ngForOf", ctx.tabs);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.tab === "My timesheet");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.tab === "Projects");
      }
    }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, DatePipe, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, NgControlStatus, MinValidator, MaxValidator, NgModel], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TimesheetsComponent, { className: "TimesheetsComponent", filePath: "src\\app\\timesheets\\timesheets.component.ts", lineNumber: 13 });
})();
export {
  TimesheetsComponent
};
//# sourceMappingURL=chunk-K7MS3D7Z.js.map
