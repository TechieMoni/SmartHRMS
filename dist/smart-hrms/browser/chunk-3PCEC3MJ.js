import {
  DefaultValueAccessor,
  FormsModule,
  MaxLengthValidator,
  NgControlStatus,
  NgModel
} from "./chunk-FS3PD3K5.js";
import {
  RouterModule
} from "./chunk-WUANADL7.js";
import {
  AttendanceService,
  AuthService,
  CommonModule,
  LeaveService,
  NgClass,
  NgForOf,
  NgIf,
  TenantService,
  inject,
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
  ɵɵpureFunction0,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-MGKAZ666.js";
import {
  __async,
  __spreadValues
} from "./chunk-67KAOBVB.js";

// src/app/profile/profile.component.ts
var _c0 = () => ["Overview", "Payslips", "Activity", "Security"];
function ProfileComponent_button_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 38);
    \u0275\u0275listener("click", function ProfileComponent_button_21_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.startEdit());
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 39);
    \u0275\u0275element(2, "path", 40);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, "Edit profile");
    \u0275\u0275elementEnd();
  }
}
function ProfileComponent_div_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.error);
  }
}
function ProfileComponent_div_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.success);
  }
}
function ProfileComponent_button_27__svg_circle_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "circle", 48);
  }
}
function ProfileComponent_button_27__svg_path_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "path", 49);
  }
}
function ProfileComponent_button_27__svg_path_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "path", 50);
  }
}
function ProfileComponent_button_27__svg_path_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "path", 51);
  }
}
function ProfileComponent_button_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 43);
    \u0275\u0275listener("click", function ProfileComponent_button_27_Template_button_click_0_listener() {
      const t_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.tab = t_r4);
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 27);
    \u0275\u0275template(2, ProfileComponent_button_27__svg_circle_2_Template, 1, 0, "circle", 44)(3, ProfileComponent_button_27__svg_path_3_Template, 1, 0, "path", 45)(4, ProfileComponent_button_27__svg_path_4_Template, 1, 0, "path", 46)(5, ProfileComponent_button_27__svg_path_5_Template, 1, 0, "path", 47);
    \u0275\u0275elementEnd();
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r1.tab === t_r4 ? "bg-brand text-white shadow-sm" : "text-ink/55 hover:bg-paper");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", t_r4 === "Overview");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", t_r4 === "Overview");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", t_r4 === "Payslips");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", t_r4 === "Activity");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r4);
  }
}
function ProfileComponent_section_52_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "div", 54)(2, "div")(3, "p", 23);
    \u0275\u0275text(4, "Personal information");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h2", 55);
    \u0275\u0275text(6, "Profile overview");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "span", 56);
    \u0275\u0275text(8, "Verified");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 57)(10, "div", 58)(11, "p", 59);
    \u0275\u0275text(12, "Employee ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "p", 60);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 58)(16, "p", 59);
    \u0275\u0275text(17, "Department");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "p", 60);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 58)(21, "p", 59);
    \u0275\u0275text(22, "Reporting manager");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "p", 60);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 58)(26, "p", 59);
    \u0275\u0275text(27, "Date of joining");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "p", 60);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "div", 58)(31, "p", 59);
    \u0275\u0275text(32, "Location");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "p", 60);
    \u0275\u0275text(34);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(35, "div", 58)(36, "p", 59);
    \u0275\u0275text(37, "Role");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "p", 60);
    \u0275\u0275text(39);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(40, "div", 61)(41, "p", 59);
    \u0275\u0275text(42, "About");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "p", 62);
    \u0275\u0275text(44);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(14);
    \u0275\u0275textInterpolate(ctx_r1.profile.employeeId);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.profile.department);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.profile.manager);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.profile.joined);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.profile.location);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.profile.role);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.profile.bio);
  }
}
function ProfileComponent_section_52_div_2_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 77);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.error);
  }
}
function ProfileComponent_section_52_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "div", 54)(2, "div")(3, "p", 23);
    \u0275\u0275text(4, "Edit details");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h2", 55);
    \u0275\u0275text(6, "Update profile");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(7, ProfileComponent_section_52_div_2_div_7_Template, 2, 1, "div", 63);
    \u0275\u0275elementStart(8, "div", 64)(9, "label", 65);
    \u0275\u0275text(10, "Full name");
    \u0275\u0275elementStart(11, "input", 66);
    \u0275\u0275twoWayListener("ngModelChange", function ProfileComponent_section_52_div_2_Template_input_ngModelChange_11_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.editProfile.name, $event) || (ctx_r1.editProfile.name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "label", 65);
    \u0275\u0275text(13, "Role");
    \u0275\u0275elementStart(14, "input", 67);
    \u0275\u0275twoWayListener("ngModelChange", function ProfileComponent_section_52_div_2_Template_input_ngModelChange_14_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.editProfile.role, $event) || (ctx_r1.editProfile.role = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "label", 65);
    \u0275\u0275text(16, "Department");
    \u0275\u0275elementStart(17, "input", 68);
    \u0275\u0275twoWayListener("ngModelChange", function ProfileComponent_section_52_div_2_Template_input_ngModelChange_17_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.editProfile.department, $event) || (ctx_r1.editProfile.department = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "label", 65);
    \u0275\u0275text(19, "Location");
    \u0275\u0275elementStart(20, "input", 69);
    \u0275\u0275twoWayListener("ngModelChange", function ProfileComponent_section_52_div_2_Template_input_ngModelChange_20_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.editProfile.location, $event) || (ctx_r1.editProfile.location = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "label", 65);
    \u0275\u0275text(22, "Work email");
    \u0275\u0275elementStart(23, "input", 70);
    \u0275\u0275twoWayListener("ngModelChange", function ProfileComponent_section_52_div_2_Template_input_ngModelChange_23_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.editProfile.email, $event) || (ctx_r1.editProfile.email = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "label", 65);
    \u0275\u0275text(25, "Phone");
    \u0275\u0275elementStart(26, "input", 71);
    \u0275\u0275twoWayListener("ngModelChange", function ProfileComponent_section_52_div_2_Template_input_ngModelChange_26_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.editProfile.phone, $event) || (ctx_r1.editProfile.phone = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "label", 72);
    \u0275\u0275text(28, "About");
    \u0275\u0275elementStart(29, "textarea", 73);
    \u0275\u0275twoWayListener("ngModelChange", function ProfileComponent_section_52_div_2_Template_textarea_ngModelChange_29_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.editProfile.bio, $event) || (ctx_r1.editProfile.bio = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(30, "div", 74)(31, "button", 75);
    \u0275\u0275listener("click", function ProfileComponent_section_52_div_2_Template_button_click_31_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.cancelEdit());
    });
    \u0275\u0275text(32, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "button", 76);
    \u0275\u0275listener("click", function ProfileComponent_section_52_div_2_Template_button_click_33_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.saveEdit());
    });
    \u0275\u0275text(34, "Save changes");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(7);
    \u0275\u0275property("ngIf", ctx_r1.error);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.editProfile.name);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.editProfile.role);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.editProfile.department);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.editProfile.location);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.editProfile.email);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.editProfile.phone);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.editProfile.bio);
  }
}
function ProfileComponent_section_52_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 52);
    \u0275\u0275template(1, ProfileComponent_section_52_div_1_Template, 45, 7, "div", 53)(2, ProfileComponent_section_52_div_2_Template, 35, 8, "div", 53);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.editing);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.editing);
  }
}
function ProfileComponent_section_53_article_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 80)(1, "span", 81);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(2, "svg", 82);
    \u0275\u0275element(3, "path", 50);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(4, "div", 8)(5, "p", 83);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 84);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 85)(10, "p", 86);
    \u0275\u0275text(11, "Net pay");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "p", 87);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "button", 88);
    \u0275\u0275listener("click", function ProfileComponent_section_53_article_7_Template_button_click_14_listener() {
      const payslip_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.downloadPayslip(payslip_r7));
    });
    \u0275\u0275text(15, "Download");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const payslip_r7 = ctx.$implicit;
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(payslip_r7.month);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("Gross ", payslip_r7.gross, " \xB7 Deductions ", payslip_r7.deductions, "");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(payslip_r7.net);
  }
}
function ProfileComponent_section_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 52)(1, "div")(2, "p", 23);
    \u0275\u0275text(3, "Salary documents");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "h2", 55);
    \u0275\u0275text(5, "Payslips");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 78);
    \u0275\u0275template(7, ProfileComponent_section_53_article_7_Template, 16, 4, "article", 79);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275property("ngForOf", ctx_r1.payslips);
  }
}
function ProfileComponent_section_54_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 52)(1, "h2", 87);
    \u0275\u0275text(2, "Payslips");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 89);
    \u0275\u0275text(4, "No payslips yet. They appear here once payroll is run for your company.");
    \u0275\u0275elementEnd()();
  }
}
function ProfileComponent_section_55_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 52)(1, "p", 23);
    \u0275\u0275text(2, "Security");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2", 55);
    \u0275\u0275text(4, "Change password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 90)(6, "label", 65);
    \u0275\u0275text(7, "Current password");
    \u0275\u0275elementStart(8, "input", 91);
    \u0275\u0275twoWayListener("ngModelChange", function ProfileComponent_section_55_Template_input_ngModelChange_8_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.pw.current, $event) || (ctx_r1.pw.current = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "label", 65);
    \u0275\u0275text(10, "New password");
    \u0275\u0275elementStart(11, "input", 92);
    \u0275\u0275twoWayListener("ngModelChange", function ProfileComponent_section_55_Template_input_ngModelChange_11_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.pw.next, $event) || (ctx_r1.pw.next = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "label", 65);
    \u0275\u0275text(13, "Confirm new password");
    \u0275\u0275elementStart(14, "input", 93);
    \u0275\u0275twoWayListener("ngModelChange", function ProfileComponent_section_55_Template_input_ngModelChange_14_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.pw.confirm, $event) || (ctx_r1.pw.confirm = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "button", 94);
    \u0275\u0275listener("click", function ProfileComponent_section_55_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.changePassword());
    });
    \u0275\u0275text(16, "Update password");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.pw.current);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.pw.next);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.pw.confirm);
  }
}
function ProfileComponent_section_56_article_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 96)(1, "span", 97);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(2, "svg", 98);
    \u0275\u0275element(3, "path", 99);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(4, "div", 8)(5, "p", 100);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 101);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "span", 59);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r9 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", item_r9.tone);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(item_r9.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r9.detail);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r9.date);
  }
}
function ProfileComponent_section_56_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 52)(1, "div")(2, "p", 23);
    \u0275\u0275text(3, "Recent history");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "h2", 55);
    \u0275\u0275text(5, "Profile activity");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 78);
    \u0275\u0275template(7, ProfileComponent_section_56_article_7_Template, 11, 4, "article", 95);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275property("ngForOf", ctx_r1.activity);
  }
}
var ProfileComponent = class _ProfileComponent {
  constructor() {
    this.auth = inject(AuthService);
    this.tenant = inject(TenantService);
    this.att = inject(AttendanceService);
    this.leave = inject(LeaveService);
    this.tab = "Overview";
    this.editing = false;
    this.error = "";
    this.success = "";
    this.pw = { current: "", next: "", confirm: "" };
    this.profile = this.load();
    this.editProfile = __spreadValues({}, this.profile);
    this.payslips = [];
    this.activity = this.buildActivity();
  }
  load() {
    const id = this.auth.currentUser.id, u = this.tenant.user(id);
    const all = this.tenant.users(this.auth.companyId);
    const joined = u.joinDate ? (/* @__PURE__ */ new Date(u.joinDate + "T00:00")).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "Not set";
    return {
      name: u.name,
      role: u.title || this.tenant.role(u.roleId)?.name || "",
      department: u.dept || "Not set",
      employeeId: u.companyId ? "E" + (101 + all.findIndex((x) => x.id === id)) : "Platform",
      manager: this.tenant.user(u.managerId ?? "")?.name ?? "No manager",
      joined,
      email: u.email,
      phone: u.phone ?? "",
      location: u.location ?? "",
      bio: u.bio ?? ""
    };
  }
  buildActivity() {
    const me = this.auth.currentUser.id, out = [];
    const add = (title, detail, at, tone) => out.push({ title, detail, at, tone, date: new Date(at).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }) });
    const today = /* @__PURE__ */ new Date();
    for (let i = 0; i < 30; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const date = d.toLocaleDateString("en-CA"), r = this.att.rec(me, date);
      if (r.in)
        add("Checked in", date, (/* @__PURE__ */ new Date(`${date}T${r.in}`)).getTime(), "bg-mint/20 text-ink");
      if (r.out)
        add("Checked out", date, (/* @__PURE__ */ new Date(`${date}T${r.out}`)).getTime(), "bg-brand-soft text-brand");
    }
    this.leave.mine().forEach((l) => add(`${l.type} leave ${l.status.toLowerCase()}`, `${l.from} to ${l.to}`, (/* @__PURE__ */ new Date(l.from + "T00:00")).getTime(), "bg-sun/35 text-ink"));
    this.att.myRegs().forEach((r) => add(`Regularization ${r.status.toLowerCase()}`, r.date, (/* @__PURE__ */ new Date(r.date + "T00:00")).getTime(), "bg-rose/15 text-rose"));
    return out.sort((a, b) => b.at - a.at).slice(0, 12);
  }
  get initials() {
    return this.profile.name.split(/\s+/).map((p) => p[0]).join("").slice(0, 2).toUpperCase();
  }
  startEdit() {
    this.tab = "Overview";
    this.editProfile = __spreadValues({}, this.profile);
    this.error = this.success = "";
    this.editing = true;
  }
  cancelEdit() {
    this.editProfile = __spreadValues({}, this.profile);
    this.error = "";
    this.editing = false;
  }
  saveEdit() {
    return __async(this, null, function* () {
      this.error = this.success = "";
      try {
        const { phone, location, bio } = this.editProfile;
        yield this.tenant.updateSelf({ phone: phone.trim(), location: location.trim(), bio: bio.trim() });
        this.profile = this.load();
        this.editing = false;
        this.success = "Profile updated successfully.";
      } catch (e) {
        this.error = e.message;
      }
    });
  }
  changePassword() {
    return __async(this, null, function* () {
      this.error = this.success = "";
      try {
        if (this.pw.next !== this.pw.confirm)
          throw new Error("The new passwords do not match.");
        yield this.tenant.changePassword(this.pw.current, this.pw.next);
        this.pw = { current: "", next: "", confirm: "" };
        this.success = "Password changed.";
      } catch (e) {
        this.error = e.message;
      }
    });
  }
  downloadPayslip(p) {
    const content = `Smart HRMS Payslip
Month: ${p.month}
Name: ${this.profile.name}
Employee ID: ${this.profile.employeeId}
Gross pay: ${p.gross}
Deductions: ${p.deductions}
Net pay: ${p.net}`;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([content], { type: "text/plain;charset=utf-8" }));
    a.download = `payslip-${p.month.toLowerCase().replace(/\s+/g, "-")}.txt`;
    a.click();
    URL.revokeObjectURL(a.href);
  }
  static {
    this.\u0275fac = function ProfileComponent_Factory(t) {
      return new (t || _ProfileComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProfileComponent, selectors: [["app-profile"]], decls: 57, vars: 17, consts: [[1, "mx-auto", "space-y-5"], [1, "relative", "overflow-hidden", "rounded-[32px]", "bg-ink", "p-6", "text-white", "shadow-[0_24px_60px_rgba(23,19,46,.16)]", "sm:p-8"], [1, "absolute", "-right-24", "-top-24", "h-72", "w-72", "rounded-full", "bg-brand/60", "blur-3xl"], [1, "absolute", "bottom-[-100px]", "left-1/3", "h-52", "w-52", "rounded-full", "bg-mint/10", "blur-3xl"], [1, "relative", "flex", "flex-col", "gap-5", "sm:flex-row", "sm:items-center"], [1, "relative"], [1, "grid", "h-24", "w-24", "place-items-center", "rounded-[28px]", "bg-sun", "text-3xl", "font-extrabold", "text-ink", "shadow-[0_16px_34px_rgba(255,200,61,.18)]"], [1, "absolute", "-bottom-1", "-right-1", "h-5", "w-5", "rounded-full", "border-4", "border-ink", "bg-mint"], [1, "min-w-0", "flex-1"], [1, "text-xs", "font-bold", "uppercase", "tracking-[0.18em]", "text-mint"], [1, "mt-1", "font-display", "text-3xl", "font-extrabold", "sm:text-4xl"], [1, "mt-2", "text-sm", "text-white/60"], [1, "mt-3", "flex", "flex-wrap", "gap-2"], [1, "rounded-full", "bg-white/10", "px-3", "py-1", "text-xs", "font-bold", "text-white/70"], [1, "rounded-full", "bg-mint/10", "px-3", "py-1", "text-xs", "font-bold", "text-mint"], ["class", "btn border border-white/10 bg-white/10 text-white sm:ml-auto", 3, "click", 4, "ngIf"], ["class", "rounded-2xl border border-rose/20 bg-rose/10 px-4 py-3 text-sm font-bold text-rose", "role", "alert", 4, "ngIf"], ["class", "rounded-2xl border border-mint/20 bg-mint/15 px-4 py-3 text-sm font-bold text-ink", "role", "status", 4, "ngIf"], [1, "grid", "gap-5", "xl:grid-cols-[280px_1fr]"], [1, "space-y-4"], [1, "rounded-[24px]", "border", "border-ink/10", "bg-white", "p-2", "shadow-[0_12px_30px_rgba(23,19,46,.05)]"], ["class", "flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-extrabold transition", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], [1, "rounded-[24px]", "border", "border-ink/10", "bg-white", "p-5"], [1, "text-xs", "font-bold", "uppercase", "tracking-[0.16em]", "text-brand"], [1, "mt-4", "space-y-3"], [1, "flex", "items-center", "gap-3"], [1, "grid", "h-9", "w-9", "place-items-center", "rounded-xl", "bg-brand-soft", "text-brand"], ["fill", "none", "stroke", "currentColor", "stroke-width", "1.9", "viewBox", "0 0 24 24", 1, "h-4", "w-4"], ["x", "3", "y", "5", "width", "18", "height", "14", "rx", "2"], ["d", "M3 7l9 6 9-6"], [1, "min-w-0"], [1, "block", "truncate", "text-xs", "text-ink/40"], [1, "block", "truncate", "text-sm", "font-extrabold"], [1, "grid", "h-9", "w-9", "place-items-center", "rounded-xl", "bg-mint/20"], ["d", "M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 2 .7 2.9a2 2 0 01-.4 2.1L8.1 9.9a16 16 0 006 6l1.2-1.2a2 2 0 012.1-.4c.9.3 1.9.6 2.9.7a2 2 0 011.7 2z"], [1, "block", "text-xs", "text-ink/40"], [1, "block", "text-sm", "font-extrabold"], ["class", "rounded-[28px] border border-ink/10 bg-white p-5 shadow-[0_16px_40px_rgba(23,19,46,.05)] sm:p-6", 4, "ngIf"], [1, "btn", "border", "border-white/10", "bg-white/10", "text-white", "sm:ml-auto", 3, "click"], ["fill", "none", "stroke", "currentColor", "stroke-width", "2", "viewBox", "0 0 24 24", 1, "h-4", "w-4"], ["d", "M12 20h9M16.5 3.5a2.1 2.1 0 013 3L8 18l-4 1 1-4z"], ["role", "alert", 1, "rounded-2xl", "border", "border-rose/20", "bg-rose/10", "px-4", "py-3", "text-sm", "font-bold", "text-rose"], ["role", "status", 1, "rounded-2xl", "border", "border-mint/20", "bg-mint/15", "px-4", "py-3", "text-sm", "font-bold", "text-ink"], [1, "flex", "w-full", "items-center", "gap-3", "rounded-xl", "px-3", "py-3", "text-left", "text-sm", "font-extrabold", "transition", 3, "click", "ngClass"], ["cx", "12", "cy", "8", "r", "4", 4, "ngIf"], ["d", "M4 21a8 8 0 0116 0", 4, "ngIf"], ["d", "M7 3h10v18H7zM10 7h4M10 11h4M10 15h4", 4, "ngIf"], ["d", "M4 19V9m5 10V5m5 14v-7m5 7V7", 4, "ngIf"], ["cx", "12", "cy", "8", "r", "4"], ["d", "M4 21a8 8 0 0116 0"], ["d", "M7 3h10v18H7zM10 7h4M10 11h4M10 15h4"], ["d", "M4 19V9m5 10V5m5 14v-7m5 7V7"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5", "shadow-[0_16px_40px_rgba(23,19,46,.05)]", "sm:p-6"], [4, "ngIf"], [1, "flex", "items-center", "justify-between"], [1, "mt-1", "font-display", "text-xl", "font-extrabold"], [1, "rounded-full", "bg-mint/20", "px-3", "py-1.5", "text-xs", "font-extrabold", "text-ink"], [1, "mt-5", "grid", "gap-3", "sm:grid-cols-2"], [1, "rounded-2xl", "bg-paper", "p-4"], [1, "text-xs", "font-bold", "text-ink/40"], [1, "mt-1", "font-extrabold"], [1, "mt-4", "rounded-2xl", "border", "border-ink/5", "bg-paper", "p-4"], [1, "mt-2", "text-sm", "leading-6", "text-ink/70"], ["class", "mt-4 rounded-xl bg-rose/10 px-3 py-2.5 text-sm font-bold text-rose", "role", "alert", 4, "ngIf"], [1, "mt-5", "grid", "gap-4", "sm:grid-cols-2"], [1, "block", "text-sm", "font-bold"], ["disabled", "", "name", "name", 1, "input", "mt-1.5", 3, "ngModelChange", "ngModel"], ["name", "role", 1, "input", "mt-1.5", 3, "ngModelChange", "ngModel"], ["name", "department", 1, "input", "mt-1.5", 3, "ngModelChange", "ngModel"], ["name", "location", 1, "input", "mt-1.5", 3, "ngModelChange", "ngModel"], ["type", "email", "disabled", "", "name", "email", 1, "input", "mt-1.5", 3, "ngModelChange", "ngModel"], ["name", "phone", 1, "input", "mt-1.5", 3, "ngModelChange", "ngModel"], [1, "block", "text-sm", "font-bold", "sm:col-span-2"], ["rows", "3", "name", "bio", "maxlength", "300", 1, "input", "mt-1.5", "resize-none", 3, "ngModelChange", "ngModel"], [1, "mt-5", "flex", "justify-end", "gap-2"], ["type", "button", 1, "btn-ghost", 3, "click"], ["type", "button", 1, "btn-brand", 3, "click"], ["role", "alert", 1, "mt-4", "rounded-xl", "bg-rose/10", "px-3", "py-2.5", "text-sm", "font-bold", "text-rose"], [1, "mt-5", "space-y-3"], ["class", "flex flex-col gap-4 rounded-2xl border border-ink/5 bg-paper p-4 sm:flex-row sm:items-center", 4, "ngFor", "ngForOf"], [1, "flex", "flex-col", "gap-4", "rounded-2xl", "border", "border-ink/5", "bg-paper", "p-4", "sm:flex-row", "sm:items-center"], [1, "grid", "h-12", "w-12", "shrink-0", "place-items-center", "rounded-2xl", "bg-brand-soft", "text-brand"], ["fill", "none", "stroke", "currentColor", "stroke-width", "1.9", "viewBox", "0 0 24 24", 1, "h-5", "w-5"], [1, "font-extrabold"], [1, "mt-1", "text-xs", "text-ink/50"], [1, "sm:text-right"], [1, "text-xs", "text-ink/40"], [1, "font-display", "text-xl", "font-extrabold"], [1, "btn-ghost", "!px-3", "!py-2", 3, "click"], [1, "mt-3", "rounded-2xl", "bg-paper", "p-5", "text-sm", "text-ink/60"], [1, "mt-5", "grid", "max-w-md", "gap-4"], ["type", "password", "name", "cur", "autocomplete", "current-password", 1, "input", "mt-1.5", 3, "ngModelChange", "ngModel"], ["type", "password", "name", "nw", "autocomplete", "new-password", 1, "input", "mt-1.5", 3, "ngModelChange", "ngModel"], ["type", "password", "name", "cf", "autocomplete", "new-password", 1, "input", "mt-1.5", 3, "ngModelChange", "ngModel"], ["type", "button", 1, "btn-brand", "w-fit", 3, "click"], ["class", "flex items-center gap-3 rounded-2xl bg-paper p-4", 4, "ngFor", "ngForOf"], [1, "flex", "items-center", "gap-3", "rounded-2xl", "bg-paper", "p-4"], [1, "grid", "h-10", "w-10", "shrink-0", "place-items-center", "rounded-xl", 3, "ngClass"], ["fill", "none", "stroke", "currentColor", "stroke-width", "2", "viewBox", "0 0 24 24", 1, "h-5", "w-5"], ["d", "M5 12h14M13 6l6 6-6 6"], [1, "text-sm", "font-extrabold"], [1, "text-xs", "text-ink/45"]], template: function ProfileComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "section", 1);
        \u0275\u0275element(2, "div", 2)(3, "div", 3);
        \u0275\u0275elementStart(4, "div", 4)(5, "div", 5)(6, "span", 6);
        \u0275\u0275text(7);
        \u0275\u0275elementEnd();
        \u0275\u0275element(8, "span", 7);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "div", 8)(10, "p", 9);
        \u0275\u0275text(11, "Employee profile");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(12, "h1", 10);
        \u0275\u0275text(13);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "p", 11);
        \u0275\u0275text(15);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "div", 12)(17, "span", 13);
        \u0275\u0275text(18);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(19, "span", 14);
        \u0275\u0275text(20, "Active employee");
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(21, ProfileComponent_button_21_Template, 4, 0, "button", 15);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(22, ProfileComponent_div_22_Template, 2, 1, "div", 16)(23, ProfileComponent_div_23_Template, 2, 1, "div", 17);
        \u0275\u0275elementStart(24, "div", 18)(25, "aside", 19)(26, "nav", 20);
        \u0275\u0275template(27, ProfileComponent_button_27_Template, 7, 6, "button", 21);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(28, "section", 22)(29, "p", 23);
        \u0275\u0275text(30, "Quick details");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(31, "div", 24)(32, "div", 25)(33, "span", 26);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(34, "svg", 27);
        \u0275\u0275element(35, "rect", 28)(36, "path", 29);
        \u0275\u0275elementEnd()();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(37, "span", 30)(38, "span", 31);
        \u0275\u0275text(39, "Email");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(40, "span", 32);
        \u0275\u0275text(41);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(42, "div", 25)(43, "span", 33);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(44, "svg", 27);
        \u0275\u0275element(45, "path", 34);
        \u0275\u0275elementEnd()();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(46, "span")(47, "span", 35);
        \u0275\u0275text(48, "Phone");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(49, "span", 36);
        \u0275\u0275text(50);
        \u0275\u0275elementEnd()()()()()();
        \u0275\u0275elementStart(51, "div", 30);
        \u0275\u0275template(52, ProfileComponent_section_52_Template, 3, 2, "section", 37)(53, ProfileComponent_section_53_Template, 8, 1, "section", 37)(54, ProfileComponent_section_54_Template, 5, 0, "section", 37)(55, ProfileComponent_section_55_Template, 17, 3, "section", 37)(56, ProfileComponent_section_56_Template, 8, 1, "section", 37);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate(ctx.initials);
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate(ctx.profile.name);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate2("", ctx.profile.role, " \xB7 ", ctx.profile.department, "");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.profile.employeeId);
        \u0275\u0275advance(3);
        \u0275\u0275property("ngIf", !ctx.editing);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.error && !ctx.editing);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.success);
        \u0275\u0275advance(4);
        \u0275\u0275property("ngForOf", \u0275\u0275pureFunction0(16, _c0));
        \u0275\u0275advance(14);
        \u0275\u0275textInterpolate(ctx.profile.email);
        \u0275\u0275advance(9);
        \u0275\u0275textInterpolate(ctx.profile.phone);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", ctx.tab === "Overview");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.tab === "Payslips");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.tab === "Payslips" && !ctx.payslips.length);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.tab === "Security");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.tab === "Activity");
      }
    }, dependencies: [NgClass, NgForOf, NgIf, DefaultValueAccessor, NgControlStatus, MaxLengthValidator, NgModel], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProfileComponent, { className: "ProfileComponent", filePath: "src\\app\\profile\\profile.component.ts", lineNumber: 10 });
})();

// src/app/profile/profile-routing.module.ts
var routes = [{ path: "", component: ProfileComponent }];
var ProfileRoutingModule = class _ProfileRoutingModule {
  static {
    this.\u0275fac = function ProfileRoutingModule_Factory(t) {
      return new (t || _ProfileRoutingModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _ProfileRoutingModule });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
  }
};

// src/app/profile/profile.module.ts
var ProfileModule = class _ProfileModule {
  static {
    this.\u0275fac = function ProfileModule_Factory(t) {
      return new (t || _ProfileModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _ProfileModule });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [CommonModule, FormsModule, ProfileRoutingModule] });
  }
};
export {
  ProfileModule
};
//# sourceMappingURL=chunk-3PCEC3MJ.js.map
