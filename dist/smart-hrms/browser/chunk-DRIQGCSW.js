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
  ASSET_TYPES,
  AssetService,
  AuthService,
  CommonModule,
  DatePipe,
  NgClass,
  NgForOf,
  NgIf,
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
  ɵɵpureFunction2,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-MGKAZ666.js";
import {
  __async
} from "./chunk-67KAOBVB.js";

// src/app/assets/assets.component.ts
var _c0 = (a0, a1) => [a0, a1];
function AssetsComponent_button_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 13);
    \u0275\u0275listener("click", function AssetsComponent_button_9_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.open = true;
      return \u0275\u0275resetView(ctx_r1.error = "");
    });
    \u0275\u0275text(1, "Add asset");
    \u0275\u0275elementEnd();
  }
}
function AssetsComponent_button_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 14);
    \u0275\u0275listener("click", function AssetsComponent_button_11_Template_button_click_0_listener() {
      const c_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.pickCard(c_r4.key));
    });
    \u0275\u0275elementStart(1, "span", 15);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 16);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 17);
    \u0275\u0275text(6, "Click to show records");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const c_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(4, _c0, c_r4.tone, ctx_r1.sel === c_r4.key ? "ring-4 ring-brand/30" : ""));
    \u0275\u0275attribute("aria-pressed", ctx_r1.sel === c_r4.key);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(c_r4.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(c_r4.count);
  }
}
function AssetsComponent_p_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 18);
    \u0275\u0275text(1, "Showing: ");
    \u0275\u0275elementStart(2, "b");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 19);
    \u0275\u0275listener("click", function AssetsComponent_p_12_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.sel = "All");
    });
    \u0275\u0275text(5, "Clear filter");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.sel);
  }
}
function AssetsComponent_button_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 20);
    \u0275\u0275listener("click", function AssetsComponent_button_14_Template_button_click_0_listener() {
      const t_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.tab = t_r7);
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r1.tab === t_r7 ? "bg-white text-brand shadow-sm" : "text-ink/50");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r7);
  }
}
function AssetsComponent_section_15_article_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 25)(1, "div", 26)(2, "b");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 27);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "date");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const a_r8 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(a_r8.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3("", a_r8.type, ", tag ", a_r8.tag, ", since ", \u0275\u0275pipeBind1(6, 4, a_r8.since), "");
  }
}
function AssetsComponent_section_15_p_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 28);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.sel === "All" ? "No assets are assigned to you." : "No assets match this filter.");
  }
}
function AssetsComponent_section_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 21)(1, "div", 22);
    \u0275\u0275template(2, AssetsComponent_section_15_article_2_Template, 7, 6, "article", 23)(3, AssetsComponent_section_15_p_3_Template, 2, 1, "p", 24);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.shownMine);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.shownMine.length);
  }
}
function AssetsComponent_section_16_article_3_ng_container_8_option_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 41);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r12 = ctx.$implicit;
    \u0275\u0275property("value", p_r12.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(p_r12.name);
  }
}
function AssetsComponent_section_16_article_3_ng_container_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "select", 37);
    \u0275\u0275twoWayListener("ngModelChange", function AssetsComponent_section_16_article_3_ng_container_8_Template_select_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r10);
      const a_r11 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.pick[a_r11.id], $event) || (ctx_r1.pick[a_r11.id] = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(2, "option", 38);
    \u0275\u0275text(3, "Choose person");
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, AssetsComponent_section_16_article_3_ng_container_8_option_4_Template, 2, 2, "option", 39);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 13);
    \u0275\u0275listener("click", function AssetsComponent_section_16_article_3_ng_container_8_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r10);
      const a_r11 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.assign(a_r11));
    });
    \u0275\u0275text(6, "Assign");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 40);
    \u0275\u0275listener("click", function AssetsComponent_section_16_article_3_ng_container_8_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r10);
      const a_r11 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.retire(a_r11));
    });
    \u0275\u0275text(8, "Retire");
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const a_r11 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.pick[a_r11.id]);
    \u0275\u0275attribute("aria-label", "Assign " + a_r11.name);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.people);
  }
}
function AssetsComponent_section_16_article_3_button_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 40);
    \u0275\u0275listener("click", function AssetsComponent_section_16_article_3_button_9_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r13);
      const a_r11 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.giveBack(a_r11));
    });
    \u0275\u0275text(1, "Mark returned");
    \u0275\u0275elementEnd();
  }
}
function AssetsComponent_section_16_article_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 32)(1, "div", 33)(2, "b");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 27);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "span", 34);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, AssetsComponent_section_16_article_3_ng_container_8_Template, 9, 3, "ng-container", 35)(9, AssetsComponent_section_16_article_3_button_9_Template, 2, 0, "button", 36);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const a_r11 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(a_r11.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3("", a_r11.type, ", tag ", a_r11.tag, "", a_r11.serial ? ", serial " + a_r11.serial : "", "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", a_r11.status, "", a_r11.assignedTo ? ": " + ctx_r1.who(a_r11.assignedTo) : "", "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", a_r11.status === "Available");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", a_r11.status === "Assigned");
  }
}
function AssetsComponent_section_16_p_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 28);
    \u0275\u0275text(1, "No assets yet.");
    \u0275\u0275elementEnd();
  }
}
function AssetsComponent_section_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 21)(1, "input", 29);
    \u0275\u0275twoWayListener("ngModelChange", function AssetsComponent_section_16_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.q, $event) || (ctx_r1.q = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 30);
    \u0275\u0275template(3, AssetsComponent_section_16_article_3_Template, 10, 8, "article", 31)(4, AssetsComponent_section_16_p_4_Template, 2, 0, "p", 24);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.q);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.shown);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.shown.length);
  }
}
function AssetsComponent_div_17_p_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 58);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.fe["tag"]);
  }
}
function AssetsComponent_div_17_option_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r15 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r15);
  }
}
function AssetsComponent_div_17_p_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 58);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.fe["name"]);
  }
}
function AssetsComponent_div_17_p_27_Template(rf, ctx) {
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
function AssetsComponent_div_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 42)(1, "form", 43);
    \u0275\u0275listener("ngSubmit", function AssetsComponent_div_17_Template_form_ngSubmit_1_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.add());
    });
    \u0275\u0275elementStart(2, "h2", 44);
    \u0275\u0275text(3, "Add asset");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 27)(5, "span", 45);
    \u0275\u0275text(6, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275text(7, " marks required fields.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "label", 46);
    \u0275\u0275text(9, "Asset tag ");
    \u0275\u0275elementStart(10, "span", 47);
    \u0275\u0275text(11, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "input", 48);
    \u0275\u0275twoWayListener("ngModelChange", function AssetsComponent_div_17_Template_input_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.f.tag, $event) || (ctx_r1.f.tag = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, AssetsComponent_div_17_p_13_Template, 2, 1, "p", 49);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "label", 46);
    \u0275\u0275text(15, "Type");
    \u0275\u0275elementStart(16, "select", 50);
    \u0275\u0275twoWayListener("ngModelChange", function AssetsComponent_div_17_Template_select_ngModelChange_16_listener($event) {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.f.type, $event) || (ctx_r1.f.type = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275template(17, AssetsComponent_div_17_option_17_Template, 2, 1, "option", 51);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "label", 46);
    \u0275\u0275text(19, "Name ");
    \u0275\u0275elementStart(20, "span", 47);
    \u0275\u0275text(21, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "input", 52);
    \u0275\u0275twoWayListener("ngModelChange", function AssetsComponent_div_17_Template_input_ngModelChange_22_listener($event) {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.f.name, $event) || (ctx_r1.f.name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(23, AssetsComponent_div_17_p_23_Template, 2, 1, "p", 49);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "label", 46);
    \u0275\u0275text(25, "Serial number");
    \u0275\u0275elementStart(26, "input", 53);
    \u0275\u0275twoWayListener("ngModelChange", function AssetsComponent_div_17_Template_input_ngModelChange_26_listener($event) {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.f.serial, $event) || (ctx_r1.f.serial = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(27, AssetsComponent_div_17_p_27_Template, 2, 1, "p", 54);
    \u0275\u0275elementStart(28, "div", 55)(29, "button", 56);
    \u0275\u0275listener("click", function AssetsComponent_div_17_Template_button_click_29_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.open = false;
      ctx_r1.error = "";
      return \u0275\u0275resetView(ctx_r1.fe = {});
    });
    \u0275\u0275text(30, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "button", 57);
    \u0275\u0275text(32, "Add asset");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(12);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.f.tag);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.fe["tag"]);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.f.type);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.types);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.f.name);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.fe["name"]);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.f.serial);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.error);
  }
}
var AssetsComponent = class _AssetsComponent {
  constructor() {
    this.svc = inject(AssetService);
    this.toast = inject(ToastService);
    this.tenant = inject(TenantService);
    this.auth = inject(AuthService);
    this.types = ASSET_TYPES;
    this.manage = this.auth.can("employees.manage");
    this.tab = this.manage ? "Register" : "My assets";
    this.tabs = this.manage ? ["Register", "My assets"] : ["My assets"];
    this.open = false;
    this.error = "";
    this.fe = {};
    this.f = { tag: "", type: "Laptop", name: "", serial: "" };
    this.q = "";
    this.people = this.manage ? this.tenant.users(this.auth.companyId).filter((u) => u.active) : [];
    this.mine = this.svc.mine();
    this.all = this.manage ? this.svc.all() : [];
    this.pick = {};
    this.sel = "All";
    this.cards = [];
    this.build();
  }
  get shown() {
    return this.all.filter((a) => (this.sel === "All" || a.status === this.sel) && (a.tag + a.name + a.serial).toLowerCase().includes(this.q.toLowerCase()));
  }
  get shownMine() {
    return this.mine.filter((a) => this.sel === "All" || a.type === this.sel);
  }
  pickCard(key) {
    this.sel = this.sel === key && key !== "All" ? "All" : key;
    this.tab = this.manage ? "Register" : "My assets";
  }
  build() {
    const tone = ["bg-brand text-white", "bg-mint text-ink", "bg-sun text-ink", "bg-white text-ink border border-ink/10"], c = (s) => this.all.filter((a) => a.status === s).length;
    this.cards = this.manage ? [{ label: "Total assets", count: this.all.length, key: "All", tone: tone[0] }, { label: "Assigned", count: c("Assigned"), key: "Assigned", tone: tone[1] }, { label: "Available", count: c("Available"), key: "Available", tone: tone[2] }, { label: "Retired", count: c("Retired"), key: "Retired", tone: tone[3] }] : [{ label: "My assets", count: this.mine.length, key: "All", tone: tone[0] }, ...[...new Set(this.mine.map((a) => a.type))].slice(0, 3).map((t, i) => ({ label: t + "s", count: this.mine.filter((a) => a.type === t).length, key: t, tone: tone[i + 1] }))];
  }
  who(id) {
    return this.tenant.user(id ?? "")?.name ?? "";
  }
  refresh() {
    this.mine = this.svc.mine();
    this.all = this.manage ? this.svc.all() : [];
    this.build();
  }
  act(fn, ok) {
    return __async(this, null, function* () {
      try {
        yield fn();
        this.toast.ok(ok);
      } catch (e) {
        this.toast.err(e.message);
      }
      this.refresh();
    });
  }
  add() {
    return __async(this, null, function* () {
      this.fe = {};
      this.error = "";
      if (!this.f.tag.trim())
        this.fe["tag"] = "Enter the asset tag.";
      if (!this.f.name.trim())
        this.fe["name"] = "Enter the asset name.";
      if (Object.keys(this.fe).length) {
        this.error = "Please fix the highlighted fields.";
        return;
      }
      try {
        yield this.svc.add(this.f.tag, this.f.type, this.f.name, this.f.serial);
        this.open = false;
        this.f = { tag: "", type: "Laptop", name: "", serial: "" };
        this.toast.ok("Asset added.");
        this.refresh();
      } catch (e) {
        if (/tag/i.test(e.message))
          this.fe["tag"] = e.message;
        else
          this.error = e.message;
      }
    });
  }
  assign(a) {
    if (!this.pick[a.id]) {
      this.toast.err("Choose an employee first.");
      return;
    }
    this.act(() => this.svc.assign(a.id, this.pick[a.id]), "Asset assigned.");
  }
  giveBack(a) {
    this.act(() => this.svc.giveBack(a.id), "Asset returned to stock.");
  }
  retire(a) {
    this.act(() => this.svc.retire(a.id), "Asset retired.");
  }
  static {
    this.\u0275fac = function AssetsComponent_Factory(t) {
      return new (t || _AssetsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AssetsComponent, selectors: [["ng-component"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 18, vars: 7, consts: [[1, "mx-auto", "space-y-5"], [1, "flex", "flex-col", "gap-3", "sm:flex-row", "sm:items-end", "sm:justify-between"], [1, "text-xs", "font-bold", "uppercase", "tracking-[0.18em]", "text-brand"], [1, "mt-1", "font-display", "text-3xl", "font-extrabold"], [1, "mt-1", "text-sm", "text-ink/50"], ["class", "btn-brand", 3, "click", 4, "ngIf"], [1, "grid", "grid-cols-2", "gap-3", "lg:grid-cols-4"], ["type", "button", "class", "rounded-[24px] p-5 text-left transition hover:-translate-y-0.5", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], ["class", "text-sm text-ink/60", 4, "ngIf"], [1, "flex", "w-fit", "flex-wrap", "gap-1", "rounded-xl", "bg-paper", "p-1", "text-sm", "font-bold"], ["type", "button", "class", "rounded-lg px-4 py-1.5", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], ["class", "rounded-[28px] border border-ink/10 bg-white p-5 shadow-[0_16px_40px_rgba(23,19,46,.05)]", 4, "ngIf"], ["class", "fixed inset-0 z-50 grid place-items-center bg-ink/60 p-4 backdrop-blur-md", 4, "ngIf"], [1, "btn-brand", 3, "click"], ["type", "button", 1, "rounded-[24px]", "p-5", "text-left", "transition", "hover:-translate-y-0.5", 3, "click", "ngClass"], [1, "text-sm", "font-bold", "opacity-70"], [1, "mt-2", "block", "font-display", "text-3xl", "font-extrabold"], [1, "text-xs", "opacity-60"], [1, "text-sm", "text-ink/60"], [1, "ml-2", "font-bold", "text-brand", "underline", 3, "click"], ["type", "button", 1, "rounded-lg", "px-4", "py-1.5", 3, "click", "ngClass"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5", "shadow-[0_16px_40px_rgba(23,19,46,.05)]"], [1, "space-y-2"], ["class", "flex items-center gap-3 rounded-2xl border border-ink/5 p-3", 4, "ngFor", "ngForOf"], ["class", "py-10 text-center text-sm text-ink/50", 4, "ngIf"], [1, "flex", "items-center", "gap-3", "rounded-2xl", "border", "border-ink/5", "p-3"], [1, "flex-1"], [1, "text-xs", "text-ink/50"], [1, "py-10", "text-center", "text-sm", "text-ink/50"], ["placeholder", "Search tag, name or serial", 1, "input", "max-w-xs", 3, "ngModelChange", "ngModel"], [1, "mt-4", "space-y-2"], ["class", "flex flex-wrap items-center gap-3 rounded-2xl border border-ink/5 p-3", 4, "ngFor", "ngForOf"], [1, "flex", "flex-wrap", "items-center", "gap-3", "rounded-2xl", "border", "border-ink/5", "p-3"], [1, "min-w-0", "flex-1"], [1, "rounded-full", "bg-paper", "px-3", "py-1", "text-xs", "font-bold"], [4, "ngIf"], ["class", "btn-ghost", 3, "click", 4, "ngIf"], [1, "input", "!w-44", 3, "ngModelChange", "ngModel"], ["value", ""], [3, "value", 4, "ngFor", "ngForOf"], [1, "btn-ghost", 3, "click"], [3, "value"], [1, "fixed", "inset-0", "z-50", "grid", "place-items-center", "bg-ink/60", "p-4", "backdrop-blur-md"], [1, "max-h-[90dvh]", "w-full", "max-w-md", "space-y-3", "overflow-y-auto", "rounded-[28px]", "bg-white", "p-6", "shadow-2xl", 3, "ngSubmit"], [1, "font-display", "text-2xl", "font-extrabold"], [1, "text-rose"], [1, "block", "text-sm", "font-bold"], ["aria-hidden", "true", 1, "text-rose"], ["type", "text", "name", "f.tag", "placeholder", "", "autocomplete", "off", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], ["class", "mt-1 text-xs font-bold text-rose", "role", "alert", 4, "ngIf"], ["name", "f.type", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], [4, "ngFor", "ngForOf"], ["type", "text", "name", "f.name", "placeholder", "e.g. MacBook Air 13", "autocomplete", "off", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "f.serial", "placeholder", "", "autocomplete", "off", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], ["class", "rounded-xl bg-rose/10 px-3 py-2 text-sm font-bold text-rose", "role", "alert", 4, "ngIf"], [1, "flex", "justify-end", "gap-2"], ["type", "button", 1, "btn-ghost", 3, "click"], [1, "btn-brand"], ["role", "alert", 1, "mt-1", "text-xs", "font-bold", "text-rose"], ["role", "alert", 1, "rounded-xl", "bg-rose/10", "px-3", "py-2", "text-sm", "font-bold", "text-rose"]], template: function AssetsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "p", 2);
        \u0275\u0275text(4, "People");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "h1", 3);
        \u0275\u0275text(6, "Assets");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "p", 4);
        \u0275\u0275text(8, "Company equipment, who has it, and when it came back.");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(9, AssetsComponent_button_9_Template, 2, 0, "button", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "div", 6);
        \u0275\u0275template(11, AssetsComponent_button_11_Template, 7, 7, "button", 7);
        \u0275\u0275elementEnd();
        \u0275\u0275template(12, AssetsComponent_p_12_Template, 6, 1, "p", 8);
        \u0275\u0275elementStart(13, "div", 9);
        \u0275\u0275template(14, AssetsComponent_button_14_Template, 2, 2, "button", 10);
        \u0275\u0275elementEnd();
        \u0275\u0275template(15, AssetsComponent_section_15_Template, 4, 2, "section", 11)(16, AssetsComponent_section_16_Template, 5, 3, "section", 11)(17, AssetsComponent_div_17_Template, 33, 8, "div", 12);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(9);
        \u0275\u0275property("ngIf", ctx.manage);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngForOf", ctx.cards);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.sel !== "All");
        \u0275\u0275advance(2);
        \u0275\u0275property("ngForOf", ctx.tabs);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.tab === "My assets");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.tab === "Register");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.open);
      }
    }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, DatePipe, FormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, NgModel, NgForm], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AssetsComponent, { className: "AssetsComponent", filePath: "src\\app\\assets\\assets.component.ts", lineNumber: 10 });
})();
export {
  AssetsComponent
};
//# sourceMappingURL=chunk-DRIQGCSW.js.map
