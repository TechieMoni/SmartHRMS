import {
  ToastService
} from "./chunk-CP6NNRT3.js";
import {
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
  RouterLink,
  RouterModule
} from "./chunk-WUANADL7.js";
import {
  AssetService,
  AuthService,
  CommonModule,
  DatePipe,
  LeaveService,
  NgClass,
  NgForOf,
  NgIf,
  OrgService,
  TenantService,
  inject,
  ɵsetClassDebugInfo,
  ɵɵadvance,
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

// src/app/employees/employees.component.ts
var _c0 = () => ["bg-sun text-ink", "bg-brand text-white", "bg-mint text-ink", "bg-white text-ink border border-ink/10"];
var _c1 = () => ["Profile", "Onboarding", "Offboarding"];
function EmployeesComponent_div_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 21)(1, "button", 22);
    \u0275\u0275listener("click", function EmployeesComponent_div_7_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.importOpen = true;
      return \u0275\u0275resetView(ctx_r1.error = "");
    });
    \u0275\u0275text(2, "Import CSV");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 23);
    \u0275\u0275listener("click", function EmployeesComponent_div_7_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.adding = true;
      return \u0275\u0275resetView(ctx_r1.error = "");
    });
    \u0275\u0275text(4, "Add employee");
    \u0275\u0275elementEnd()();
  }
}
function EmployeesComponent_button_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 24);
    \u0275\u0275listener("click", function EmployeesComponent_button_9_Template_button_click_0_listener() {
      const s_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.status = ctx_r1.status === s_r4 ? "All" : s_r4);
    });
    \u0275\u0275elementStart(1, "span", 25);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 26);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const s_r4 = ctx.$implicit;
    const i_r5 = ctx.index;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("ring-4", ctx_r1.status === s_r4);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction0(5, _c0)[i_r5]);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.count(s_r4));
  }
}
function EmployeesComponent_option_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 27);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r6 = ctx.$implicit;
    \u0275\u0275property("value", d_r6);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(d_r6);
  }
}
function EmployeesComponent_button_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 28);
    \u0275\u0275listener("click", function EmployeesComponent_button_18_Template_button_click_0_listener() {
      const u_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.open(u_r8));
    });
    \u0275\u0275elementStart(1, "span", 29);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 30)(4, "b", 31);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 32);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "span", 33);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 34);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_4_0;
    const u_r8 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(u_r8.name[0]);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(u_r8.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", u_r8.title || ((tmp_4_0 = ctx_r1.tenant.role(u_r8.roleId)) == null ? null : tmp_4_0.name), ", ", u_r8.dept || "No department", "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.name(u_r8.managerId));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.state(u_r8));
  }
}
function EmployeesComponent_p_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 35);
    \u0275\u0275text(1, "No employees match these filters.");
    \u0275\u0275elementEnd();
  }
}
function EmployeesComponent_div_20_p_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 51);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const u_r10 = \u0275\u0275nextContext().ngIf;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", ctx_r1.pending(u_r10), " leave request(s) waiting. Review them in Approvals.");
  }
}
function EmployeesComponent_div_20_button_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 52);
    \u0275\u0275listener("click", function EmployeesComponent_div_20_button_12_Template_button_click_0_listener() {
      const t_r12 = \u0275\u0275restoreView(_r11).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.tab = t_r12);
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r12 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r1.tab === t_r12 ? "bg-white text-brand shadow-sm" : "text-ink/50");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r12);
  }
}
function EmployeesComponent_div_20_p_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 53);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.error);
  }
}
function EmployeesComponent_div_20_p_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 54);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.saved);
  }
}
function EmployeesComponent_div_20_form_15_option_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 27);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r14 = ctx.$implicit;
    \u0275\u0275property("value", d_r14);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(d_r14);
  }
}
function EmployeesComponent_div_20_form_15_option_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 27);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("value", ctx_r1.edit.dept);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.edit.dept);
  }
}
function EmployeesComponent_div_20_form_15_ng_container_26_option_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 27);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r15 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("value", m_r15.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(m_r15.name);
  }
}
function EmployeesComponent_div_20_form_15_ng_container_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, EmployeesComponent_div_20_form_15_ng_container_26_option_1_Template, 2, 2, "option", 61);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const m_r15 = ctx.$implicit;
    const u_r10 = \u0275\u0275nextContext(2).ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", m_r15.id !== u_r10.id);
  }
}
function EmployeesComponent_div_20_form_15_button_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 67);
    \u0275\u0275text(1, "Save profile");
    \u0275\u0275elementEnd();
  }
}
function EmployeesComponent_div_20_form_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 55);
    \u0275\u0275listener("ngSubmit", function EmployeesComponent_div_20_form_15_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.saveProfile());
    });
    \u0275\u0275elementStart(1, "fieldset", 56)(2, "label", 57);
    \u0275\u0275text(3, "Full name");
    \u0275\u0275elementStart(4, "input", 58);
    \u0275\u0275twoWayListener("ngModelChange", function EmployeesComponent_div_20_form_15_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.edit.name, $event) || (ctx_r1.edit.name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "label", 57);
    \u0275\u0275text(6, "Job title");
    \u0275\u0275elementStart(7, "input", 59);
    \u0275\u0275twoWayListener("ngModelChange", function EmployeesComponent_div_20_form_15_Template_input_ngModelChange_7_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.edit.title, $event) || (ctx_r1.edit.title = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "label", 57);
    \u0275\u0275text(9, "Department");
    \u0275\u0275elementStart(10, "select", 60);
    \u0275\u0275twoWayListener("ngModelChange", function EmployeesComponent_div_20_form_15_Template_select_ngModelChange_10_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.edit.dept, $event) || (ctx_r1.edit.dept = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(11, "option", 12);
    \u0275\u0275text(12, "No department");
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, EmployeesComponent_div_20_form_15_option_13_Template, 2, 2, "option", 13)(14, EmployeesComponent_div_20_form_15_option_14_Template, 2, 2, "option", 61);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "label", 57);
    \u0275\u0275text(16, "Phone");
    \u0275\u0275elementStart(17, "input", 62);
    \u0275\u0275twoWayListener("ngModelChange", function EmployeesComponent_div_20_form_15_Template_input_ngModelChange_17_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.edit.phone, $event) || (ctx_r1.edit.phone = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "label", 57);
    \u0275\u0275text(19, "Joining date");
    \u0275\u0275elementStart(20, "input", 63);
    \u0275\u0275twoWayListener("ngModelChange", function EmployeesComponent_div_20_form_15_Template_input_ngModelChange_20_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.edit.joinDate, $event) || (ctx_r1.edit.joinDate = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "label", 57);
    \u0275\u0275text(22, "Reports to");
    \u0275\u0275elementStart(23, "select", 64);
    \u0275\u0275twoWayListener("ngModelChange", function EmployeesComponent_div_20_form_15_Template_select_ngModelChange_23_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.edit.managerId, $event) || (ctx_r1.edit.managerId = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(24, "option", 12);
    \u0275\u0275text(25, "No manager");
    \u0275\u0275elementEnd();
    \u0275\u0275template(26, EmployeesComponent_div_20_form_15_ng_container_26_Template, 2, 1, "ng-container", 65);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(27, EmployeesComponent_div_20_form_15_button_27_Template, 2, 0, "button", 66);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const u_r10 = \u0275\u0275nextContext().ngIf;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r1.editable(u_r10));
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.edit.name);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.edit.title);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.edit.dept);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.deptNames);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.edit.dept && !ctx_r1.deptNames.includes(ctx_r1.edit.dept));
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.edit.phone);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.edit.joinDate);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.edit.managerId);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.managers);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.editable(u_r10));
  }
}
function EmployeesComponent_div_20_div_16_label_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 73)(1, "input", 74);
    \u0275\u0275listener("change", function EmployeesComponent_div_20_div_16_label_5_Template_input_change_1_listener() {
      const i_r17 = \u0275\u0275restoreView(_r16).index;
      const u_r10 = \u0275\u0275nextContext(2).ngIf;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleTask(u_r10, i_r17));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r18 = ctx.$implicit;
    const i_r17 = ctx.index;
    const u_r10 = \u0275\u0275nextContext(2).ngIf;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("checked", u_r10.tasks == null ? null : u_r10.tasks[i_r17])("disabled", !ctx_r1.editable(u_r10));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", t_r18, " ");
  }
}
function EmployeesComponent_div_20_div_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 68)(1, "div", 69);
    \u0275\u0275element(2, "div", 70);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 71);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, EmployeesComponent_div_20_div_16_label_5_Template, 3, 3, "label", 72);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const u_r10 = \u0275\u0275nextContext().ngIf;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", ctx_r1.progress(u_r10), "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r1.progress(u_r10), "% complete");
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.checklist);
  }
}
function EmployeesComponent_div_20_div_17_ng_container_1_label_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 73)(1, "input", 74);
    \u0275\u0275listener("change", function EmployeesComponent_div_20_div_17_ng_container_1_label_4_Template_input_change_1_listener() {
      const i_r20 = \u0275\u0275restoreView(_r19).index;
      const u_r10 = \u0275\u0275nextContext(3).ngIf;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleExit(u_r10, i_r20));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r21 = ctx.$implicit;
    const i_r20 = ctx.index;
    const u_r10 = \u0275\u0275nextContext(3).ngIf;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("checked", u_r10.exit.tasks[i_r20])("disabled", !ctx_r1.editable(u_r10) || !ctx_r1.other(u_r10));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r21);
  }
}
function EmployeesComponent_div_20_div_17_ng_container_1_div_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 21)(1, "button", 23);
    \u0275\u0275listener("click", function EmployeesComponent_div_20_div_17_ng_container_1_div_5_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r22);
      const u_r10 = \u0275\u0275nextContext(3).ngIf;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.finishExit(u_r10));
    });
    \u0275\u0275text(2, "Complete exit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 22);
    \u0275\u0275listener("click", function EmployeesComponent_div_20_div_17_ng_container_1_div_5_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r22);
      const u_r10 = \u0275\u0275nextContext(3).ngIf;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelExit(u_r10));
    });
    \u0275\u0275text(4, "Cancel offboarding");
    \u0275\u0275elementEnd()();
  }
}
function EmployeesComponent_div_20_div_17_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "p", 77);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, EmployeesComponent_div_20_div_17_ng_container_1_label_4_Template, 3, 3, "label", 72)(5, EmployeesComponent_div_20_div_17_ng_container_1_div_5_Template, 5, 0, "div", 5);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const u_r10 = \u0275\u0275nextContext(2).ngIf;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", u_r10.exit.reason, ", last working day ", \u0275\u0275pipeBind1(3, 4, u_r10.exit.lastDay), "");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.exitTasks);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.editable(u_r10) && ctx_r1.other(u_r10));
  }
}
function EmployeesComponent_div_20_div_17_ng_template_2_fieldset_2_option_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r24 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(r_r24);
  }
}
function EmployeesComponent_div_20_div_17_ng_template_2_fieldset_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r23 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "fieldset", 80)(1, "label", 57);
    \u0275\u0275text(2, "Reason");
    \u0275\u0275elementStart(3, "select", 81);
    \u0275\u0275twoWayListener("ngModelChange", function EmployeesComponent_div_20_div_17_ng_template_2_fieldset_2_Template_select_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r23);
      const ctx_r1 = \u0275\u0275nextContext(4);
      \u0275\u0275twoWayBindingSet(ctx_r1.xf.reason, $event) || (ctx_r1.xf.reason = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275template(4, EmployeesComponent_div_20_div_17_ng_template_2_fieldset_2_option_4_Template, 2, 1, "option", 65);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "label", 57);
    \u0275\u0275text(6, "Last working day ");
    \u0275\u0275elementStart(7, "span", 82);
    \u0275\u0275text(8, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "input", 83);
    \u0275\u0275twoWayListener("ngModelChange", function EmployeesComponent_div_20_div_17_ng_template_2_fieldset_2_Template_input_ngModelChange_9_listener($event) {
      \u0275\u0275restoreView(_r23);
      const ctx_r1 = \u0275\u0275nextContext(4);
      \u0275\u0275twoWayBindingSet(ctx_r1.xf.lastDay, $event) || (ctx_r1.xf.lastDay = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "button", 84);
    \u0275\u0275listener("click", function EmployeesComponent_div_20_div_17_ng_template_2_fieldset_2_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r23);
      const u_r10 = \u0275\u0275nextContext(3).ngIf;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.startExit(u_r10));
    });
    \u0275\u0275text(11, "Start offboarding");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.xf.reason);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.exitReasons);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.xf.lastDay);
  }
}
function EmployeesComponent_div_20_div_17_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 78);
    \u0275\u0275text(1, "Not offboarding. Start the exit process to track the checklist.");
    \u0275\u0275elementEnd();
    \u0275\u0275template(2, EmployeesComponent_div_20_div_17_ng_template_2_fieldset_2_Template, 12, 3, "fieldset", 79);
  }
  if (rf & 2) {
    const u_r10 = \u0275\u0275nextContext(2).ngIf;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.editable(u_r10) && ctx_r1.other(u_r10));
  }
}
function EmployeesComponent_div_20_div_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 75);
    \u0275\u0275template(1, EmployeesComponent_div_20_div_17_ng_container_1_Template, 6, 6, "ng-container", 76)(2, EmployeesComponent_div_20_div_17_ng_template_2_Template, 3, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const noExit_r25 = \u0275\u0275reference(3);
    const u_r10 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", u_r10.exit)("ngIfElse", noExit_r25);
  }
}
function EmployeesComponent_div_20_div_18_button_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r26 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 90);
    \u0275\u0275listener("click", function EmployeesComponent_div_20_div_18_button_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r26);
      const u_r10 = \u0275\u0275nextContext(2).ngIf;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.advance(u_r10));
    });
    \u0275\u0275text(1, "Start probation");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const u_r10 = \u0275\u0275nextContext(2).ngIf;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r1.progress(u_r10) < 100);
  }
}
function EmployeesComponent_div_20_div_18_button_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r27 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 23);
    \u0275\u0275listener("click", function EmployeesComponent_div_20_div_18_button_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r27);
      const u_r10 = \u0275\u0275nextContext(2).ngIf;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.advance(u_r10));
    });
    \u0275\u0275text(1, "Confirm employee");
    \u0275\u0275elementEnd();
  }
}
function EmployeesComponent_div_20_div_18_ng_container_3_button_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r28 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 22);
    \u0275\u0275listener("click", function EmployeesComponent_div_20_div_18_ng_container_3_button_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r28);
      const u_r10 = \u0275\u0275nextContext(3).ngIf;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(u_r10.active ? ctx_r1.confirming = true : ctx_r1.toggleActive(u_r10));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const u_r10 = \u0275\u0275nextContext(3).ngIf;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(u_r10.active ? "Disable account" : "Enable account");
  }
}
function EmployeesComponent_div_20_div_18_ng_container_3_button_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r29 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 93);
    \u0275\u0275listener("click", function EmployeesComponent_div_20_div_18_ng_container_3_button_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r29);
      const u_r10 = \u0275\u0275nextContext(3).ngIf;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleActive(u_r10));
    });
    \u0275\u0275text(1, "Confirm disable");
    \u0275\u0275elementEnd();
  }
}
function EmployeesComponent_div_20_div_18_ng_container_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, EmployeesComponent_div_20_div_18_ng_container_3_button_1_Template, 2, 1, "button", 91)(2, EmployeesComponent_div_20_div_18_ng_container_3_button_2_Template, 2, 0, "button", 92);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.confirming);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.confirming);
  }
}
function EmployeesComponent_div_20_div_18_p_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 94);
    \u0275\u0275text(1, "Finish the checklist to start probation.");
    \u0275\u0275elementEnd();
  }
}
function EmployeesComponent_div_20_div_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 85);
    \u0275\u0275template(1, EmployeesComponent_div_20_div_18_button_1_Template, 2, 1, "button", 86)(2, EmployeesComponent_div_20_div_18_button_2_Template, 2, 0, "button", 87)(3, EmployeesComponent_div_20_div_18_ng_container_3_Template, 3, 2, "ng-container", 88)(4, EmployeesComponent_div_20_div_18_p_4_Template, 2, 0, "p", 89);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const u_r10 = \u0275\u0275nextContext().ngIf;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.state(u_r10) === "Onboarding");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.state(u_r10) === "Probation");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.auth.can("users"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.state(u_r10) === "Onboarding" && ctx_r1.progress(u_r10) < 100);
  }
}
function EmployeesComponent_div_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 36);
    \u0275\u0275listener("click", function EmployeesComponent_div_20_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.id = "");
    });
    \u0275\u0275elementStart(1, "aside", 37);
    \u0275\u0275listener("click", function EmployeesComponent_div_20_Template_aside_click_1_listener($event) {
      \u0275\u0275restoreView(_r9);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 38)(3, "div", 39)(4, "h2", 40);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 41);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "button", 22);
    \u0275\u0275listener("click", function EmployeesComponent_div_20_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.id = "");
    });
    \u0275\u0275text(9, "Close");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(10, EmployeesComponent_div_20_p_10_Template, 2, 1, "p", 42);
    \u0275\u0275elementStart(11, "div", 43);
    \u0275\u0275template(12, EmployeesComponent_div_20_button_12_Template, 2, 2, "button", 44);
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, EmployeesComponent_div_20_p_13_Template, 2, 1, "p", 45)(14, EmployeesComponent_div_20_p_14_Template, 2, 1, "p", 46)(15, EmployeesComponent_div_20_form_15_Template, 28, 11, "form", 47)(16, EmployeesComponent_div_20_div_16_Template, 6, 4, "div", 48)(17, EmployeesComponent_div_20_div_17_Template, 4, 2, "div", 49)(18, EmployeesComponent_div_20_div_18_Template, 5, 4, "div", 50);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_3_0;
    const u_r10 = ctx.ngIf;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(u_r10.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3("", u_r10.email, ", ", (tmp_3_0 = ctx_r1.tenant.role(u_r10.roleId)) == null ? null : tmp_3_0.name, ", ", ctx_r1.state(u_r10), "");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.pending(u_r10));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", \u0275\u0275pureFunction0(12, _c1));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.error);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.saved);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.tab === "Profile");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.tab === "Onboarding");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.tab === "Offboarding");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.editable(u_r10) && ctx_r1.other(u_r10) && ctx_r1.state(u_r10) !== "Exited");
  }
}
function EmployeesComponent_div_21_p_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 109);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.fe["name"]);
  }
}
function EmployeesComponent_div_21_p_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 109);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.fe["email"]);
  }
}
function EmployeesComponent_div_21_p_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 109);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.fe["password"]);
  }
}
function EmployeesComponent_div_21_option_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 27);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r31 = ctx.$implicit;
    \u0275\u0275property("value", r_r31.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(r_r31.name);
  }
}
function EmployeesComponent_div_21_p_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 109);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.fe["roleId"]);
  }
}
function EmployeesComponent_div_21_p_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 109);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.fe["title"]);
  }
}
function EmployeesComponent_div_21_option_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 27);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r32 = ctx.$implicit;
    \u0275\u0275property("value", d_r32);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(d_r32);
  }
}
function EmployeesComponent_div_21_span_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 110);
    \u0275\u0275text(1, "No departments yet. Add them in ");
    \u0275\u0275elementStart(2, "a", 111);
    \u0275\u0275text(3, "Organization");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, ".");
    \u0275\u0275elementEnd();
  }
}
function EmployeesComponent_div_21_p_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 109);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.fe["dept"]);
  }
}
function EmployeesComponent_div_21_p_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 109);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.fe["joinDate"]);
  }
}
function EmployeesComponent_div_21_option_54_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 27);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r33 = ctx.$implicit;
    \u0275\u0275property("value", m_r33.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(m_r33.name);
  }
}
function EmployeesComponent_div_21_p_55_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 109);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.fe["managerId"]);
  }
}
function EmployeesComponent_div_21_p_56_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 112);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.error);
  }
}
function EmployeesComponent_div_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r30 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 95)(1, "form", 96);
    \u0275\u0275listener("ngSubmit", function EmployeesComponent_div_21_Template_form_ngSubmit_1_listener() {
      \u0275\u0275restoreView(_r30);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.add());
    });
    \u0275\u0275elementStart(2, "h2", 97);
    \u0275\u0275text(3, "Add employee");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 98)(5, "span", 99);
    \u0275\u0275text(6, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275text(7, " marks required fields.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "label", 57);
    \u0275\u0275text(9, "Full name ");
    \u0275\u0275elementStart(10, "span", 82);
    \u0275\u0275text(11, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "input", 58);
    \u0275\u0275twoWayListener("ngModelChange", function EmployeesComponent_div_21_Template_input_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r30);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.name, $event) || (ctx_r1.form.name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, EmployeesComponent_div_21_p_13_Template, 2, 1, "p", 100);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "label", 57);
    \u0275\u0275text(15, "Work email ");
    \u0275\u0275elementStart(16, "span", 82);
    \u0275\u0275text(17, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "input", 101);
    \u0275\u0275twoWayListener("ngModelChange", function EmployeesComponent_div_21_Template_input_ngModelChange_18_listener($event) {
      \u0275\u0275restoreView(_r30);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.email, $event) || (ctx_r1.form.email = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(19, EmployeesComponent_div_21_p_19_Template, 2, 1, "p", 100);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "label", 57);
    \u0275\u0275text(21, "Temporary password ");
    \u0275\u0275elementStart(22, "span", 82);
    \u0275\u0275text(23, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "input", 102);
    \u0275\u0275twoWayListener("ngModelChange", function EmployeesComponent_div_21_Template_input_ngModelChange_24_listener($event) {
      \u0275\u0275restoreView(_r30);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.password, $event) || (ctx_r1.form.password = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(25, EmployeesComponent_div_21_p_25_Template, 2, 1, "p", 100);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "label", 57);
    \u0275\u0275text(27, "Role ");
    \u0275\u0275elementStart(28, "span", 82);
    \u0275\u0275text(29, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "select", 103);
    \u0275\u0275twoWayListener("ngModelChange", function EmployeesComponent_div_21_Template_select_ngModelChange_30_listener($event) {
      \u0275\u0275restoreView(_r30);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.roleId, $event) || (ctx_r1.form.roleId = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275template(31, EmployeesComponent_div_21_option_31_Template, 2, 2, "option", 13);
    \u0275\u0275elementEnd();
    \u0275\u0275template(32, EmployeesComponent_div_21_p_32_Template, 2, 1, "p", 100);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "label", 57);
    \u0275\u0275text(34, "Job title");
    \u0275\u0275elementStart(35, "input", 59);
    \u0275\u0275twoWayListener("ngModelChange", function EmployeesComponent_div_21_Template_input_ngModelChange_35_listener($event) {
      \u0275\u0275restoreView(_r30);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.title, $event) || (ctx_r1.form.title = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(36, EmployeesComponent_div_21_p_36_Template, 2, 1, "p", 100);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "label", 57);
    \u0275\u0275text(38, "Department");
    \u0275\u0275elementStart(39, "select", 60);
    \u0275\u0275twoWayListener("ngModelChange", function EmployeesComponent_div_21_Template_select_ngModelChange_39_listener($event) {
      \u0275\u0275restoreView(_r30);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.dept, $event) || (ctx_r1.form.dept = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(40, "option", 12);
    \u0275\u0275text(41, "No department");
    \u0275\u0275elementEnd();
    \u0275\u0275template(42, EmployeesComponent_div_21_option_42_Template, 2, 2, "option", 13);
    \u0275\u0275elementEnd();
    \u0275\u0275template(43, EmployeesComponent_div_21_span_43_Template, 5, 0, "span", 104)(44, EmployeesComponent_div_21_p_44_Template, 2, 1, "p", 100);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "label", 57);
    \u0275\u0275text(46, "Joining date");
    \u0275\u0275elementStart(47, "input", 63);
    \u0275\u0275twoWayListener("ngModelChange", function EmployeesComponent_div_21_Template_input_ngModelChange_47_listener($event) {
      \u0275\u0275restoreView(_r30);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.joinDate, $event) || (ctx_r1.form.joinDate = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(48, EmployeesComponent_div_21_p_48_Template, 2, 1, "p", 100);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "label", 57);
    \u0275\u0275text(50, "Reports to");
    \u0275\u0275elementStart(51, "select", 64);
    \u0275\u0275twoWayListener("ngModelChange", function EmployeesComponent_div_21_Template_select_ngModelChange_51_listener($event) {
      \u0275\u0275restoreView(_r30);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.form.managerId, $event) || (ctx_r1.form.managerId = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(52, "option", 12);
    \u0275\u0275text(53, "No manager");
    \u0275\u0275elementEnd();
    \u0275\u0275template(54, EmployeesComponent_div_21_option_54_Template, 2, 2, "option", 13);
    \u0275\u0275elementEnd();
    \u0275\u0275template(55, EmployeesComponent_div_21_p_55_Template, 2, 1, "p", 100);
    \u0275\u0275elementEnd();
    \u0275\u0275template(56, EmployeesComponent_div_21_p_56_Template, 2, 1, "p", 105);
    \u0275\u0275elementStart(57, "div", 106)(58, "button", 107);
    \u0275\u0275listener("click", function EmployeesComponent_div_21_Template_button_click_58_listener() {
      \u0275\u0275restoreView(_r30);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.adding = false;
      ctx_r1.fe = {};
      return \u0275\u0275resetView(ctx_r1.error = "");
    });
    \u0275\u0275text(59, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(60, "button", 108);
    \u0275\u0275text(61, "Add employee");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(12);
    \u0275\u0275classProp("border-rose", ctx_r1.fe["name"]);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.name);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.fe["name"]);
    \u0275\u0275advance(5);
    \u0275\u0275classProp("border-rose", ctx_r1.fe["email"]);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.email);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.fe["email"]);
    \u0275\u0275advance(5);
    \u0275\u0275classProp("border-rose", ctx_r1.fe["password"]);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.password);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.fe["password"]);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.roleId);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.roles);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.fe["roleId"]);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.title);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.fe["title"]);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.dept);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.deptNames);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.deptNames.length);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.fe["dept"]);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.joinDate);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.fe["joinDate"]);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.form.managerId);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.managers);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.fe["managerId"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.error);
  }
}
function EmployeesComponent_div_22_p_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 53);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.error);
  }
}
function EmployeesComponent_div_22_div_11_tr_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 122)(1, "td", 123);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 124);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 125);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const r_r35 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Row ", r_r35.line, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(r_r35.d["name"]);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(r_r35.d["email"]);
    \u0275\u0275advance();
    \u0275\u0275classProp("text-rose", r_r35.errors.length);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(r_r35.errors.length ? r_r35.errors.join(" ") : "OK");
  }
}
function EmployeesComponent_div_22_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 118)(1, "p", 119);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "table", 120)(4, "tbody");
    \u0275\u0275template(5, EmployeesComponent_div_22_div_11_tr_5_Template, 9, 6, "tr", 121);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", ctx_r1.validRows.length, " ready, ", ctx_r1.csvRows.length - ctx_r1.validRows.length, " with problems");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.csvRows);
  }
}
function EmployeesComponent_div_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r34 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 95)(1, "section", 113)(2, "h2", 40);
    \u0275\u0275text(3, "Import employees from CSV");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 78);
    \u0275\u0275text(5, "Columns: name, email, password, role, title, dept, joinDate (YYYY-MM-DD), managerEmail. Managers must appear before their reports.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 114)(7, "button", 22);
    \u0275\u0275listener("click", function EmployeesComponent_div_22_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r34);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.template());
    });
    \u0275\u0275text(8, "Download template");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "input", 115);
    \u0275\u0275listener("change", function EmployeesComponent_div_22_Template_input_change_9_listener($event) {
      \u0275\u0275restoreView(_r34);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onFile($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(10, EmployeesComponent_div_22_p_10_Template, 2, 1, "p", 45)(11, EmployeesComponent_div_22_div_11_Template, 6, 3, "div", 116);
    \u0275\u0275elementStart(12, "div", 117)(13, "button", 22);
    \u0275\u0275listener("click", function EmployeesComponent_div_22_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r34);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.importOpen = false);
    });
    \u0275\u0275text(14, "Close");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "button", 90);
    \u0275\u0275listener("click", function EmployeesComponent_div_22_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r34);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.confirmImport());
    });
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(10);
    \u0275\u0275property("ngIf", ctx_r1.error);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.csvRows.length);
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", !ctx_r1.validRows.length);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Import ", ctx_r1.validRows.length, " employees");
  }
}
function EmployeesComponent_option_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "option", 27);
  }
  if (rf & 2) {
    const d_r36 = ctx.$implicit;
    \u0275\u0275property("value", d_r36);
  }
}
function EmployeesComponent_option_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "option", 27);
  }
  if (rf & 2) {
    const d_r37 = ctx.$implicit;
    \u0275\u0275property("value", d_r37);
  }
}
var blank = () => ({ name: "", email: "", password: "", roleId: "employee", title: "", dept: "", joinDate: "", managerId: "" });
var EmployeesComponent = class _EmployeesComponent {
  constructor() {
    this.auth = inject(AuthService);
    this.tenant = inject(TenantService);
    this.leave = inject(LeaveService);
    this.toast = inject(ToastService);
    this.assets = inject(AssetService);
    this.org = inject(OrgService);
    this.fe = {};
    this.statuses = ["All", "Onboarding", "Probation", "Active", "Disabled"];
    this.checklist = ["Upload ID and address proof", "Sign offer letter", "Bank and PF details", "Laptop and access card", "Policy acknowledgement"];
    this.q = "";
    this.status = "All";
    this.dept = "";
    this.adding = false;
    this.form = blank();
    this.error = "";
    this.saved = "";
    this.id = "";
    this.tab = "Profile";
    this.edit = {};
    this.confirming = false;
    this.deptNames = this.org.depts().map((d) => d.name);
    this.desigs = this.org.desigs();
    this.exitTasks = ["Return laptop and assets", "Revoke system access", "Exit interview", "Manager clearance", "Final settlement approved"];
    this.exitReasons = ["Resignation", "Termination", "Retirement", "End of contract"];
    this.xf = { reason: "Resignation", lastDay: "" };
    this.importOpen = false;
    this.csvText = "";
    this.csvRows = [];
    this.cols = ["name", "email", "password", "role", "title", "dept", "joinDate", "managerEmail"];
  }
  get people() {
    return this.tenant.users(this.auth.companyId).filter((u) => this.auth.can("employees.all") || u.managerId === this.auth.currentUser?.id);
  }
  get list() {
    return this.people.filter((u) => (this.status === "All" || this.state(u) === this.status) && (!this.dept || u.dept === this.dept) && [u.name, u.email, u.title].join(" ").toLowerCase().includes(this.q.toLowerCase()));
  }
  get depts() {
    return [...new Set(this.people.map((u) => u.dept).filter(Boolean))];
  }
  get selected() {
    return this.people.find((u) => u.id === this.id);
  }
  get managers() {
    return this.tenant.users(this.auth.companyId).filter((u) => u.active);
  }
  get roles() {
    return this.tenant.roles(this.auth.companyId).filter((r) => r.id !== "super" && this.auth.covers(r.permissions));
  }
  get canAdd() {
    return this.auth.can("users") && this.auth.can("employees.manage");
  }
  state(u) {
    return u.status === "Exited" ? "Exited" : u.active ? u.status || "Active" : "Disabled";
  }
  startExit(u) {
    if (!this.xf.lastDay) {
      this.error = "Choose the last working day.";
      this.toast.err(this.error);
      return;
    }
    if (this.xf.lastDay < (/* @__PURE__ */ new Date()).toLocaleDateString("en-CA")) {
      this.error = "The last working day cannot be in the past.";
      this.toast.err(this.error);
      return;
    }
    this.run(() => this.tenant.updateEmployee(u.id, { exit: { reason: this.xf.reason, lastDay: this.xf.lastDay, tasks: this.exitTasks.map(() => false) } }), "Offboarding started.");
  }
  toggleExit(u, i) {
    const t = this.exitTasks.map((_, n) => n === i ? !u.exit?.tasks[n] : !!u.exit?.tasks[n]);
    this.run(() => this.tenant.updateEmployee(u.id, { exit: __spreadProps(__spreadValues({}, u.exit), { tasks: t }) }), "Checklist updated.");
  }
  cancelExit(u) {
    this.run(() => this.tenant.updateEmployee(u.id, { exit: void 0 }), "Offboarding cancelled.");
  }
  finishExit(u) {
    this.run(() => __async(this, null, function* () {
      if (!u.exit || u.exit.tasks.some((t) => !t))
        throw new Error("Complete every checklist item first.");
      if (u.exit.lastDay > (/* @__PURE__ */ new Date()).toLocaleDateString("en-CA"))
        throw new Error(`The last working day is ${u.exit.lastDay}. You can complete the exit on or after that date.`);
      if (this.assets.assignedTo(u.id))
        throw new Error("This person still holds company assets. Mark them returned in Assets.");
      yield this.tenant.updateEmployee(u.id, { status: "Exited" });
      yield this.tenant.updateUser(u, { active: false });
    }), "Exit completed. The login is disabled.");
  }
  template() {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([this.cols.join(",") + "\r\nAsha Rao,asha@example.com,Welcome@123,Employee,Developer,Engineering,2027-01-05,manager@acme.com"], { type: "text/csv" }));
    a.download = "employee-import-template.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  }
  onFile(e) {
    const f = e.target.files?.[0];
    if (!f)
      return;
    const r = new FileReader();
    r.onload = () => {
      this.csvText = String(r.result);
      this.parse();
    };
    r.readAsText(f);
  }
  parseCsv(t) {
    const out = [];
    let row = [], cur = "", q = false;
    for (let i = 0; i < t.length; i++) {
      const c = t[i];
      if (q) {
        if (c === '"' && t[i + 1] === '"') {
          cur += '"';
          i++;
        } else if (c === '"')
          q = false;
        else
          cur += c;
      } else if (c === '"')
        q = true;
      else if (c === ",") {
        row.push(cur);
        cur = "";
      } else if (c === "\n" || c === "\r") {
        if (c === "\r" && t[i + 1] === "\n")
          i++;
        row.push(cur);
        cur = "";
        if (row.some((x) => x.trim()))
          out.push(row);
        row = [];
      } else
        cur += c;
    }
    row.push(cur);
    if (row.some((x) => x.trim()))
      out.push(row);
    return out;
  }
  parse() {
    this.csvRows = [];
    const t = this.parseCsv(this.csvText.replace(/^\uFEFF/, ""));
    if (t.length < 2) {
      this.error = "The file needs a header row and at least one employee.";
      return;
    }
    this.error = "";
    const head = t[0].map((h) => h.trim()), seen = new Set(this.tenant.users(this.auth.companyId).map((u) => u.email)), known = new Set(seen);
    this.csvRows = t.slice(1, 501).map((r, i) => {
      const d = {};
      this.cols.forEach((c) => d[c] = (r[head.indexOf(c)] ?? "").trim());
      const e = [];
      if (!d["name"])
        e.push("Name is required.");
      const em = d["email"].toLowerCase();
      if (!/^\S+@\S+\.\S+$/.test(em))
        e.push("Valid email required.");
      else if (seen.has(em))
        e.push("Email already exists or repeats in the file.");
      if (d["password"].length < 8)
        e.push("Password needs 8+ characters.");
      if (d["role"] && !this.roles.some((x) => x.name.toLowerCase() === d["role"].toLowerCase()))
        e.push(`Unknown or not allowed role "${d["role"]}".`);
      if (d["joinDate"] && !/^\d{4}-\d{2}-\d{2}$/.test(d["joinDate"]))
        e.push("Joining date must be YYYY-MM-DD.");
      if (d["managerEmail"] && !known.has(d["managerEmail"].toLowerCase()))
        e.push("Manager email not found (list managers first).");
      if (!e.length) {
        seen.add(em);
        known.add(em);
      }
      return { line: i + 2, d, errors: e };
    });
  }
  get validRows() {
    return this.csvRows.filter((r) => !r.errors.length);
  }
  confirmImport() {
    return __async(this, null, function* () {
      let n = 0;
      for (const r of this.validRows) {
        try {
          const role = this.roles.find((x) => x.name.toLowerCase() === (r.d["role"] || "Employee").toLowerCase())?.id ?? "employee";
          const boss = this.tenant.users(this.auth.companyId).find((u) => u.email === r.d["managerEmail"].toLowerCase())?.id;
          yield this.tenant.addUser(this.auth.companyId, { name: r.d["name"], email: r.d["email"], password: r.d["password"], roleId: role, title: r.d["title"], dept: r.d["dept"], joinDate: r.d["joinDate"], managerId: boss });
          n++;
        } catch (e) {
          r.errors.push(e.message);
        }
      }
      this.toast.ok(`${n} employee${n === 1 ? "" : "s"} imported.`);
      if (!this.csvRows.some((r) => r.errors.length)) {
        this.importOpen = false;
        this.csvText = "";
        this.csvRows = [];
      }
    });
  }
  count(s) {
    return this.people.filter((u) => this.state(u) === s).length;
  }
  name(id) {
    return this.tenant.user(id ?? "")?.name ?? "No manager";
  }
  editable(u) {
    return this.auth.can("employees.manage") && this.auth.covers(this.tenant.role(u.roleId)?.permissions);
  }
  other(u) {
    return u.id !== this.auth.currentUser?.id;
  }
  progress(u) {
    return Math.round(this.checklist.filter((_, i) => u.tasks?.[i]).length / this.checklist.length * 100);
  }
  pending(u) {
    return this.leave.queue().filter((l) => l.userId === u.id && l.status === "Pending").length;
  }
  open(u) {
    this.id = u.id;
    this.tab = "Profile";
    this.edit = __spreadValues({}, u);
    this.error = this.saved = "";
    this.confirming = false;
  }
  run(action, message) {
    return __async(this, null, function* () {
      this.error = this.saved = "";
      try {
        yield action();
        this.saved = message;
        this.toast.ok(message);
      } catch (e) {
        this.error = e.message;
        this.toast.err(e.message);
      }
    });
  }
  saveProfile() {
    const { name, title, dept, phone, joinDate, managerId } = this.edit;
    this.run(() => this.tenant.updateEmployee(this.id, { name: name?.trim(), title, dept: dept?.trim(), phone, joinDate, managerId }), "Profile saved.");
  }
  toggleTask(u, i) {
    const tasks = this.checklist.map((_, n) => n === i ? !u.tasks?.[n] : !!u.tasks?.[n]);
    this.run(() => this.tenant.updateEmployee(u.id, { tasks }), "Checklist updated.");
  }
  advance(u) {
    const next = this.state(u) === "Onboarding" ? "Probation" : "Active";
    this.run(() => this.tenant.updateEmployee(u.id, { status: next }), `Moved to ${next}.`);
  }
  toggleActive(u) {
    this.confirming = false;
    this.run(() => this.tenant.updateUser(u, { active: !u.active }), u.active ? "Account disabled." : "Account enabled.");
  }
  add() {
    return __async(this, null, function* () {
      this.error = "";
      this.fe = {};
      const f = this.form;
      if (!f.name.trim())
        this.fe["name"] = "Enter the employee\u2019s full name.";
      if (!f.email.trim())
        this.fe["email"] = "Enter a work email.";
      else if (!/^\S+@\S+\.\S+$/.test(f.email.trim()))
        this.fe["email"] = "Enter a valid email, like name@company.com.";
      if (!f.password)
        this.fe["password"] = "Set a temporary password.";
      else if (f.password.length < 8)
        this.fe["password"] = "Use at least 8 characters.";
      if (!this.roles.some((r) => r.id === f.roleId))
        this.fe["roleId"] = "Choose a role.";
      if (Object.keys(this.fe).length) {
        this.error = "Please fix the highlighted fields.";
        return;
      }
      try {
        yield this.tenant.addUser(this.auth.companyId, f);
        this.adding = false;
        this.form = blank();
        this.status = "Onboarding";
        this.toast.ok(`${f.name.trim()} was added. Complete their onboarding next.`);
      } catch (e) {
        if (/email/i.test(e.message))
          this.fe["email"] = e.message;
        else
          this.error = e.message;
        this.toast.err(e.message);
      }
    });
  }
  static {
    this.\u0275fac = function EmployeesComponent_Factory(t) {
      return new (t || _EmployeesComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _EmployeesComponent, selectors: [["app-employees"]], decls: 27, vars: 13, consts: [["noExit", ""], [1, "mx-auto", "space-y-5"], [1, "flex", "flex-col", "gap-3", "sm:flex-row", "sm:items-end", "sm:justify-between"], [1, "text-xs", "font-bold", "uppercase", "tracking-[0.18em]", "text-brand"], [1, "mt-1", "font-display", "text-3xl", "font-extrabold"], ["class", "flex gap-2", 4, "ngIf"], [1, "grid", "grid-cols-2", "gap-3", "lg:grid-cols-4"], ["class", "rounded-[24px] p-5 text-left", 3, "ngClass", "ring-4", "click", 4, "ngFor", "ngForOf"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-4", "shadow-[0_16px_40px_rgba(23,19,46,.05)]", "sm:p-6"], [1, "flex", "flex-col", "gap-3", "sm:flex-row"], ["placeholder", "Search name, email or job title", 1, "input", "sm:max-w-xs", 3, "ngModelChange", "ngModel"], ["aria-label", "Department", 1, "input", "sm:max-w-52", 3, "ngModelChange", "ngModel"], ["value", ""], [3, "value", 4, "ngFor", "ngForOf"], [1, "mt-4", "space-y-2"], ["class", "flex w-full items-center gap-3 rounded-2xl border border-ink/5 p-3 text-left hover:bg-brand-soft/20", 3, "click", 4, "ngFor", "ngForOf"], ["class", "py-10 text-center text-sm text-ink/50", 4, "ngIf"], ["class", "fixed inset-0 z-50 flex justify-end bg-ink/60 backdrop-blur-sm", 3, "click", 4, "ngIf"], ["class", "fixed inset-0 z-50 grid place-items-center bg-ink/60 p-4 backdrop-blur-md", 4, "ngIf"], ["id", "deptList"], ["id", "titleList"], [1, "flex", "gap-2"], [1, "btn-ghost", 3, "click"], [1, "btn-brand", 3, "click"], [1, "rounded-[24px]", "p-5", "text-left", 3, "click", "ngClass"], [1, "text-sm", "font-bold", "opacity-70"], [1, "mt-2", "block", "font-display", "text-3xl", "font-extrabold"], [3, "value"], [1, "flex", "w-full", "items-center", "gap-3", "rounded-2xl", "border", "border-ink/5", "p-3", "text-left", "hover:bg-brand-soft/20", 3, "click"], [1, "grid", "h-11", "w-11", "shrink-0", "place-items-center", "rounded-2xl", "bg-brand-soft", "font-bold", "text-brand"], [1, "min-w-0", "flex-1"], [1, "block", "truncate"], [1, "block", "truncate", "text-xs", "text-ink/55"], [1, "hidden", "text-xs", "text-ink/50", "md:block"], [1, "rounded-full", "bg-paper", "px-3", "py-1", "text-xs", "font-bold"], [1, "py-10", "text-center", "text-sm", "text-ink/50"], [1, "fixed", "inset-0", "z-50", "flex", "justify-end", "bg-ink/60", "backdrop-blur-sm", 3, "click"], [1, "h-full", "w-full", "max-w-lg", "space-y-4", "overflow-y-auto", "bg-white", "p-6", 3, "click"], [1, "flex", "items-start", "gap-3"], [1, "flex-1"], [1, "font-display", "text-2xl", "font-extrabold"], [1, "text-sm", "text-ink/55"], ["class", "rounded-xl bg-sun/30 px-3 py-2 text-sm font-bold", 4, "ngIf"], [1, "flex", "w-fit", "gap-1", "rounded-xl", "bg-paper", "p-1", "text-sm", "font-bold"], ["class", "rounded-lg px-4 py-1.5", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], ["class", "rounded-xl bg-rose/10 px-3 py-2 text-sm font-bold text-rose", "role", "alert", 4, "ngIf"], ["class", "rounded-xl bg-mint/20 px-3 py-2 text-sm font-bold", "role", "status", 4, "ngIf"], [3, "ngSubmit", 4, "ngIf"], ["class", "space-y-2", 4, "ngIf"], ["class", "space-y-3", 4, "ngIf"], ["class", "flex flex-wrap gap-2 border-t border-ink/10 pt-4", 4, "ngIf"], [1, "rounded-xl", "bg-sun/30", "px-3", "py-2", "text-sm", "font-bold"], [1, "rounded-lg", "px-4", "py-1.5", 3, "click", "ngClass"], ["role", "alert", 1, "rounded-xl", "bg-rose/10", "px-3", "py-2", "text-sm", "font-bold", "text-rose"], ["role", "status", 1, "rounded-xl", "bg-mint/20", "px-3", "py-2", "text-sm", "font-bold"], [3, "ngSubmit"], [1, "grid", "gap-3", "sm:grid-cols-2", 3, "disabled"], [1, "text-sm", "font-bold"], ["name", "name", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], ["name", "title", "list", "titleList", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], ["name", "dept", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], [3, "value", 4, "ngIf"], ["name", "phone", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], ["type", "date", "name", "joinDate", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], ["name", "managerId", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], [4, "ngFor", "ngForOf"], ["class", "btn-brand mt-4", 4, "ngIf"], [1, "btn-brand", "mt-4"], [1, "space-y-2"], [1, "h-2.5", "rounded-full", "bg-paper"], [1, "h-full", "rounded-full", "bg-mint"], [1, "text-xs", "text-ink/60"], ["class", "flex items-center gap-3 rounded-xl bg-paper p-3 text-sm", 4, "ngFor", "ngForOf"], [1, "flex", "items-center", "gap-3", "rounded-xl", "bg-paper", "p-3", "text-sm"], ["type", "checkbox", 1, "h-4", "w-4", "accent-brand", 3, "change", "checked", "disabled"], [1, "space-y-3"], [4, "ngIf", "ngIfElse"], [1, "rounded-xl", "bg-sun/25", "px-3", "py-2", "text-sm", "font-bold"], [1, "text-sm", "text-ink/60"], ["class", "grid gap-3 sm:grid-cols-2", 4, "ngIf"], [1, "grid", "gap-3", "sm:grid-cols-2"], ["name", "xr", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], ["aria-hidden", "true", 1, "text-rose"], ["type", "date", "name", "xd", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], [1, "btn-brand", "w-fit", 3, "click"], [1, "flex", "flex-wrap", "gap-2", "border-t", "border-ink/10", "pt-4"], ["class", "btn-brand disabled:opacity-40", 3, "disabled", "click", 4, "ngIf"], ["class", "btn-brand", 3, "click", 4, "ngIf"], [4, "ngIf"], ["class", "w-full text-xs text-ink/50", 4, "ngIf"], [1, "btn-brand", "disabled:opacity-40", 3, "click", "disabled"], ["class", "btn-ghost", 3, "click", 4, "ngIf"], ["class", "btn bg-rose text-white", 3, "click", 4, "ngIf"], [1, "btn", "bg-rose", "text-white", 3, "click"], [1, "w-full", "text-xs", "text-ink/50"], [1, "fixed", "inset-0", "z-50", "grid", "place-items-center", "bg-ink/60", "p-4", "backdrop-blur-md"], [1, "grid", "max-h-[90dvh]", "w-full", "max-w-xl", "gap-3", "overflow-y-auto", "rounded-[28px]", "bg-white", "p-6", "sm:grid-cols-2", 3, "ngSubmit"], [1, "font-display", "text-2xl", "font-extrabold", "sm:col-span-2"], [1, "text-xs", "text-ink/50", "sm:col-span-2"], [1, "text-rose"], ["class", "mt-1 text-xs font-bold text-rose", "role", "alert", 4, "ngIf"], ["type", "email", "name", "email", "autocomplete", "off", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], ["type", "password", "name", "password", "autocomplete", "new-password", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], ["name", "roleId", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], ["class", "mt-1 block text-xs font-normal text-ink/50", 4, "ngIf"], ["class", "rounded-xl bg-rose/10 px-3 py-2 text-sm font-bold text-rose sm:col-span-2", "role", "alert", 4, "ngIf"], [1, "flex", "justify-end", "gap-2", "sm:col-span-2"], ["type", "button", 1, "btn-ghost", 3, "click"], [1, "btn-brand"], ["role", "alert", 1, "mt-1", "text-xs", "font-bold", "text-rose"], [1, "mt-1", "block", "text-xs", "font-normal", "text-ink/50"], ["routerLink", "/organization", 1, "font-bold", "text-brand", "underline"], ["role", "alert", 1, "rounded-xl", "bg-rose/10", "px-3", "py-2", "text-sm", "font-bold", "text-rose", "sm:col-span-2"], [1, "max-h-[90dvh]", "w-full", "max-w-3xl", "space-y-3", "overflow-y-auto", "rounded-[28px]", "bg-white", "p-6"], [1, "flex", "flex-wrap", "items-center", "gap-2"], ["type", "file", "accept", ".csv,text/csv", "aria-label", "Choose CSV file", 1, "text-sm", 3, "change"], ["class", "overflow-x-auto rounded-2xl bg-paper p-3 text-xs", 4, "ngIf"], [1, "flex", "justify-end", "gap-2"], [1, "overflow-x-auto", "rounded-2xl", "bg-paper", "p-3", "text-xs"], [1, "mb-2", "font-bold"], [1, "w-full", "min-w-[520px]", "text-left"], ["class", "border-t border-ink/5", 4, "ngFor", "ngForOf"], [1, "border-t", "border-ink/5"], [1, "py-1.5", "pr-2"], [1, "pr-2", "font-bold"], [1, "pr-2"]], template: function EmployeesComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "div")(3, "p", 3);
        \u0275\u0275text(4, "People");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "h1", 4);
        \u0275\u0275text(6);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(7, EmployeesComponent_div_7_Template, 5, 0, "div", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "div", 6);
        \u0275\u0275template(9, EmployeesComponent_button_9_Template, 5, 6, "button", 7);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "section", 8)(11, "div", 9)(12, "input", 10);
        \u0275\u0275twoWayListener("ngModelChange", function EmployeesComponent_Template_input_ngModelChange_12_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.q, $event) || (ctx.q = $event);
          return $event;
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "select", 11);
        \u0275\u0275twoWayListener("ngModelChange", function EmployeesComponent_Template_select_ngModelChange_13_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.dept, $event) || (ctx.dept = $event);
          return $event;
        });
        \u0275\u0275elementStart(14, "option", 12);
        \u0275\u0275text(15, "All departments");
        \u0275\u0275elementEnd();
        \u0275\u0275template(16, EmployeesComponent_option_16_Template, 2, 2, "option", 13);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(17, "div", 14);
        \u0275\u0275template(18, EmployeesComponent_button_18_Template, 12, 6, "button", 15)(19, EmployeesComponent_p_19_Template, 2, 0, "p", 16);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(20, EmployeesComponent_div_20_Template, 19, 13, "div", 17)(21, EmployeesComponent_div_21_Template, 62, 27, "div", 18)(22, EmployeesComponent_div_22_Template, 17, 4, "div", 18);
        \u0275\u0275elementStart(23, "datalist", 19);
        \u0275\u0275template(24, EmployeesComponent_option_24_Template, 1, 1, "option", 13);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(25, "datalist", 20);
        \u0275\u0275template(26, EmployeesComponent_option_26_Template, 1, 1, "option", 13);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate(ctx.auth.can("employees.all") ? "Employees" : "My team");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.canAdd);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngForOf", ctx.statuses.slice(1));
        \u0275\u0275advance(3);
        \u0275\u0275twoWayProperty("ngModel", ctx.q);
        \u0275\u0275advance();
        \u0275\u0275twoWayProperty("ngModel", ctx.dept);
        \u0275\u0275advance(3);
        \u0275\u0275property("ngForOf", ctx.depts);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngForOf", ctx.list);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.list.length);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.selected);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.adding);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.importOpen);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngForOf", ctx.deptNames);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngForOf", ctx.desigs);
      }
    }, dependencies: [NgClass, NgForOf, NgIf, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, NgModel, NgForm, RouterLink, DatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(EmployeesComponent, { className: "EmployeesComponent", filePath: "src\\app\\employees\\employees.component.ts", lineNumber: 13 });
})();

// src/app/employees/employees-routing.module.ts
var routes = [{ path: "", component: EmployeesComponent }];
var EmployeesRoutingModule = class _EmployeesRoutingModule {
  static {
    this.\u0275fac = function EmployeesRoutingModule_Factory(t) {
      return new (t || _EmployeesRoutingModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _EmployeesRoutingModule });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
  }
};

// src/app/employees/employees.module.ts
var EmployeesModule = class _EmployeesModule {
  static {
    this.\u0275fac = function EmployeesModule_Factory(t) {
      return new (t || _EmployeesModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _EmployeesModule });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [CommonModule, FormsModule, EmployeesRoutingModule] });
  }
};
export {
  EmployeesModule
};
//# sourceMappingURL=chunk-JIF4WMBI.js.map
