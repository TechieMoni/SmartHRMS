import {
  ToastService
} from "./chunk-CP6NNRT3.js";
import {
  DefaultValueAccessor,
  FormsModule,
  MinValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  NumberValueAccessor,
  ɵNgNoValidate
} from "./chunk-FS3PD3K5.js";
import {
  RouterModule
} from "./chunk-WUANADL7.js";
import {
  AuthService,
  CommonModule,
  DecimalPipe,
  NgClass,
  NgForOf,
  NgIf,
  PayrollService,
  TenantService,
  deductions,
  inject,
  isoDate,
  monthLabel,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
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
  __spreadValues
} from "./chunk-67KAOBVB.js";

// src/app/payroll/payroll.component.ts
function PayrollComponent_button_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 11);
    \u0275\u0275listener("click", function PayrollComponent_button_10_Template_button_click_0_listener() {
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
function PayrollComponent_ng_container_11_div_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 31)(1, "button", 32);
    \u0275\u0275listener("click", function PayrollComponent_ng_container_11_div_8_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.view = ctx_r2.mine[0]);
    });
    \u0275\u0275text(2, "View payslip");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 33);
    \u0275\u0275listener("click", function PayrollComponent_ng_container_11_div_8_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.download(ctx_r2.mine[0].month, ctx_r2.mine[0].line));
    });
    \u0275\u0275text(4, "Download PDF");
    \u0275\u0275elementEnd()();
  }
}
function PayrollComponent_ng_container_11_div_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 34)(1, "span", 35);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "div", 36);
    \u0275\u0275elementStart(5, "span", 37);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r5 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 4, t_r5.net));
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("height", t_r5.pct, "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r5.label);
  }
}
function PayrollComponent_ng_container_11_p_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 38);
    \u0275\u0275text(1, "Your pay trend appears after your first payslip.");
    \u0275\u0275elementEnd();
  }
}
function PayrollComponent_ng_container_11_div_29_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 41);
  }
  if (rf & 2) {
    const b_r6 = ctx.$implicit;
    \u0275\u0275styleProp("width", b_r6.pct, "%");
    \u0275\u0275property("ngClass", b_r6.cls);
  }
}
function PayrollComponent_ng_container_11_div_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 39);
    \u0275\u0275template(1, PayrollComponent_ng_container_11_div_29_div_1_Template, 1, 3, "div", 40);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.breakdown);
  }
}
function PayrollComponent_ng_container_11_li_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 42);
    \u0275\u0275element(1, "span", 43);
    \u0275\u0275elementStart(2, "span", 44);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "number");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const b_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", b_r7.cls);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(b_r7.label);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\u20B9 ", \u0275\u0275pipeBind1(5, 3, b_r7.val), "");
  }
}
function PayrollComponent_ng_container_11_p_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 38);
    \u0275\u0275text(1, "No deductions to show yet.");
    \u0275\u0275elementEnd();
  }
}
function PayrollComponent_ng_container_11_div_36_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 45)(1, "div", 44)(2, "p", 46);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 37);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "number");
    \u0275\u0275pipe(7, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "b");
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "button", 47);
    \u0275\u0275listener("click", function PayrollComponent_ng_container_11_div_36_Template_button_click_11_listener() {
      const p_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.view = p_r9);
    });
    \u0275\u0275text(12, "View");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "button", 48);
    \u0275\u0275listener("click", function PayrollComponent_ng_container_11_div_36_Template_button_click_13_listener() {
      const p_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.download(p_r9.month, p_r9.line));
    });
    \u0275\u0275text(14, "PDF");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const p_r9 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.label(p_r9.month));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("Gross \u20B9 ", \u0275\u0275pipeBind1(6, 4, p_r9.line.gross + p_r9.line.bonus), ", deductions \u20B9 ", \u0275\u0275pipeBind1(7, 6, ctx_r2.ded(p_r9.line)), "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("\u20B9 ", \u0275\u0275pipeBind1(10, 8, p_r9.line.net), "");
  }
}
function PayrollComponent_ng_container_11_p_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 49);
    \u0275\u0275text(1, "No payslips yet. A payslip appears here after payroll for the month is paid.");
    \u0275\u0275elementEnd();
  }
}
function PayrollComponent_ng_container_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 12)(2, "div", 13)(3, "p", 14);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 15);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, PayrollComponent_ng_container_11_div_8_Template, 5, 0, "div", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 17)(10, "p", 18);
    \u0275\u0275text(11, "Earned this FY");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "p", 19);
    \u0275\u0275text(13, '"\u20B9 " + (ytd.gross | number)');
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 17)(15, "p", 18);
    \u0275\u0275text(16, "Tax this FY");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "p", 19);
    \u0275\u0275text(18, '"\u20B9 " + (ytd.tax | number)');
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(19, "div", 20)(20, "section", 21)(21, "h2", 22);
    \u0275\u0275text(22, "Last 6 months, net pay");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "div", 23);
    \u0275\u0275template(24, PayrollComponent_ng_container_11_div_24_Template, 7, 6, "div", 24);
    \u0275\u0275elementEnd();
    \u0275\u0275template(25, PayrollComponent_ng_container_11_p_25_Template, 2, 0, "p", 25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "section", 21)(27, "h2", 22);
    \u0275\u0275text(28, "Where deductions went");
    \u0275\u0275elementEnd();
    \u0275\u0275template(29, PayrollComponent_ng_container_11_div_29_Template, 2, 1, "div", 26);
    \u0275\u0275elementStart(30, "ul", 27);
    \u0275\u0275template(31, PayrollComponent_ng_container_11_li_31_Template, 6, 5, "li", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275template(32, PayrollComponent_ng_container_11_p_32_Template, 2, 0, "p", 25);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "section", 21)(34, "h2", 22);
    \u0275\u0275text(35, "Payslip history");
    \u0275\u0275elementEnd();
    \u0275\u0275template(36, PayrollComponent_ng_container_11_div_36_Template, 15, 10, "div", 29)(37, PayrollComponent_ng_container_11_p_37_Template, 2, 0, "p", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("Latest net pay", ctx_r2.mine[0] ? ", " + ctx_r2.label(ctx_r2.mine[0].month) : "", "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.mine[0] ? "\u20B9 " + \u0275\u0275pipeBind1(7, 10, ctx_r2.mine[0].line.net) : "Not available yet");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.mine[0]);
    \u0275\u0275advance(16);
    \u0275\u0275property("ngForOf", ctx_r2.trend);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.trend.length);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", ctx_r2.breakdown.length);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r2.breakdown);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.breakdown.length);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngForOf", ctx_r2.mine);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.mine.length);
  }
}
function PayrollComponent_ng_container_12_button_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 47);
    \u0275\u0275listener("click", function PayrollComponent_ng_container_12_button_9_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.prepare());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.run ? "Recalculate" : "Prepare payroll");
  }
}
function PayrollComponent_ng_container_12_button_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 48);
    \u0275\u0275listener("click", function PayrollComponent_ng_container_12_button_10_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.approve());
    });
    \u0275\u0275text(1, "Approve and lock");
    \u0275\u0275elementEnd();
  }
}
function PayrollComponent_ng_container_12_button_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 48);
    \u0275\u0275listener("click", function PayrollComponent_ng_container_12_button_11_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.pay());
    });
    \u0275\u0275text(1, "Mark as paid");
    \u0275\u0275elementEnd();
  }
}
function PayrollComponent_ng_container_12_button_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 47);
    \u0275\u0275listener("click", function PayrollComponent_ng_container_12_button_12_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.exportCsv());
    });
    \u0275\u0275text(1, "Export CSV");
    \u0275\u0275elementEnd();
  }
}
function PayrollComponent_ng_container_12_div_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 76)(1, "b");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 77);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 78);
    \u0275\u0275listener("click", function PayrollComponent_ng_container_12_div_13_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.tab = "Salaries");
    });
    \u0275\u0275text(6, "Set salaries");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r2.missing.length, " without a salary structure:");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", ctx_r2.missing.slice(0, 4).join(", "), "", ctx_r2.missing.length > 4 ? " and " + (ctx_r2.missing.length - 4) + " more" : "", "");
  }
}
function PayrollComponent_ng_container_12_li_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 79);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r16 = ctx.$implicit;
    const i_r17 = ctx.index;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r2.step > i_r17 ? "bg-mint/30" : "bg-paper text-ink/40");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", i_r17 + 1, ". ", s_r16, "");
  }
}
function PayrollComponent_ng_container_12_p_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 37);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("Prepared by ", ctx_r2.nameOf(ctx_r2.run.preparedBy), "", ctx_r2.run.approvedBy ? ", approved by " + ctx_r2.nameOf(ctx_r2.run.approvedBy) : "", ". Approved runs are locked.");
  }
}
function PayrollComponent_ng_container_12_section_43_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 81)(1, "div", 82)(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 83);
    \u0275\u0275element(8, "div", 84);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const b_r18 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(b_r18.dept);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\u20B9 ", \u0275\u0275pipeBind1(6, 4, b_r18.net), "");
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("width", b_r18.pct, "%");
  }
}
function PayrollComponent_ng_container_12_section_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 21)(1, "h2", 22);
    \u0275\u0275text(2, "Net pay by department");
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, PayrollComponent_ng_container_12_section_43_div_3_Template, 9, 6, "div", 80);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r2.bars);
  }
}
function PayrollComponent_ng_container_12_button_47_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 85);
    \u0275\u0275listener("click", function PayrollComponent_ng_container_12_button_47_Template_button_click_0_listener() {
      const c_r20 = \u0275\u0275restoreView(_r19).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.chip = c_r20);
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r20 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r2.chip === c_r20 ? "bg-brand text-white" : "bg-paper text-ink/60");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(c_r20);
  }
}
function PayrollComponent_ng_container_12_tr_66_button_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r23 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 90);
    \u0275\u0275listener("click", function PayrollComponent_ng_container_12_tr_66_button_24_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r23);
      const r_r22 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openAdj(r_r22));
    });
    \u0275\u0275text(1, "Adjust");
    \u0275\u0275elementEnd();
  }
}
function PayrollComponent_ng_container_12_tr_66_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td", 86)(2, "b");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 87);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "td");
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td");
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td");
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "td");
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "td", 88);
    \u0275\u0275text(19);
    \u0275\u0275pipe(20, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "td", 89)(22, "button", 90);
    \u0275\u0275listener("click", function PayrollComponent_ng_container_12_tr_66_Template_button_click_22_listener() {
      const r_r22 = \u0275\u0275restoreView(_r21).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.view = { month: ctx_r2.month, line: r_r22 });
    });
    \u0275\u0275text(23, "View");
    \u0275\u0275elementEnd();
    \u0275\u0275template(24, PayrollComponent_ng_container_12_tr_66_button_24_Template, 2, 0, "button", 91);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const r_r22 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(r_r22.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", r_r22.title, "", r_r22.lopDays ? ", LOP " + r_r22.lopDays + " d" : "", "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 9, r_r22.gross));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 11, r_r22.bonus));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(14, 13, r_r22.reimb));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(17, 15, ctx_r2.ded(r_r22)));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("\u20B9 ", \u0275\u0275pipeBind1(20, 17, r_r22.net), "");
    \u0275\u0275advance(5);
    \u0275\u0275property("ngIf", (ctx_r2.run == null ? null : ctx_r2.run.status) === "Draft");
  }
}
function PayrollComponent_ng_container_12_p_67_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 92);
    \u0275\u0275text(1, "Payroll has not been prepared for this month. Press Prepare payroll.");
    \u0275\u0275elementEnd();
  }
}
function PayrollComponent_ng_container_12_button_71_Template(rf, ctx) {
  if (rf & 1) {
    const _r24 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 93);
    \u0275\u0275listener("click", function PayrollComponent_ng_container_12_button_71_Template_button_click_0_listener() {
      const h_r25 = \u0275\u0275restoreView(_r24).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.setMonth(h_r25.month));
    });
    \u0275\u0275elementStart(1, "span", 44)(2, "b");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 87);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "span", 94);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const h_r25 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("bg-brand-soft", h_r25.month === ctx_r2.month);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.label(h_r25.month));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", h_r25.count, " people, \u20B9 ", \u0275\u0275pipeBind1(6, 6, h_r25.net), "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(h_r25.status);
  }
}
function PayrollComponent_ng_container_12_p_72_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 95);
    \u0275\u0275text(1, "No runs yet.");
    \u0275\u0275elementEnd();
  }
}
function PayrollComponent_ng_container_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 50)(2, "button", 51);
    \u0275\u0275listener("click", function PayrollComponent_ng_container_12_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.shift(-1));
    });
    \u0275\u0275text(3, "\u2039");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 52);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 53);
    \u0275\u0275listener("click", function PayrollComponent_ng_container_12_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.shift(1));
    });
    \u0275\u0275text(7, "\u203A");
    \u0275\u0275elementEnd();
    \u0275\u0275element(8, "span", 44);
    \u0275\u0275template(9, PayrollComponent_ng_container_12_button_9_Template, 2, 1, "button", 54)(10, PayrollComponent_ng_container_12_button_10_Template, 2, 0, "button", 55)(11, PayrollComponent_ng_container_12_button_11_Template, 2, 0, "button", 55)(12, PayrollComponent_ng_container_12_button_12_Template, 2, 0, "button", 54);
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, PayrollComponent_ng_container_12_div_13_Template, 7, 3, "div", 56);
    \u0275\u0275elementStart(14, "ol", 57);
    \u0275\u0275template(15, PayrollComponent_ng_container_12_li_15_Template, 2, 3, "li", 58);
    \u0275\u0275elementEnd();
    \u0275\u0275template(16, PayrollComponent_ng_container_12_p_16_Template, 2, 2, "p", 59);
    \u0275\u0275elementStart(17, "div", 60)(18, "div", 61)(19, "p", 18);
    \u0275\u0275text(20, "Net payout");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "p", 19);
    \u0275\u0275text(22, '"\u20B9 " + (sum(l => l.net) | number)');
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "div", 17)(24, "p", 18);
    \u0275\u0275text(25, "Gross pay");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "p", 19);
    \u0275\u0275text(27, '"\u20B9 " + (sum(l => l.gross + l.bonus) | number)');
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "div", 17)(29, "p", 18);
    \u0275\u0275text(30, "Deductions");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "p", 19);
    \u0275\u0275text(32, '"\u20B9 " + (sum(ded) | number)');
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "div", 17)(34, "p", 18);
    \u0275\u0275text(35, "Reimbursements");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "p", 19);
    \u0275\u0275text(37, '"\u20B9 " + (sum(l => l.reimb) | number)');
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(38, "div", 17)(39, "p", 18);
    \u0275\u0275text(40, "Employees");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "p", 19);
    \u0275\u0275text(42, "run?.lines?.length || 0");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(43, PayrollComponent_ng_container_12_section_43_Template, 4, 1, "section", 62);
    \u0275\u0275elementStart(44, "div", 63)(45, "section", 64)(46, "div", 65);
    \u0275\u0275template(47, PayrollComponent_ng_container_12_button_47_Template, 2, 2, "button", 66);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "input", 67);
    \u0275\u0275twoWayListener("ngModelChange", function PayrollComponent_ng_container_12_Template_input_ngModelChange_48_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.q, $event) || (ctx_r2.q = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "table", 68)(50, "thead", 37)(51, "tr")(52, "th", 69);
    \u0275\u0275text(53, "Employee");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(54, "th");
    \u0275\u0275text(55, "Gross");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(56, "th");
    \u0275\u0275text(57, "Bonus");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(58, "th");
    \u0275\u0275text(59, "Reimb.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(60, "th");
    \u0275\u0275text(61, "Deductions");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(62, "th", 70);
    \u0275\u0275text(63, "Net pay");
    \u0275\u0275elementEnd();
    \u0275\u0275element(64, "th");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(65, "tbody", 71);
    \u0275\u0275template(66, PayrollComponent_ng_container_12_tr_66_Template, 25, 19, "tr", 72);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(67, PayrollComponent_ng_container_12_p_67_Template, 2, 0, "p", 73);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(68, "section", 21)(69, "h2", 22);
    \u0275\u0275text(70, "Run history");
    \u0275\u0275elementEnd();
    \u0275\u0275template(71, PayrollComponent_ng_container_12_button_71_Template, 9, 8, "button", 74)(72, PayrollComponent_ng_container_12_p_72_Template, 2, 0, "p", 75);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r2.label(ctx_r2.month));
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", !ctx_r2.run || ctx_r2.run.status === "Draft");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (ctx_r2.run == null ? null : ctx_r2.run.status) === "Draft" && ctx_r2.svc.approver);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (ctx_r2.run == null ? null : ctx_r2.run.status) === "Approved" && ctx_r2.svc.approver);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.run);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.missing.length);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r2.steps);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.run);
    \u0275\u0275advance(27);
    \u0275\u0275property("ngIf", ctx_r2.bars.length);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngForOf", ctx_r2.chips);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.q);
    \u0275\u0275advance(18);
    \u0275\u0275property("ngForOf", ctx_r2.lines);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.run);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngForOf", ctx_r2.history);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.history.length);
  }
}
function PayrollComponent_section_13_tr_26_span_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 111);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const u_r27 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.errors[u_r27.id]);
  }
}
function PayrollComponent_section_13_tr_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r26 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 102)(1, "td", 103);
    \u0275\u0275text(2);
    \u0275\u0275template(3, PayrollComponent_section_13_tr_26_span_3_Template, 2, 1, "span", 104);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "td", 105)(5, "input", 106);
    \u0275\u0275twoWayListener("ngModelChange", function PayrollComponent_section_13_tr_26_Template_input_ngModelChange_5_listener($event) {
      const u_r27 = \u0275\u0275restoreView(_r26).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.edit[u_r27.id].basic, $event) || (ctx_r2.edit[u_r27.id].basic = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "td", 105)(7, "input", 106);
    \u0275\u0275twoWayListener("ngModelChange", function PayrollComponent_section_13_tr_26_Template_input_ngModelChange_7_listener($event) {
      const u_r27 = \u0275\u0275restoreView(_r26).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.edit[u_r27.id].hra, $event) || (ctx_r2.edit[u_r27.id].hra = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "td", 105)(9, "input", 106);
    \u0275\u0275twoWayListener("ngModelChange", function PayrollComponent_section_13_tr_26_Template_input_ngModelChange_9_listener($event) {
      const u_r27 = \u0275\u0275restoreView(_r26).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.edit[u_r27.id].other, $event) || (ctx_r2.edit[u_r27.id].other = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "td", 105)(11, "input", 106);
    \u0275\u0275twoWayListener("ngModelChange", function PayrollComponent_section_13_tr_26_Template_input_ngModelChange_11_listener($event) {
      const u_r27 = \u0275\u0275restoreView(_r26).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.edit[u_r27.id].tds, $event) || (ctx_r2.edit[u_r27.id].tds = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "td", 107);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "td", 108);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "td", 109);
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "td")(21, "button", 110);
    \u0275\u0275listener("click", function PayrollComponent_section_13_tr_26_Template_button_click_21_listener() {
      const u_r27 = \u0275\u0275restoreView(_r26).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.saveStruct(u_r27.id));
    });
    \u0275\u0275text(22, "Save");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const u_r27 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(u_r27.name);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.errors[u_r27.id]);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.edit[u_r27.id].basic);
    \u0275\u0275attribute("aria-label", "Basic for " + u_r27.name);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.edit[u_r27.id].hra);
    \u0275\u0275attribute("aria-label", "HRA for " + u_r27.name);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.edit[u_r27.id].other);
    \u0275\u0275attribute("aria-label", "Other for " + u_r27.name);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.edit[u_r27.id].tds);
    \u0275\u0275attribute("aria-label", "TDS for " + u_r27.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(14, 15, ctx_r2.est(u_r27.id).gross));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate3("", ctx_r2.est(u_r27.id).pf, " / ", ctx_r2.est(u_r27.id).esi, " / ", ctx_r2.est(u_r27.id).pt, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(19, 17, ctx_r2.est(u_r27.id).net));
  }
}
function PayrollComponent_section_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 96)(1, "h2", 22);
    \u0275\u0275text(2, "Salary structures (monthly, \u20B9)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "table", 97)(4, "thead", 98)(5, "tr")(6, "th", 69);
    \u0275\u0275text(7, "Employee");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Basic ");
    \u0275\u0275elementStart(10, "span", 99);
    \u0275\u0275text(11, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "HRA");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th");
    \u0275\u0275text(15, "Other");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th");
    \u0275\u0275text(17, "TDS");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "th");
    \u0275\u0275text(19, "Gross");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "th");
    \u0275\u0275text(21, "PF / ESI / PT");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "th");
    \u0275\u0275text(23, "Est. net");
    \u0275\u0275elementEnd();
    \u0275\u0275element(24, "th");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "tbody");
    \u0275\u0275template(26, PayrollComponent_section_13_tr_26_Template, 23, 19, "tr", 100);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "p", 101);
    \u0275\u0275text(28, "PF, ESI and professional tax follow Settings. Loss of pay comes from Absent days in Attendance. Approved expense claims are added automatically. Confirm statutory numbers with your accountant.");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(26);
    \u0275\u0275property("ngForOf", ctx_r2.people);
  }
}
function PayrollComponent_div_14_p_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 123);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.adjError);
  }
}
function PayrollComponent_div_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r28 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 112)(1, "form", 113);
    \u0275\u0275listener("ngSubmit", function PayrollComponent_div_14_Template_form_ngSubmit_1_listener() {
      \u0275\u0275restoreView(_r28);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.saveAdj());
    });
    \u0275\u0275elementStart(2, "h2", 114);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "label", 115);
    \u0275\u0275text(5, "Bonus / extra pay (\u20B9)");
    \u0275\u0275elementStart(6, "input", 116);
    \u0275\u0275twoWayListener("ngModelChange", function PayrollComponent_div_14_Template_input_ngModelChange_6_listener($event) {
      \u0275\u0275restoreView(_r28);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.adj.bonus, $event) || (ctx_r2.adj.bonus = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "label", 115);
    \u0275\u0275text(8, "Other deduction (\u20B9)");
    \u0275\u0275elementStart(9, "input", 117);
    \u0275\u0275twoWayListener("ngModelChange", function PayrollComponent_div_14_Template_input_ngModelChange_9_listener($event) {
      \u0275\u0275restoreView(_r28);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.adj.ded, $event) || (ctx_r2.adj.ded = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "label", 115);
    \u0275\u0275text(11, "Note ");
    \u0275\u0275elementStart(12, "span", 99);
    \u0275\u0275text(13, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "input", 118);
    \u0275\u0275twoWayListener("ngModelChange", function PayrollComponent_div_14_Template_input_ngModelChange_14_listener($event) {
      \u0275\u0275restoreView(_r28);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.adj.note, $event) || (ctx_r2.adj.note = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(15, PayrollComponent_div_14_p_15_Template, 2, 1, "p", 119);
    \u0275\u0275elementStart(16, "div", 120)(17, "button", 121);
    \u0275\u0275listener("click", function PayrollComponent_div_14_Template_button_click_17_listener() {
      \u0275\u0275restoreView(_r28);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.adjUid = "");
    });
    \u0275\u0275text(18, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "button", 122);
    \u0275\u0275text(20, "Save adjustment");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Adjust ", ctx_r2.nameOf(ctx_r2.adjUid), "");
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.adj.bonus);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.adj.ded);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.adj.note);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.adjError);
  }
}
function PayrollComponent_div_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r29 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 124);
    \u0275\u0275listener("click", function PayrollComponent_div_15_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r29);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.view = null);
    });
    \u0275\u0275elementStart(1, "section", 125);
    \u0275\u0275listener("click", function PayrollComponent_div_15_Template_section_click_1_listener($event) {
      \u0275\u0275restoreView(_r29);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 126)(3, "p", 14);
    \u0275\u0275text(4, "Payslip");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h2", 114);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 127)(8, "div", 128)(9, "p")(10, "span", 129);
    \u0275\u0275text(11, "Employee");
    \u0275\u0275elementEnd();
    \u0275\u0275element(12, "br");
    \u0275\u0275elementStart(13, "b");
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "p")(16, "span", 129);
    \u0275\u0275text(17, "Designation");
    \u0275\u0275elementEnd();
    \u0275\u0275element(18, "br");
    \u0275\u0275elementStart(19, "b");
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "p")(22, "span", 129);
    \u0275\u0275text(23, "Department");
    \u0275\u0275elementEnd();
    \u0275\u0275element(24, "br");
    \u0275\u0275elementStart(25, "b");
    \u0275\u0275text(26);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(27, "div", 130)(28, "div", 131)(29, "b");
    \u0275\u0275text(30, "Earnings");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "div", 132)(32, "p", 133)(33, "span");
    \u0275\u0275text(34, "Basic");
    \u0275\u0275elementEnd();
    \u0275\u0275text(35);
    \u0275\u0275pipe(36, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "p", 133)(38, "span");
    \u0275\u0275text(39, "HRA");
    \u0275\u0275elementEnd();
    \u0275\u0275text(40);
    \u0275\u0275pipe(41, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "p", 133)(43, "span");
    \u0275\u0275text(44, "Other allowances");
    \u0275\u0275elementEnd();
    \u0275\u0275text(45);
    \u0275\u0275pipe(46, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "p", 133)(48, "span");
    \u0275\u0275text(49, "Bonus");
    \u0275\u0275elementEnd();
    \u0275\u0275text(50);
    \u0275\u0275pipe(51, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(52, "p", 133)(53, "span");
    \u0275\u0275text(54, "Reimbursement");
    \u0275\u0275elementEnd();
    \u0275\u0275text(55);
    \u0275\u0275pipe(56, "number");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(57, "div", 134)(58, "b");
    \u0275\u0275text(59, "Deductions");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(60, "div", 132)(61, "p", 133)(62, "span");
    \u0275\u0275text(63);
    \u0275\u0275elementEnd();
    \u0275\u0275text(64);
    \u0275\u0275pipe(65, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(66, "p", 133)(67, "span");
    \u0275\u0275text(68, "Provident fund");
    \u0275\u0275elementEnd();
    \u0275\u0275text(69);
    \u0275\u0275pipe(70, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(71, "p", 133)(72, "span");
    \u0275\u0275text(73, "ESI");
    \u0275\u0275elementEnd();
    \u0275\u0275text(74);
    \u0275\u0275pipe(75, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(76, "p", 133)(77, "span");
    \u0275\u0275text(78, "Professional tax");
    \u0275\u0275elementEnd();
    \u0275\u0275text(79);
    \u0275\u0275pipe(80, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(81, "p", 133)(82, "span");
    \u0275\u0275text(83, "Income tax (TDS)");
    \u0275\u0275elementEnd();
    \u0275\u0275text(84);
    \u0275\u0275pipe(85, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(86, "p", 133)(87, "span");
    \u0275\u0275text(88, "Other");
    \u0275\u0275elementEnd();
    \u0275\u0275text(89);
    \u0275\u0275pipe(90, "number");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(91, "div", 135)(92, "b");
    \u0275\u0275text(93, "Net pay");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(94, "b", 136);
    \u0275\u0275text(95);
    \u0275\u0275pipe(96, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(97, "p", 37);
    \u0275\u0275text(98);
    \u0275\u0275pipe(99, "number");
    \u0275\u0275pipe(100, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(101, "div", 120)(102, "button", 47);
    \u0275\u0275listener("click", function PayrollComponent_div_15_Template_button_click_102_listener() {
      \u0275\u0275restoreView(_r29);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.view = null);
    });
    \u0275\u0275text(103, "Close");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(104, "button", 48);
    \u0275\u0275listener("click", function PayrollComponent_div_15_Template_button_click_104_listener() {
      const v_r30 = \u0275\u0275restoreView(_r29).ngIf;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.download(v_r30.month, v_r30.line));
    });
    \u0275\u0275text(105, "Download PDF");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const v_r30 = ctx.ngIf;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r2.label(v_r30.month));
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(v_r30.line.name);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(v_r30.line.title || "-");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(v_r30.line.dept || "-");
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1("\u20B9 ", \u0275\u0275pipeBind1(36, 20, v_r30.line.basic), "");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("\u20B9 ", \u0275\u0275pipeBind1(41, 22, v_r30.line.hra), "");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("\u20B9 ", \u0275\u0275pipeBind1(46, 24, v_r30.line.other), "");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("\u20B9 ", \u0275\u0275pipeBind1(51, 26, v_r30.line.bonus), "");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("\u20B9 ", \u0275\u0275pipeBind1(56, 28, v_r30.line.reimb), "");
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1("Loss of pay (", v_r30.line.lopDays, " d)");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\u20B9 ", \u0275\u0275pipeBind1(65, 30, v_r30.line.lopAmt), "");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("\u20B9 ", \u0275\u0275pipeBind1(70, 32, v_r30.line.pf), "");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("\u20B9 ", \u0275\u0275pipeBind1(75, 34, v_r30.line.esi), "");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("\u20B9 ", \u0275\u0275pipeBind1(80, 36, v_r30.line.pt), "");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("\u20B9 ", \u0275\u0275pipeBind1(85, 38, v_r30.line.tds), "");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("\u20B9 ", \u0275\u0275pipeBind1(90, 40, v_r30.line.otherDed), "");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("\u20B9 ", \u0275\u0275pipeBind1(96, 42, v_r30.line.net), "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate3("Employer contributions: PF \u20B9 ", \u0275\u0275pipeBind1(99, 44, v_r30.line.erPf), ", ESI \u20B9 ", \u0275\u0275pipeBind1(100, 46, v_r30.line.erEsi), ".", v_r30.line.adjNote ? " Note: " + v_r30.line.adjNote : "", "");
  }
}
var PayrollComponent = class _PayrollComponent {
  constructor() {
    this.svc = inject(PayrollService);
    this.auth = inject(AuthService);
    this.tenant = inject(TenantService);
    this.toast = inject(ToastService);
    this.label = monthLabel;
    this.ded = deductions;
    this.steps = ["Prepared", "Approved", "Paid"];
    this.month = isoDate(/* @__PURE__ */ new Date()).slice(0, 7);
    this.tabs = this.svc.manager ? ["My payslips", "Payroll run", "Salaries"] : ["My payslips"];
    this.tab = this.svc.manager ? "Payroll run" : "My payslips";
    this.mine = this.svc.mine();
    this.ytd = this.svc.ytd();
    this.q = "";
    this.run = void 0;
    this.bars = [];
    this.missing = [];
    this.chip = "All";
    this.chips = ["All", "With LOP", "With adjustments", "With reimbursements"];
    this.trend = [];
    this.breakdown = [];
    this.history = this.svc.manager ? this.svc.history() : [];
    this.people = this.svc.manager ? this.svc.employees() : [];
    this.edit = {};
    this.errors = {};
    this.view = null;
    this.adjUid = "";
    this.adj = { bonus: 0, ded: 0, note: "" };
    this.adjError = "";
    this.setRun(this.svc.manager ? this.svc.run(this.month) : void 0);
    this.employeeStats();
    if (this.svc.manager) {
      const s = this.svc.structs();
      this.people.forEach((u) => this.edit[u.id] = __spreadValues({}, s[u.id] ?? { basic: 0, hra: 0, other: 0, tds: 0 }));
    }
  }
  get step() {
    return this.run ? { Draft: 1, Approved: 2, Paid: 3 }[this.run.status] : 0;
  }
  get lines() {
    const q = this.q.toLowerCase(), f = this.chip;
    return (this.run?.lines ?? []).filter((l) => l.name.toLowerCase().includes(q) && (f === "All" || f === "With LOP" && l.lopDays > 0 || f === "With adjustments" && (l.bonus > 0 || l.otherDed > 0) || f === "With reimbursements" && l.reimb > 0));
  }
  setRun(r) {
    this.run = r;
    const by = {};
    (r?.lines ?? []).forEach((l) => {
      const d = l.dept || "No department";
      by[d] = (by[d] ?? 0) + l.net;
    });
    const max = Math.max(1, ...Object.values(by));
    this.bars = Object.entries(by).map(([dept, net]) => ({ dept, net, pct: Math.round(net / max * 100) })).sort((a, b) => b.net - a.net);
    if (this.svc.manager) {
      const sal = this.svc.structs();
      this.missing = this.people.filter((u) => !sal[u.id]).map((u) => u.name);
    }
  }
  employeeStats() {
    const six = this.mine.slice(0, 6).reverse(), max = Math.max(1, ...six.map((p) => p.line.net));
    this.trend = six.map((p) => ({ label: p.month.slice(2), net: p.line.net, pct: Math.round(p.line.net / max * 100) }));
    const l = this.mine[0]?.line;
    if (!l) {
      this.breakdown = [];
      return;
    }
    const parts = [["Provident fund", l.pf, "bg-brand"], ["ESI", l.esi, "bg-mint"], ["Professional tax", l.pt, "bg-sun"], ["Income tax", l.tds, "bg-rose"], ["Loss of pay", l.lopAmt, "bg-ink/40"], ["Other", l.otherDed, "bg-brand-soft"]];
    const sum = Math.max(1, parts.reduce((n, x) => n + x[1], 0));
    this.breakdown = parts.filter((x) => x[1] > 0).map(([label, val, cls]) => ({ label, val, pct: Math.round(val / sum * 100), cls }));
  }
  sum(f) {
    return (this.run?.lines ?? []).reduce((n, l) => n + f(l), 0);
  }
  est(id) {
    return this.svc.estimate(this.edit[id] ?? { basic: 0, hra: 0, other: 0, tds: 0 });
  }
  nameOf(id) {
    return this.tenant.user(id ?? "")?.name ?? "";
  }
  setMonth(m) {
    this.month = m;
    this.setRun(this.svc.run(m));
  }
  shift(n) {
    const [y, m] = this.month.split("-").map(Number);
    this.setMonth(isoDate(new Date(y, m - 1 + n, 1)).slice(0, 7));
  }
  act(fn, ok) {
    return __async(this, null, function* () {
      try {
        yield fn();
        this.toast.ok(ok);
      } catch (e) {
        this.toast.err(e.message);
      }
      this.setRun(this.svc.run(this.month));
      this.mine = this.svc.mine();
      this.ytd = this.svc.ytd();
      this.history = this.svc.history();
      this.employeeStats();
    });
  }
  prepare() {
    this.act(() => this.svc.prepare(this.month), `${monthLabel(this.month)} calculated as a draft.`);
  }
  approve() {
    this.act(() => this.svc.approve(this.month), "Payroll approved and locked.");
  }
  pay() {
    this.act(() => this.svc.pay(this.month), "Marked as paid. Employees can now see payslips.");
  }
  openAdj(l) {
    const a = this.svc.adjustments(this.month)[l.uid];
    this.adj = { bonus: a?.bonus ?? 0, ded: a?.ded ?? 0, note: a?.note ?? "" };
    this.adjUid = l.uid;
    this.adjError = "";
  }
  saveAdj() {
    return __async(this, null, function* () {
      try {
        yield this.svc.setAdjustment(this.month, this.adjUid, this.adj);
        this.adjUid = "";
        yield this.svc.prepare(this.month);
        this.toast.ok("Adjustment saved and payroll recalculated.");
        this.setRun(this.svc.run(this.month));
        this.history = this.svc.history();
      } catch (e) {
        this.adjError = e.message;
      }
    });
  }
  saveStruct(uid) {
    return __async(this, null, function* () {
      this.errors[uid] = "";
      try {
        const e = this.edit[uid];
        yield this.svc.saveStruct(uid, { basic: +e.basic, hra: +e.hra, other: +e.other, tds: +e.tds });
        this.toast.ok("Salary saved. It applies to the next draft.");
      } catch (e) {
        this.errors[uid] = e.message;
      }
    });
  }
  download(month, l) {
    this.svc.pdf(month, l).catch(() => this.toast.err("Could not create the PDF."));
  }
  exportCsv() {
    const rows = (this.run?.lines ?? []).map((r) => [r.name, r.gross, r.bonus, r.reimb, r.lopAmt, r.pf, r.esi, r.pt, r.tds, r.otherDed, r.net].join(","));
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([["Name,Gross,Bonus,Reimbursement,LOP,PF,ESI,PT,TDS,OtherDeduction,Net", ...rows].join("\n")], { type: "text/csv" }));
    a.download = `payroll-${this.month}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  }
  static {
    this.\u0275fac = function PayrollComponent_Factory(t) {
      return new (t || _PayrollComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PayrollComponent, selectors: [["app-payroll"]], decls: 16, vars: 6, consts: [[1, "mx-auto", "space-y-5"], [1, "flex", "flex-col", "gap-3", "sm:flex-row", "sm:items-end", "sm:justify-between"], [1, "text-xs", "font-bold", "uppercase", "tracking-[0.18em]", "text-brand"], [1, "mt-1", "font-display", "text-3xl", "font-extrabold"], [1, "mt-1", "text-sm", "text-ink/50"], [1, "flex", "w-fit", "flex-wrap", "gap-1", "rounded-xl", "bg-paper", "p-1", "text-sm", "font-bold"], ["type", "button", "class", "rounded-lg px-4 py-1.5", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], [4, "ngIf"], ["class", "rounded-[28px] border border-ink/10 bg-white p-5 shadow-[0_16px_40px_rgba(23,19,46,.05)] overflow-x-auto", 4, "ngIf"], ["class", "fixed inset-0 z-50 grid place-items-center bg-ink/60 p-4 backdrop-blur-md", 4, "ngIf"], ["class", "fixed inset-0 z-50 grid place-items-center bg-ink/60 p-4 backdrop-blur-md", 3, "click", 4, "ngIf"], ["type", "button", 1, "rounded-lg", "px-4", "py-1.5", 3, "click", "ngClass"], [1, "grid", "gap-3", "sm:grid-cols-4"], [1, "rounded-2xl", "bg-brand", "p-5", "text-white", "sm:col-span-2"], [1, "text-sm", "opacity-80"], [1, "mt-2", "font-display", "text-4xl", "font-extrabold"], ["class", "mt-4 flex gap-2", 4, "ngIf"], [1, "rounded-2xl", "p-5", "bg-white", "border", "border-ink/10"], [1, "text-sm", "font-bold", "opacity-70"], [1, "mt-2", "font-display", "text-2xl", "font-extrabold", "sm:text-3xl"], [1, "grid", "gap-5", "lg:grid-cols-2"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5", "shadow-[0_16px_40px_rgba(23,19,46,.05)]"], [1, "font-display", "text-lg", "font-extrabold"], [1, "mt-4", "flex", "h-32", "items-end", "gap-3"], ["class", "flex flex-1 flex-col items-center gap-1", 4, "ngFor", "ngForOf"], ["class", "py-6 text-center text-sm text-ink/50", 4, "ngIf"], ["class", "mt-4 flex h-3 overflow-hidden rounded-full bg-paper", 4, "ngIf"], [1, "mt-3", "space-y-1", "text-sm"], ["class", "flex items-center gap-2", 4, "ngFor", "ngForOf"], ["class", "mt-3 flex flex-wrap items-center gap-3 rounded-2xl border border-ink/5 p-3", 4, "ngFor", "ngForOf"], ["class", "py-8 text-center text-sm text-ink/50", 4, "ngIf"], [1, "mt-4", "flex", "gap-2"], [1, "rounded-xl", "bg-white", "px-4", "py-2", "text-sm", "font-bold", "text-brand", 3, "click"], [1, "rounded-xl", "bg-white/15", "px-4", "py-2", "text-sm", "font-bold", 3, "click"], [1, "flex", "flex-1", "flex-col", "items-center", "gap-1"], [1, "text-[10px]", "font-bold"], [1, "w-full", "rounded-t-lg", "bg-brand"], [1, "text-xs", "text-ink/50"], [1, "py-6", "text-center", "text-sm", "text-ink/50"], [1, "mt-4", "flex", "h-3", "overflow-hidden", "rounded-full", "bg-paper"], [3, "ngClass", "width", 4, "ngFor", "ngForOf"], [3, "ngClass"], [1, "flex", "items-center", "gap-2"], [1, "h-3", "w-3", "rounded-full", 3, "ngClass"], [1, "flex-1"], [1, "mt-3", "flex", "flex-wrap", "items-center", "gap-3", "rounded-2xl", "border", "border-ink/5", "p-3"], [1, "font-bold"], [1, "btn-ghost", 3, "click"], [1, "btn-brand", 3, "click"], [1, "py-8", "text-center", "text-sm", "text-ink/50"], [1, "flex", "flex-wrap", "items-center", "gap-2"], ["aria-label", "Previous month", 1, "btn-ghost", 3, "click"], [1, "min-w-40", "text-center", "font-display", "text-xl", "font-extrabold"], ["aria-label", "Next month", 1, "btn-ghost", 3, "click"], ["class", "btn-ghost", 3, "click", 4, "ngIf"], ["class", "btn-brand", 3, "click", 4, "ngIf"], ["class", "flex flex-wrap items-center gap-2 rounded-2xl bg-sun/30 px-4 py-3 text-sm", 4, "ngIf"], [1, "flex", "gap-2", "text-xs", "font-bold"], ["class", "flex-1 rounded-xl px-3 py-2 text-center", 3, "ngClass", 4, "ngFor", "ngForOf"], ["class", "text-xs text-ink/50", 4, "ngIf"], [1, "grid", "grid-cols-2", "gap-3", "lg:grid-cols-5"], [1, "rounded-2xl", "p-5", "bg-brand", "text-white"], ["class", "rounded-[28px] border border-ink/10 bg-white p-5 shadow-[0_16px_40px_rgba(23,19,46,.05)]", 4, "ngIf"], [1, "grid", "items-start", "gap-5", "xl:grid-cols-4"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5", "shadow-[0_16px_40px_rgba(23,19,46,.05)]", "overflow-x-auto", "xl:col-span-3"], [1, "mb-3", "flex", "flex-wrap", "gap-2"], ["class", "rounded-full px-3 py-1 text-xs font-bold", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], ["placeholder", "Search employee", "aria-label", "Search employee", 1, "input", "mb-3", "max-w-xs", 3, "ngModelChange", "ngModel"], [1, "w-full", "min-w-[820px]", "text-left", "text-sm"], [1, "pb-2"], [1, "text-right"], [1, "divide-y", "divide-ink/10"], [4, "ngFor", "ngForOf"], ["class", "py-10 text-center text-sm text-ink/50", 4, "ngIf"], ["class", "mt-2 flex w-full items-center gap-2 rounded-xl border border-ink/5 p-3 text-left text-sm", 3, "bg-brand-soft", "click", 4, "ngFor", "ngForOf"], ["class", "mt-3 text-sm text-ink/50", 4, "ngIf"], [1, "flex", "flex-wrap", "items-center", "gap-2", "rounded-2xl", "bg-sun/30", "px-4", "py-3", "text-sm"], [1, "text-ink/70"], [1, "ml-auto", "font-bold", "text-brand", "underline", 3, "click"], [1, "flex-1", "rounded-xl", "px-3", "py-2", "text-center", 3, "ngClass"], ["class", "mt-3", 4, "ngFor", "ngForOf"], [1, "mt-3"], [1, "flex", "justify-between", "text-sm", "font-bold"], [1, "mt-1", "h-2.5", "rounded-full", "bg-paper"], [1, "h-full", "rounded-full", "bg-brand"], [1, "rounded-full", "px-3", "py-1", "text-xs", "font-bold", 3, "click", "ngClass"], [1, "py-3"], [1, "block", "text-xs", "text-ink/50"], [1, "text-right", "font-bold"], [1, "whitespace-nowrap", "pl-3"], [1, "btn-ghost", "!py-1", 3, "click"], ["class", "btn-ghost !py-1", 3, "click", 4, "ngIf"], [1, "py-10", "text-center", "text-sm", "text-ink/50"], [1, "mt-2", "flex", "w-full", "items-center", "gap-2", "rounded-xl", "border", "border-ink/5", "p-3", "text-left", "text-sm", 3, "click"], [1, "text-xs", "font-bold"], [1, "mt-3", "text-sm", "text-ink/50"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5", "shadow-[0_16px_40px_rgba(23,19,46,.05)]", "overflow-x-auto"], [1, "mt-3", "w-full", "min-w-[900px]", "text-sm"], [1, "text-left", "text-xs", "text-ink/50"], [1, "text-rose"], ["class", "border-t border-ink/5 align-top", 4, "ngFor", "ngForOf"], [1, "mt-3", "text-xs", "text-ink/50"], [1, "border-t", "border-ink/5", "align-top"], [1, "py-2", "font-bold"], ["class", "block text-xs font-bold text-rose", "role", "alert", 4, "ngIf"], [1, "pr-2"], ["type", "number", "min", "0", 1, "input", "!py-1.5", 3, "ngModelChange", "ngModel"], [1, "pt-3"], [1, "pt-3", "text-xs"], [1, "pt-3", "font-bold"], [1, "btn-brand", "!py-1.5", 3, "click"], ["role", "alert", 1, "block", "text-xs", "font-bold", "text-rose"], [1, "fixed", "inset-0", "z-50", "grid", "place-items-center", "bg-ink/60", "p-4", "backdrop-blur-md"], [1, "w-full", "max-w-md", "space-y-3", "rounded-[28px]", "bg-white", "p-6", 3, "ngSubmit"], [1, "font-display", "text-2xl", "font-extrabold"], [1, "block", "text-sm", "font-bold"], ["type", "number", "min", "0", "name", "bonus", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], ["type", "number", "min", "0", "name", "ded", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], ["name", "note", "placeholder", "Why is this adjusted?", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], ["class", "text-sm font-bold text-rose", "role", "alert", 4, "ngIf"], [1, "flex", "justify-end", "gap-2"], ["type", "button", 1, "btn-ghost", 3, "click"], [1, "btn-brand"], ["role", "alert", 1, "text-sm", "font-bold", "text-rose"], [1, "fixed", "inset-0", "z-50", "grid", "place-items-center", "bg-ink/60", "p-4", "backdrop-blur-md", 3, "click"], [1, "max-h-[92dvh]", "w-full", "max-w-2xl", "overflow-y-auto", "rounded-[28px]", "bg-white", 3, "click"], [1, "rounded-t-[28px]", "bg-brand", "p-6", "text-white"], [1, "space-y-4", "p-6"], [1, "grid", "gap-2", "text-sm", "sm:grid-cols-3"], [1, "text-ink/50"], [1, "grid", "gap-4", "sm:grid-cols-2"], [1, "rounded-2xl", "bg-mint/15", "p-4", "text-sm"], [1, "mt-2", "space-y-1"], [1, "flex", "justify-between"], [1, "rounded-2xl", "bg-rose/10", "p-4", "text-sm"], [1, "flex", "items-center", "justify-between", "rounded-2xl", "bg-brand-soft", "p-4"], [1, "font-display", "text-2xl", "text-brand"]], template: function PayrollComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "p", 2);
        \u0275\u0275text(4, "Finance");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "h1", 3);
        \u0275\u0275text(6, "Payroll");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "p", 4);
        \u0275\u0275text(8, "Prepare, approve and pay salaries. Employees see only their own payslips.");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(9, "div", 5);
        \u0275\u0275template(10, PayrollComponent_button_10_Template, 2, 2, "button", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275template(11, PayrollComponent_ng_container_11_Template, 38, 12, "ng-container", 7)(12, PayrollComponent_ng_container_12_Template, 73, 15, "ng-container", 7)(13, PayrollComponent_section_13_Template, 29, 1, "section", 8)(14, PayrollComponent_div_14_Template, 21, 5, "div", 9)(15, PayrollComponent_div_15_Template, 106, 48, "div", 10);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(10);
        \u0275\u0275property("ngForOf", ctx.tabs);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.tab === "My payslips");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.tab === "Payroll run");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.tab === "Salaries");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.adjUid);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.view);
      }
    }, dependencies: [NgClass, NgForOf, NgIf, \u0275NgNoValidate, DefaultValueAccessor, NumberValueAccessor, NgControlStatus, NgControlStatusGroup, MinValidator, NgModel, NgForm, DecimalPipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PayrollComponent, { className: "PayrollComponent", filePath: "src\\app\\payroll\\payroll.component.ts", lineNumber: 9 });
})();

// src/app/payroll/payroll-routing.module.ts
var routes = [{ path: "", component: PayrollComponent }];
var PayrollRoutingModule = class _PayrollRoutingModule {
  static {
    this.\u0275fac = function PayrollRoutingModule_Factory(t) {
      return new (t || _PayrollRoutingModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _PayrollRoutingModule });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
  }
};

// src/app/payroll/payroll.module.ts
var PayrollModule = class _PayrollModule {
  static {
    this.\u0275fac = function PayrollModule_Factory(t) {
      return new (t || _PayrollModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _PayrollModule });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [CommonModule, FormsModule, PayrollRoutingModule] });
  }
};
export {
  PayrollModule
};
//# sourceMappingURL=chunk-PASMSRNU.js.map
