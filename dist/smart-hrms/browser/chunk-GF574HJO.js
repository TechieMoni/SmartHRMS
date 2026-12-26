import {
  ToastService
} from "./chunk-CP6NNRT3.js";
import {
  DefaultValueAccessor,
  FormsModule,
  MaxLengthValidator,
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
  RouterModule
} from "./chunk-WUANADL7.js";
import {
  CommonModule,
  HelpdeskService,
  NgClass,
  NgForOf,
  NgIf,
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
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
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

// src/app/helpdesk/helpdesk.component.ts
function HelpdeskComponent_div_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error);
  }
}
function HelpdeskComponent_div_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 43);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.success);
  }
}
function HelpdeskComponent_p_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 44);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.errors["title"]);
  }
}
function HelpdeskComponent_article_81_span_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 54);
    \u0275\u0275text(1, "High");
    \u0275\u0275elementEnd();
  }
}
function HelpdeskComponent_article_81_button_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 55);
    \u0275\u0275listener("click", function HelpdeskComponent_article_81_button_12_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const t_r3 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.closeTicket(t_r3));
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 27);
    \u0275\u0275element(2, "path", 56);
    \u0275\u0275elementEnd()();
  }
}
function HelpdeskComponent_article_81_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 45)(1, "span", 46);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 47)(4, "div", 48)(5, "p", 49);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, HelpdeskComponent_article_81_span_7_Template, 2, 0, "span", 50);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 51);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "span", 52);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275template(12, HelpdeskComponent_article_81_button_12_Template, 3, 0, "button", 53);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", t_r3.priority === "High" ? "bg-rose/15 text-rose" : t_r3.priority === "Normal" ? "bg-sun/35 text-ink" : "bg-mint/20 text-ink");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r3.cat[0]);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r3.title);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", t_r3.priority === "High");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3("", t_r3.id, " \xB7 ", t_r3.cat, " \xB7 SLA ", t_r3.sla, "");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r0.tone(t_r3.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r3.status);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", t_r3.status !== "Resolved");
  }
}
function HelpdeskComponent_div_82_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 57)(1, "div")(2, "span", 58);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(3, "svg", 11);
    \u0275\u0275element(4, "circle", 35)(5, "path", 36);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(6, "p", 59);
    \u0275\u0275text(7, "No tickets found");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 60);
    \u0275\u0275text(9, "Try another search or status filter.");
    \u0275\u0275elementEnd()()();
  }
}
var HelpdeskComponent = class _HelpdeskComponent {
  constructor() {
    this.svc = inject(HelpdeskService);
    this.toast = inject(ToastService);
    this.error = "";
    this.success = "";
    this.search = "";
    this.statusFilter = "All";
    this.errors = {};
    this.form = { cat: "HR", title: "", priority: "Normal" };
    this.tickets = [];
    this.refresh();
  }
  refresh() {
    this.tickets = this.svc.visible().map((t) => __spreadProps(__spreadValues({}, t), { sla: this.svc.sla(t) }));
  }
  raise() {
    return __async(this, null, function* () {
      this.error = this.success = "";
      this.errors = {};
      const t = this.form.title.trim();
      if (!t)
        this.errors["title"] = "Describe the help you need.";
      else if (t.length < 5)
        this.errors["title"] = "Use at least 5 characters so we can understand the request.";
      if (this.errors["title"]) {
        this.error = "Please fix the highlighted field.";
        this.toast.err(this.error);
        return;
      }
      try {
        const id = yield this.svc.raise(this.form.cat, t, this.form.priority);
        this.success = `Ticket ${id} submitted successfully.`;
        this.toast.ok(this.success);
        this.form = { cat: "HR", title: "", priority: "Normal" };
        this.refresh();
      } catch (e) {
        this.error = e.message;
        this.toast.err(e.message);
      }
    });
  }
  get filteredTickets() {
    const term = this.search.trim().toLowerCase();
    return this.tickets.filter((t) => (this.statusFilter === "All" || t.status === this.statusFilter) && (!term || (t.title + t.id + t.cat).toLowerCase().includes(term)));
  }
  closeTicket(t) {
    return __async(this, null, function* () {
      yield this.svc.resolve(t.id);
      this.toast.ok("Ticket marked as resolved.");
      this.refresh();
    });
  }
  tone(s) {
    return s === "Resolved" ? "bg-mint/25 text-ink" : s === "Open" ? "bg-sun/40 text-ink" : "bg-brand-soft text-brand";
  }
  static {
    this.\u0275fac = function HelpdeskComponent_Factory(t) {
      return new (t || _HelpdeskComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HelpdeskComponent, selectors: [["app-helpdesk"]], decls: 83, vars: 11, consts: [[1, "mx-auto", "space-y-5"], [1, "flex", "flex-col", "gap-3", "sm:flex-row", "sm:items-end", "sm:justify-between"], [1, "text-xs", "font-bold", "uppercase", "tracking-[0.18em]", "text-brand"], [1, "mt-1", "font-display", "text-3xl", "font-extrabold"], [1, "mt-1", "text-sm", "text-ink/50"], [1, "w-fit", "rounded-full", "border", "border-mint/20", "bg-mint/10", "px-4", "py-2", "text-xs", "font-extrabold", "text-ink"], [1, "mr-2", "inline-block", "h-2", "w-2", "rounded-full", "bg-mint"], [1, "grid", "gap-5", "xl:grid-cols-[380px_1fr]"], [1, "h-fit", "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5", "shadow-[0_16px_40px_rgba(23,19,46,.05)]", "sm:p-6", 3, "ngSubmit"], [1, "flex", "items-center", "gap-3"], [1, "grid", "h-11", "w-11", "place-items-center", "rounded-2xl", "bg-brand-soft", "text-brand"], ["fill", "none", "stroke", "currentColor", "stroke-width", "1.9", "viewBox", "0 0 24 24", 1, "h-5", "w-5"], ["cx", "12", "cy", "12", "r", "9"], ["d", "M9.5 9a2.5 2.5 0 114.3 1.7c-.8.8-1.8 1.3-1.8 3.3M12 17h.01"], [1, "text-xs", "font-bold", "uppercase", "tracking-[0.16em]", "text-brand"], [1, "mt-0.5", "font-display", "text-xl", "font-extrabold"], ["class", "mt-4 rounded-xl bg-rose/10 px-3 py-2.5 text-sm font-bold text-rose", "role", "alert", 4, "ngIf"], ["class", "mt-4 rounded-xl bg-mint/20 px-3 py-2.5 text-sm font-bold text-ink", "role", "status", 4, "ngIf"], [1, "mt-5", "block", "text-sm", "font-bold"], ["name", "cat", 1, "input", "mt-1.5", 3, "ngModelChange", "ngModel"], [1, "mt-4", "block", "text-sm", "font-bold"], ["name", "priority", 1, "input", "mt-1.5", 3, "ngModelChange", "ngModel"], ["aria-hidden", "true", 1, "text-rose"], ["rows", "4", "name", "title", "maxlength", "180", "placeholder", "Describe the issue or request...", 1, "input", "mt-1.5", "resize-none", 3, "ngModelChange", "ngModel"], [1, "mt-1", "block", "text-right", "text-[10px]", "font-bold", "text-ink/35"], ["class", "mt-1 text-xs font-bold text-rose", "role", "alert", 4, "ngIf"], ["type", "submit", 1, "btn-brand", "mt-2", "w-full", "py-3"], ["fill", "none", "stroke", "currentColor", "stroke-width", "2", "viewBox", "0 0 24 24", 1, "h-4", "w-4"], ["d", "M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"], [1, "min-w-0", "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5", "shadow-[0_16px_40px_rgba(23,19,46,.05)]", "sm:p-6"], [1, "flex", "flex-col", "gap-4", "lg:flex-row", "lg:items-center", "lg:justify-between"], [1, "mt-1", "font-display", "text-xl", "font-extrabold"], [1, "flex", "flex-col", "gap-2", "sm:flex-row"], [1, "relative"], ["fill", "none", "stroke", "currentColor", "stroke-width", "2", "viewBox", "0 0 24 24", 1, "absolute", "left-3", "top-1/2", "h-4", "w-4", "-translate-y-1/2", "text-ink/35"], ["cx", "11", "cy", "11", "r", "7"], ["d", "M20 20l-4-4"], ["name", "search", "placeholder", "Search tickets", 1, "input", "min-w-48", "py-2.5", "pl-9", 3, "ngModelChange", "ngModel"], ["name", "statusFilter", 1, "input", "!w-auto", "py-2.5", 3, "ngModelChange", "ngModel"], [1, "mt-5", "space-y-2"], ["class", "group flex items-center gap-3 rounded-2xl border border-ink/5 p-3 transition hover:border-brand/10 hover:bg-brand-soft/20", 4, "ngFor", "ngForOf"], ["class", "grid min-h-64 place-items-center rounded-2xl border border-dashed border-ink/10 bg-paper/50 text-center", 4, "ngIf"], ["role", "alert", 1, "mt-4", "rounded-xl", "bg-rose/10", "px-3", "py-2.5", "text-sm", "font-bold", "text-rose"], ["role", "status", 1, "mt-4", "rounded-xl", "bg-mint/20", "px-3", "py-2.5", "text-sm", "font-bold", "text-ink"], ["role", "alert", 1, "mt-1", "text-xs", "font-bold", "text-rose"], [1, "group", "flex", "items-center", "gap-3", "rounded-2xl", "border", "border-ink/5", "p-3", "transition", "hover:border-brand/10", "hover:bg-brand-soft/20"], [1, "grid", "h-11", "w-11", "shrink-0", "place-items-center", "rounded-2xl", "text-sm", "font-extrabold", 3, "ngClass"], [1, "min-w-0", "flex-1"], [1, "flex", "items-center", "gap-2"], [1, "truncate", "font-extrabold"], ["class", "rounded-full bg-rose/10 px-2 py-0.5 text-[10px] font-extrabold text-rose", 4, "ngIf"], [1, "mt-0.5", "text-xs", "text-ink/50"], [1, "rounded-full", "px-3", "py-1.5", "text-[11px]", "font-extrabold", 3, "ngClass"], ["type", "button", "class", "grid h-9 w-9 place-items-center rounded-xl text-ink/35 opacity-0 transition hover:bg-mint/20 hover:text-ink group-hover:opacity-100", "aria-label", "Mark resolved", 3, "click", 4, "ngIf"], [1, "rounded-full", "bg-rose/10", "px-2", "py-0.5", "text-[10px]", "font-extrabold", "text-rose"], ["type", "button", "aria-label", "Mark resolved", 1, "grid", "h-9", "w-9", "place-items-center", "rounded-xl", "text-ink/35", "opacity-0", "transition", "hover:bg-mint/20", "hover:text-ink", "group-hover:opacity-100", 3, "click"], ["d", "M5 12l4 4L19 6"], [1, "grid", "min-h-64", "place-items-center", "rounded-2xl", "border", "border-dashed", "border-ink/10", "bg-paper/50", "text-center"], [1, "mx-auto", "grid", "h-12", "w-12", "place-items-center", "rounded-2xl", "bg-brand-soft", "text-brand"], [1, "mt-3", "text-sm", "font-extrabold"], [1, "mt-1", "text-xs", "text-ink/45"]], template: function HelpdeskComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "p", 2);
        \u0275\u0275text(4, "Support center");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "h1", 3);
        \u0275\u0275text(6, "Helpdesk");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "p", 4);
        \u0275\u0275text(8, "Raise requests and track resolution progress.");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "span", 5);
        \u0275\u0275element(10, "span", 6);
        \u0275\u0275text(11, "Support available");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(12, "div", 7)(13, "form", 8);
        \u0275\u0275listener("ngSubmit", function HelpdeskComponent_Template_form_ngSubmit_13_listener() {
          return ctx.raise();
        });
        \u0275\u0275elementStart(14, "div", 9)(15, "span", 10);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(16, "svg", 11);
        \u0275\u0275element(17, "circle", 12)(18, "path", 13);
        \u0275\u0275elementEnd()();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(19, "div")(20, "p", 14);
        \u0275\u0275text(21, "New request");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(22, "h2", 15);
        \u0275\u0275text(23, "Raise a ticket");
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(24, HelpdeskComponent_div_24_Template, 2, 1, "div", 16)(25, HelpdeskComponent_div_25_Template, 2, 1, "div", 17);
        \u0275\u0275elementStart(26, "label", 18);
        \u0275\u0275text(27, "Category");
        \u0275\u0275elementStart(28, "select", 19);
        \u0275\u0275twoWayListener("ngModelChange", function HelpdeskComponent_Template_select_ngModelChange_28_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.form.cat, $event) || (ctx.form.cat = $event);
          return $event;
        });
        \u0275\u0275elementStart(29, "option");
        \u0275\u0275text(30, "HR");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(31, "option");
        \u0275\u0275text(32, "IT");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(33, "option");
        \u0275\u0275text(34, "Admin");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(35, "option");
        \u0275\u0275text(36, "Finance");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(37, "label", 20);
        \u0275\u0275text(38, "Priority");
        \u0275\u0275elementStart(39, "select", 21);
        \u0275\u0275twoWayListener("ngModelChange", function HelpdeskComponent_Template_select_ngModelChange_39_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.form.priority, $event) || (ctx.form.priority = $event);
          return $event;
        });
        \u0275\u0275elementStart(40, "option");
        \u0275\u0275text(41, "Low");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(42, "option");
        \u0275\u0275text(43, "Normal");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(44, "option");
        \u0275\u0275text(45, "High");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(46, "label", 20);
        \u0275\u0275text(47, "How can we help? ");
        \u0275\u0275elementStart(48, "span", 22);
        \u0275\u0275text(49, "*");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(50, "textarea", 23);
        \u0275\u0275twoWayListener("ngModelChange", function HelpdeskComponent_Template_textarea_ngModelChange_50_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.form.title, $event) || (ctx.form.title = $event);
          return $event;
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(51, "span", 24);
        \u0275\u0275text(52);
        \u0275\u0275elementEnd();
        \u0275\u0275template(53, HelpdeskComponent_p_53_Template, 2, 1, "p", 25);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(54, "button", 26);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(55, "svg", 27);
        \u0275\u0275element(56, "path", 28);
        \u0275\u0275elementEnd();
        \u0275\u0275text(57, "Submit ticket");
        \u0275\u0275elementEnd()();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(58, "section", 29)(59, "div", 30)(60, "div")(61, "p", 14);
        \u0275\u0275text(62, "Support queue");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(63, "h2", 31);
        \u0275\u0275text(64, "My tickets");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(65, "div", 32)(66, "label", 33);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(67, "svg", 34);
        \u0275\u0275element(68, "circle", 35)(69, "path", 36);
        \u0275\u0275elementEnd();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(70, "input", 37);
        \u0275\u0275twoWayListener("ngModelChange", function HelpdeskComponent_Template_input_ngModelChange_70_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.search, $event) || (ctx.search = $event);
          return $event;
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(71, "select", 38);
        \u0275\u0275twoWayListener("ngModelChange", function HelpdeskComponent_Template_select_ngModelChange_71_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.statusFilter, $event) || (ctx.statusFilter = $event);
          return $event;
        });
        \u0275\u0275elementStart(72, "option");
        \u0275\u0275text(73, "All");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(74, "option");
        \u0275\u0275text(75, "Open");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(76, "option");
        \u0275\u0275text(77, "In progress");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(78, "option");
        \u0275\u0275text(79, "Resolved");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(80, "div", 39);
        \u0275\u0275template(81, HelpdeskComponent_article_81_Template, 13, 10, "article", 40)(82, HelpdeskComponent_div_82_Template, 10, 0, "div", 41);
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(24);
        \u0275\u0275property("ngIf", ctx.error);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.success);
        \u0275\u0275advance(3);
        \u0275\u0275twoWayProperty("ngModel", ctx.form.cat);
        \u0275\u0275advance(11);
        \u0275\u0275twoWayProperty("ngModel", ctx.form.priority);
        \u0275\u0275advance(11);
        \u0275\u0275twoWayProperty("ngModel", ctx.form.title);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1("", ctx.form.title.length, "/180");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.errors["title"]);
        \u0275\u0275advance(17);
        \u0275\u0275twoWayProperty("ngModel", ctx.search);
        \u0275\u0275advance();
        \u0275\u0275twoWayProperty("ngModel", ctx.statusFilter);
        \u0275\u0275advance(10);
        \u0275\u0275property("ngForOf", ctx.filteredTickets);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.filteredTickets.length);
      }
    }, dependencies: [NgClass, NgForOf, NgIf, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, MaxLengthValidator, NgModel, NgForm], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HelpdeskComponent, { className: "HelpdeskComponent", filePath: "src\\app\\helpdesk\\helpdesk.component.ts", lineNumber: 6 });
})();

// src/app/helpdesk/helpdesk-routing.module.ts
var routes = [{ path: "", component: HelpdeskComponent }];
var HelpdeskRoutingModule = class _HelpdeskRoutingModule {
  static {
    this.\u0275fac = function HelpdeskRoutingModule_Factory(t) {
      return new (t || _HelpdeskRoutingModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _HelpdeskRoutingModule });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
  }
};

// src/app/helpdesk/helpdesk.module.ts
var HelpdeskModule = class _HelpdeskModule {
  static {
    this.\u0275fac = function HelpdeskModule_Factory(t) {
      return new (t || _HelpdeskModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _HelpdeskModule });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [CommonModule, FormsModule, HelpdeskRoutingModule] });
  }
};
export {
  HelpdeskModule
};
//# sourceMappingURL=chunk-GF574HJO.js.map
