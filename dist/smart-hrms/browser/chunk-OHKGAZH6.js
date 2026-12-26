import {
  ToastService
} from "./chunk-CP6NNRT3.js";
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
  AuthService,
  CommonModule,
  DecimalPipe,
  NgClass,
  NgForOf,
  NgIf,
  NgTemplateOutlet,
  OrgService,
  TenantService,
  inject,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementContainer,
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
  ɵɵpureFunction1,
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
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-MGKAZ666.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-67KAOBVB.js";

// src/app/organization/organization.component.ts
var _c0 = (a0) => ({ n: a0 });
function OrganizationComponent_button_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 19);
    \u0275\u0275listener("click", function OrganizationComponent_button_31_Template_button_click_0_listener() {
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
function OrganizationComponent_p_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.error);
  }
}
function OrganizationComponent_section_33_ng_container_18_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function OrganizationComponent_section_33_ng_container_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, OrganizationComponent_section_33_ng_container_18_ng_container_1_Template, 1, 0, "ng-container", 33);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const n_r5 = ctx.$implicit;
    \u0275\u0275nextContext();
    const node_r6 = \u0275\u0275reference(21);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", node_r6)("ngTemplateOutletContext", \u0275\u0275pureFunction1(2, _c0, n_r5));
  }
}
function OrganizationComponent_section_33_p_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 34);
    \u0275\u0275text(1, "No people yet.");
    \u0275\u0275elementEnd();
  }
}
function OrganizationComponent_section_33_ng_template_20_button_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 45);
    \u0275\u0275listener("click", function OrganizationComponent_section_33_ng_template_20_button_13_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const n_r8 = \u0275\u0275nextContext().n;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.flip(n_r8.user.id));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const n_r8 = \u0275\u0275nextContext().n;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275attribute("aria-expanded", !ctx_r2.collapsed[n_r8.user.id]);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", ctx_r2.collapsed[n_r8.user.id] ? "+" : "\u2212", "", n_r8.kids.length, "");
  }
}
function OrganizationComponent_section_33_ng_template_20_ul_14_ng_container_1_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function OrganizationComponent_section_33_ng_template_20_ul_14_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, OrganizationComponent_section_33_ng_template_20_ul_14_ng_container_1_ng_container_1_Template, 1, 0, "ng-container", 33);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const k_r9 = ctx.$implicit;
    \u0275\u0275nextContext(3);
    const node_r6 = \u0275\u0275reference(21);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", node_r6)("ngTemplateOutletContext", \u0275\u0275pureFunction1(2, _c0, k_r9));
  }
}
function OrganizationComponent_section_33_ng_template_20_ul_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul");
    \u0275\u0275template(1, OrganizationComponent_section_33_ng_template_20_ul_14_ng_container_1_Template, 2, 4, "ng-container", 31);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const n_r8 = \u0275\u0275nextContext().n;
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", n_r8.kids);
  }
}
function OrganizationComponent_section_33_ng_template_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "div", 35)(2, "div", 36)(3, "span", 37);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 38)(6, "b", 39);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 40);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 41)(11, "span", 42);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, OrganizationComponent_section_33_ng_template_20_button_13_Template, 2, 3, "button", 43);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(14, OrganizationComponent_section_33_ng_template_20_ul_14_Template, 2, 1, "ul", 44);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const n_r8 = ctx.n;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.match(n_r8.user) ? "border-brand ring-4 ring-brand/20" : "border-ink/10");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(n_r8.user.name[0]);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(n_r8.user.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(n_r8.role);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r2.chip(n_r8.user.dept));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(n_r8.user.dept || "No department");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", n_r8.kids.length);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", n_r8.kids.length && !ctx_r2.collapsed[n_r8.user.id]);
  }
}
function OrganizationComponent_section_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 21)(1, "div", 22)(2, "input", 23);
    \u0275\u0275twoWayListener("ngModelChange", function OrganizationComponent_section_33_Template_input_ngModelChange_2_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.q, $event) || (ctx_r2.q = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "span", 24);
    \u0275\u0275elementStart(4, "button", 25);
    \u0275\u0275listener("click", function OrganizationComponent_section_33_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.all(true));
    });
    \u0275\u0275text(5, "Expand all");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 25);
    \u0275\u0275listener("click", function OrganizationComponent_section_33_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.all(false));
    });
    \u0275\u0275text(7, "Collapse all");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 26);
    \u0275\u0275listener("click", function OrganizationComponent_section_33_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.zoomBy(-0.1));
    });
    \u0275\u0275text(9, "\u2212");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 27);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "button", 28);
    \u0275\u0275listener("click", function OrganizationComponent_section_33_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.zoomBy(0.1));
    });
    \u0275\u0275text(14, "+");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 29)(16, "div", 30)(17, "ul");
    \u0275\u0275template(18, OrganizationComponent_section_33_ng_container_18_Template, 2, 4, "ng-container", 31);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(19, OrganizationComponent_section_33_p_19_Template, 2, 0, "p", 32)(20, OrganizationComponent_section_33_ng_template_20_Template, 15, 8, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.q);
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind2(12, 6, ctx_r2.zoom * 100, "1.0-0"), "%");
    \u0275\u0275advance(5);
    \u0275\u0275styleProp("transform", "scale(" + ctx_r2.zoom + ")");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r2.tree);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.tree.length);
  }
}
function OrganizationComponent_div_34_article_2_button_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 66);
    \u0275\u0275listener("click", function OrganizationComponent_div_34_article_2_button_9_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const d_r11 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.rmDept(d_r11.name));
    });
    \u0275\u0275text(1, "Remove");
    \u0275\u0275elementEnd();
  }
}
function OrganizationComponent_div_34_article_2_select_12_option_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 70);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r13 = ctx.$implicit;
    \u0275\u0275property("value", p_r13.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(p_r13.name);
  }
}
function OrganizationComponent_div_34_article_2_select_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "select", 67);
    \u0275\u0275listener("ngModelChange", function OrganizationComponent_div_34_article_2_select_12_Template_select_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r12);
      const d_r11 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.setHead(d_r11.name, $event));
    });
    \u0275\u0275elementStart(1, "option", 68);
    \u0275\u0275text(2, "No head");
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, OrganizationComponent_div_34_article_2_select_12_option_3_Template, 2, 2, "option", 69);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r11 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngModel", d_r11.headId || "");
    \u0275\u0275attribute("aria-label", "Head of " + d_r11.name);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r2.people);
  }
}
function OrganizationComponent_div_34_article_2_ng_template_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 71);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r11 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.head(d_r11.headId) || "Not set");
  }
}
function OrganizationComponent_div_34_article_2_span_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 72);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r14 = ctx.$implicit;
    \u0275\u0275property("title", p_r14.name);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(p_r14.name[0]);
  }
}
function OrganizationComponent_div_34_article_2_span_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 73);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r11 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("+", ctx_r2.members("dept", d_r11.name).length - 5, "");
  }
}
function OrganizationComponent_div_34_article_2_button_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 74);
    \u0275\u0275listener("click", function OrganizationComponent_div_34_article_2_button_18_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r15);
      const d_r11 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.toggle(d_r11.name));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r11 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", ctx_r2.opened[d_r11.name] ? "Hide" : "View", " members");
  }
}
function OrganizationComponent_div_34_article_2_ul_19_li_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 77)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 57);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const p_r16 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(p_r16.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(p_r16.title || "");
  }
}
function OrganizationComponent_div_34_article_2_ul_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 75);
    \u0275\u0275template(1, OrganizationComponent_div_34_article_2_ul_19_li_1_Template, 5, 2, "li", 76);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r11 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.members("dept", d_r11.name));
  }
}
function OrganizationComponent_div_34_article_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 52);
    \u0275\u0275element(1, "div", 53);
    \u0275\u0275elementStart(2, "div", 54)(3, "div", 55)(4, "div", 24)(5, "h2", 56);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 57);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(9, OrganizationComponent_div_34_article_2_button_9_Template, 2, 0, "button", 58);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "label", 59);
    \u0275\u0275text(11, "Department head");
    \u0275\u0275template(12, OrganizationComponent_div_34_article_2_select_12_Template, 4, 3, "select", 60)(13, OrganizationComponent_div_34_article_2_ng_template_13_Template, 2, 1, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 61);
    \u0275\u0275template(16, OrganizationComponent_div_34_article_2_span_16_Template, 2, 2, "span", 62)(17, OrganizationComponent_div_34_article_2_span_17_Template, 2, 1, "span", 63)(18, OrganizationComponent_div_34_article_2_button_18_Template, 2, 1, "button", 64);
    \u0275\u0275elementEnd();
    \u0275\u0275template(19, OrganizationComponent_div_34_article_2_ul_19_Template, 2, 1, "ul", 65);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const d_r11 = ctx.$implicit;
    const i_r17 = ctx.index;
    const headName_r18 = \u0275\u0275reference(14);
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.bar(i_r17));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(d_r11.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r2.members("dept", d_r11.name).length, " people");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.canEdit);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r2.canEdit)("ngIfElse", headName_r18);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngForOf", ctx_r2.members("dept", d_r11.name).slice(0, 5));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.members("dept", d_r11.name).length > 5);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.members("dept", d_r11.name).length);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.opened[d_r11.name]);
  }
}
function OrganizationComponent_div_34_article_3_li_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r19 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(p_r19.name);
  }
}
function OrganizationComponent_div_34_article_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 78)(1, "h2", 56);
    \u0275\u0275text(2, "No department");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 57);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "ul", 79);
    \u0275\u0275template(6, OrganizationComponent_div_34_article_3_li_6_Template, 2, 1, "li", 31);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", ctx_r2.none().length, " people. Set their department in Employees.");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r2.none());
  }
}
function OrganizationComponent_div_34_p_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 80);
    \u0275\u0275text(1, "No departments yet. Add the first one.");
    \u0275\u0275elementEnd();
  }
}
function OrganizationComponent_div_34_section_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 81)(1, "h2", 56);
    \u0275\u0275text(2, "Add department");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "label", 82);
    \u0275\u0275text(4, "Name ");
    \u0275\u0275elementStart(5, "span", 83);
    \u0275\u0275text(6, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "input", 84);
    \u0275\u0275twoWayListener("ngModelChange", function OrganizationComponent_div_34_section_5_Template_input_ngModelChange_7_listener($event) {
      \u0275\u0275restoreView(_r20);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.nd, $event) || (ctx_r2.nd = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "button", 85);
    \u0275\u0275listener("click", function OrganizationComponent_div_34_section_5_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.addDept());
    });
    \u0275\u0275text(9, "Add department");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(7);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.nd);
  }
}
function OrganizationComponent_div_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 46)(1, "div", 47);
    \u0275\u0275template(2, OrganizationComponent_div_34_article_2_Template, 20, 10, "article", 48)(3, OrganizationComponent_div_34_article_3_Template, 7, 2, "article", 49)(4, OrganizationComponent_div_34_p_4_Template, 2, 0, "p", 50);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, OrganizationComponent_div_34_section_5_Template, 10, 1, "section", 51);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r2.depts);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.none().length);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.depts.length);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.canEdit);
  }
}
function OrganizationComponent_div_35_article_2_button_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 66);
    \u0275\u0275listener("click", function OrganizationComponent_div_35_article_2_button_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r21);
      const d_r22 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.rmDesig(d_r22));
    });
    \u0275\u0275text(1, "Remove");
    \u0275\u0275elementEnd();
  }
}
function OrganizationComponent_div_35_article_2_span_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r23 = ctx.$implicit;
    const l_r24 = ctx.last;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", p_r23.name, "", l_r24 ? "" : ", ", "");
  }
}
function OrganizationComponent_div_35_article_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 21)(1, "div", 55)(2, "div", 24)(3, "h2", 88);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 57);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(7, OrganizationComponent_div_35_article_2_button_7_Template, 2, 0, "button", 58);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 89);
    \u0275\u0275template(9, OrganizationComponent_div_35_article_2_span_9_Template, 2, 2, "span", 31);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const d_r22 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(d_r22);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r2.members("title", d_r22).length, " people");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.canEdit);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r2.members("title", d_r22));
  }
}
function OrganizationComponent_div_35_p_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 80);
    \u0275\u0275text(1, "No designations yet.");
    \u0275\u0275elementEnd();
  }
}
function OrganizationComponent_div_35_section_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r25 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 81)(1, "h2", 56);
    \u0275\u0275text(2, "Add designation");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "label", 82);
    \u0275\u0275text(4, "Name ");
    \u0275\u0275elementStart(5, "span", 83);
    \u0275\u0275text(6, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "input", 90);
    \u0275\u0275twoWayListener("ngModelChange", function OrganizationComponent_div_35_section_4_Template_input_ngModelChange_7_listener($event) {
      \u0275\u0275restoreView(_r25);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.ng, $event) || (ctx_r2.ng = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "button", 85);
    \u0275\u0275listener("click", function OrganizationComponent_div_35_section_4_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r25);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.addDesig());
    });
    \u0275\u0275text(9, "Add designation");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(7);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.ng);
  }
}
function OrganizationComponent_div_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 46)(1, "div", 86);
    \u0275\u0275template(2, OrganizationComponent_div_35_article_2_Template, 10, 4, "article", 87)(3, OrganizationComponent_div_35_p_3_Template, 2, 0, "p", 50);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, OrganizationComponent_div_35_section_4_Template, 10, 1, "section", 51);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r2.desigs);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.desigs.length);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.canEdit);
  }
}
var CHIPS = ["bg-brand-soft text-brand", "bg-mint/30 text-ink", "bg-sun/45 text-ink", "bg-rose/20 text-rose"];
var BARS = ["bg-brand", "bg-mint", "bg-sun", "bg-rose"];
var OrganizationComponent = class _OrganizationComponent {
  constructor() {
    this.org = inject(OrgService);
    this.tenant = inject(TenantService);
    this.auth = inject(AuthService);
    this.toast = inject(ToastService);
    this.tab = "Org chart";
    this.tabs = ["Org chart", "Departments", "Designations"];
    this.nd = "";
    this.ng = "";
    this.error = "";
    this.zoom = 1;
    this.collapsed = {};
    this.opened = {};
    this.q = "";
    this.people = this.tenant.users(this.auth.companyId).filter((u) => u.active);
    this.depts = this.org.depts();
    this.desigs = this.org.desigs();
    this.tree = this.build();
  }
  get canEdit() {
    return this.auth.can("employees.manage");
  }
  build() {
    const ids = new Set(this.people.map((p) => p.id)), mk = (u) => ({ user: u, role: u.title || this.tenant.role(u.roleId)?.name || "", kids: this.people.filter((c) => c.managerId === u.id).map(mk) });
    return this.people.filter((p) => !p.managerId || !ids.has(p.managerId)).map(mk);
  }
  get managers() {
    return this.people.filter((p) => this.people.some((c) => c.managerId === p.id)).length;
  }
  get unassigned() {
    return this.people.filter((p) => !p.dept).length;
  }
  chip(d) {
    return d ? CHIPS[[...d].reduce((n, c) => n + c.charCodeAt(0), 0) % 4] : "bg-paper text-ink/50";
  }
  bar(i) {
    return BARS[i % 4];
  }
  members(kind, v) {
    return this.people.filter((p) => (kind === "dept" ? p.dept : p.title) === v);
  }
  none() {
    return this.people.filter((p) => !p.dept);
  }
  head(id) {
    return this.tenant.user(id ?? "")?.name ?? "";
  }
  match(u) {
    return !!this.q && u.name.toLowerCase().includes(this.q.toLowerCase());
  }
  act(fn, ok) {
    return __async(this, null, function* () {
      this.error = "";
      try {
        yield fn();
        this.toast.ok(ok);
      } catch (e) {
        this.error = e.message;
        this.toast.err(e.message);
      }
      this.depts = this.org.depts();
      this.desigs = this.org.desigs();
    });
  }
  addDept() {
    this.act(() => {
      this.org.addDept(this.nd);
      this.nd = "";
    }, "Department added.");
  }
  addDesig() {
    this.act(() => {
      this.org.addDesig(this.ng);
      this.ng = "";
    }, "Designation added.");
  }
  setHead(n, id) {
    this.act(() => this.org.setHead(n, id), "Department head updated.");
  }
  rmDept(n) {
    this.act(() => this.org.removeDept(n, this.members("dept", n).length), "Department removed.");
  }
  rmDesig(n) {
    this.act(() => this.org.removeDesig(n, this.members("title", n).length), "Designation removed.");
  }
  flip(id) {
    this.collapsed = __spreadProps(__spreadValues({}, this.collapsed), { [id]: !this.collapsed[id] });
  }
  all(open) {
    const c = {};
    if (!open)
      this.people.forEach((p) => {
        if (this.people.some((k) => k.managerId === p.id))
          c[p.id] = true;
      });
    this.collapsed = c;
  }
  zoomBy(n) {
    this.zoom = Math.min(1.4, Math.max(0.5, Math.round((this.zoom + n) * 10) / 10));
  }
  toggle(k) {
    this.opened = __spreadProps(__spreadValues({}, this.opened), { [k]: !this.opened[k] });
  }
  static {
    this.\u0275fac = function OrganizationComponent_Factory(t) {
      return new (t || _OrganizationComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _OrganizationComponent, selectors: [["ng-component"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 36, vars: 9, consts: [["node", ""], ["headName", ""], [1, "mx-auto", "space-y-5"], [1, "flex", "flex-col", "gap-3", "sm:flex-row", "sm:items-end", "sm:justify-between"], [1, "text-xs", "font-bold", "uppercase", "tracking-[0.18em]", "text-brand"], [1, "mt-1", "font-display", "text-3xl", "font-extrabold"], [1, "mt-1", "text-sm", "text-ink/50"], [1, "grid", "grid-cols-2", "gap-3", "lg:grid-cols-4"], [1, "rounded-[24px]", "p-5", "bg-brand", "text-white"], [1, "text-sm", "font-bold", "opacity-70"], [1, "mt-2", "font-display", "text-3xl", "font-extrabold"], [1, "rounded-[24px]", "p-5", "bg-mint", "text-ink"], [1, "rounded-[24px]", "p-5", "bg-sun", "text-ink"], [1, "rounded-[24px]", "p-5", "bg-white", "text-ink", "border", "border-ink/10"], [1, "flex", "w-fit", "flex-wrap", "gap-1", "rounded-xl", "bg-paper", "p-1", "text-sm", "font-bold"], ["type", "button", "class", "rounded-lg px-4 py-1.5", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], ["class", "rounded-xl bg-rose/10 px-3 py-2 text-sm font-bold text-rose", "role", "alert", 4, "ngIf"], ["class", "rounded-[28px] border border-ink/10 bg-white p-5 shadow-[0_16px_40px_rgba(23,19,46,.05)]", 4, "ngIf"], ["class", "grid items-start gap-5 xl:grid-cols-4", 4, "ngIf"], ["type", "button", 1, "rounded-lg", "px-4", "py-1.5", 3, "click", "ngClass"], ["role", "alert", 1, "rounded-xl", "bg-rose/10", "px-3", "py-2", "text-sm", "font-bold", "text-rose"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5", "shadow-[0_16px_40px_rgba(23,19,46,.05)]"], [1, "mb-4", "flex", "flex-wrap", "items-center", "gap-2"], ["placeholder", "Find a person", "aria-label", "Find a person", 1, "input", "!w-56", 3, "ngModelChange", "ngModel"], [1, "flex-1"], [1, "btn-ghost", 3, "click"], ["aria-label", "Zoom out", 1, "btn-ghost", 3, "click"], [1, "w-12", "text-center", "text-sm", "font-bold"], ["aria-label", "Zoom in", 1, "btn-ghost", 3, "click"], [1, "overflow-auto", "rounded-2xl", "bg-paper", "p-6"], [1, "tree", "mx-auto", "w-max", "origin-top", "transition-transform"], [4, "ngFor", "ngForOf"], ["class", "py-8 text-center text-sm text-ink/50", 4, "ngIf"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"], [1, "py-8", "text-center", "text-sm", "text-ink/50"], [1, "mx-auto", "w-52", "rounded-2xl", "border", "bg-white", "p-3", "text-left", "shadow-sm", 3, "ngClass"], [1, "flex", "items-center", "gap-2"], [1, "grid", "h-9", "w-9", "shrink-0", "place-items-center", "rounded-xl", "bg-brand-soft", "text-sm", "font-bold", "text-brand"], [1, "min-w-0"], [1, "block", "truncate", "text-sm"], [1, "block", "truncate", "text-xs", "text-ink/50"], [1, "mt-2", "flex", "items-center", "gap-2"], [1, "truncate", "rounded-full", "px-2", "py-0.5", "text-[11px]", "font-bold", 3, "ngClass"], ["class", "ml-auto rounded-lg bg-paper px-2 py-0.5 text-xs font-bold text-brand", 3, "click", 4, "ngIf"], [4, "ngIf"], [1, "ml-auto", "rounded-lg", "bg-paper", "px-2", "py-0.5", "text-xs", "font-bold", "text-brand", 3, "click"], [1, "grid", "items-start", "gap-5", "xl:grid-cols-4"], [1, "grid", "gap-4", "md:grid-cols-2", "xl:col-span-3"], ["class", "overflow-hidden rounded-[28px] border border-ink/10 bg-white shadow-[0_16px_40px_rgba(23,19,46,.05)]", 4, "ngFor", "ngForOf"], ["class", "rounded-[28px] border border-dashed border-ink/20 bg-white p-5", 4, "ngIf"], ["class", "col-span-full rounded-[28px] border border-ink/10 bg-white py-10 text-center text-sm text-ink/50", 4, "ngIf"], ["class", "rounded-[28px] border border-ink/10 bg-white p-5 shadow-[0_16px_40px_rgba(23,19,46,.05)] space-y-3", 4, "ngIf"], [1, "overflow-hidden", "rounded-[28px]", "border", "border-ink/10", "bg-white", "shadow-[0_16px_40px_rgba(23,19,46,.05)]"], [1, "h-2", 3, "ngClass"], [1, "space-y-3", "p-5"], [1, "flex", "items-start", "gap-2"], [1, "font-display", "text-lg", "font-extrabold"], [1, "text-xs", "text-ink/50"], ["class", "text-xs font-bold text-rose", 3, "click", 4, "ngIf"], [1, "block", "text-xs", "font-bold", "text-ink/60"], ["class", "input mt-1", 3, "ngModel", "ngModelChange", 4, "ngIf", "ngIfElse"], [1, "flex", "items-center"], ["class", "-ml-2 grid h-8 w-8 place-items-center rounded-full border-2 border-white bg-brand-soft text-xs font-bold text-brand first:ml-0", 3, "title", 4, "ngFor", "ngForOf"], ["class", "ml-2 text-xs text-ink/50", 4, "ngIf"], ["class", "ml-auto text-xs font-bold text-brand", 3, "click", 4, "ngIf"], ["class", "space-y-1 rounded-2xl bg-paper p-3 text-sm", 4, "ngIf"], [1, "text-xs", "font-bold", "text-rose", 3, "click"], [1, "input", "mt-1", 3, "ngModelChange", "ngModel"], ["value", ""], [3, "value", 4, "ngFor", "ngForOf"], [3, "value"], [1, "mt-1", "block", "text-sm", "text-ink"], [1, "-ml-2", "grid", "h-8", "w-8", "place-items-center", "rounded-full", "border-2", "border-white", "bg-brand-soft", "text-xs", "font-bold", "text-brand", "first:ml-0", 3, "title"], [1, "ml-2", "text-xs", "text-ink/50"], [1, "ml-auto", "text-xs", "font-bold", "text-brand", 3, "click"], [1, "space-y-1", "rounded-2xl", "bg-paper", "p-3", "text-sm"], ["class", "flex justify-between", 4, "ngFor", "ngForOf"], [1, "flex", "justify-between"], [1, "rounded-[28px]", "border", "border-dashed", "border-ink/20", "bg-white", "p-5"], [1, "mt-3", "space-y-1", "text-sm"], [1, "col-span-full", "rounded-[28px]", "border", "border-ink/10", "bg-white", "py-10", "text-center", "text-sm", "text-ink/50"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5", "shadow-[0_16px_40px_rgba(23,19,46,.05)]", "space-y-3"], [1, "block", "text-sm", "font-bold"], [1, "text-rose"], ["name", "nd", "placeholder", "e.g. Engineering", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"], [1, "btn-brand", "w-full", 3, "click"], [1, "grid", "gap-4", "sm:grid-cols-2", "xl:col-span-3"], ["class", "rounded-[28px] border border-ink/10 bg-white p-5 shadow-[0_16px_40px_rgba(23,19,46,.05)]", 4, "ngFor", "ngForOf"], [1, "font-bold"], [1, "mt-2", "text-xs", "text-ink/60"], ["name", "ng", "placeholder", "e.g. Senior Developer", 1, "input", "mt-1", 3, "ngModelChange", "ngModel"]], template: function OrganizationComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 2)(1, "div", 3)(2, "div")(3, "p", 4);
        \u0275\u0275text(4, "People");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "h1", 5);
        \u0275\u0275text(6, "Organization");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "p", 6);
        \u0275\u0275text(8, "Departments, designations and reporting lines in one place.");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(9, "div", 7)(10, "div", 8)(11, "p", 9);
        \u0275\u0275text(12, "People");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "p", 10);
        \u0275\u0275text(14);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(15, "div", 11)(16, "p", 9);
        \u0275\u0275text(17, "Departments");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "p", 10);
        \u0275\u0275text(19);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(20, "div", 12)(21, "p", 9);
        \u0275\u0275text(22, "Designations");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(23, "p", 10);
        \u0275\u0275text(24);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(25, "div", 13)(26, "p", 9);
        \u0275\u0275text(27, "No department");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(28, "p", 10);
        \u0275\u0275text(29);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(30, "div", 14);
        \u0275\u0275template(31, OrganizationComponent_button_31_Template, 2, 2, "button", 15);
        \u0275\u0275elementEnd();
        \u0275\u0275template(32, OrganizationComponent_p_32_Template, 2, 1, "p", 16)(33, OrganizationComponent_section_33_Template, 22, 9, "section", 17)(34, OrganizationComponent_div_34_Template, 6, 4, "div", 18)(35, OrganizationComponent_div_35_Template, 5, 3, "div", 18);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(14);
        \u0275\u0275textInterpolate(ctx.people.length);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.depts.length);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.desigs.length);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.unassigned);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngForOf", ctx.tabs);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.error);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.tab === "Org chart");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.tab === "Departments");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.tab === "Designations");
      }
    }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, NgTemplateOutlet, DecimalPipe, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel], styles: ['\n\n.tree[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  padding-top: 22px;\n  position: relative;\n}\n.tree[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  list-style: none;\n  text-align: center;\n  position: relative;\n  padding: 22px 8px 0;\n}\n.tree[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]::before, .tree[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  top: 0;\n  right: 50%;\n  border-top: 2px solid rgba(88, 61, 230, .2);\n  width: 50%;\n  height: 22px;\n}\n.tree[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]::after {\n  right: auto;\n  left: 50%;\n  border-left: 2px solid rgba(88, 61, 230, .2);\n}\n.tree[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:only-child::before, .tree[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:only-child::after {\n  display: none;\n}\n.tree[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:only-child {\n  padding-top: 0;\n}\n.tree[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:first-child::before, .tree[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:last-child::after {\n  border: 0 none;\n}\n.tree[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:last-child::before {\n  border-right: 2px solid rgba(88, 61, 230, .2);\n  border-radius: 0 12px 0 0;\n}\n.tree[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:first-child::after {\n  border-radius: 12px 0 0 0;\n}\n.tree[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  top: 0;\n  left: 50%;\n  border-left: 2px solid rgba(88, 61, 230, .2);\n  height: 22px;\n}\n.tree[_ngcontent-%COMP%]    > ul[_ngcontent-%COMP%] {\n  padding-top: 0;\n}\n.tree[_ngcontent-%COMP%]    > ul[_ngcontent-%COMP%]    > li[_ngcontent-%COMP%] {\n  padding-top: 0;\n}\n.tree[_ngcontent-%COMP%]    > ul[_ngcontent-%COMP%]    > li[_ngcontent-%COMP%]::before, .tree[_ngcontent-%COMP%]    > ul[_ngcontent-%COMP%]    > li[_ngcontent-%COMP%]::after {\n  display: none;\n}\n/*# sourceMappingURL=organization.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(OrganizationComponent, { className: "OrganizationComponent", filePath: "src\\app\\organization\\organization.component.ts", lineNumber: 26 });
})();
export {
  OrganizationComponent
};
//# sourceMappingURL=chunk-OHKGAZH6.js.map
