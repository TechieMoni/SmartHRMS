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
  AuthService,
  CommonModule,
  LeaveService,
  NgClass,
  NgForOf,
  NgIf,
  TalentApi,
  TenantService,
  inject,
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
  ɵɵproperty,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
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

// src/app/shifts/shifts.component.ts
function ShiftsComponent_p_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 25);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error);
  }
}
function ShiftsComponent_p_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.saved);
  }
}
function ShiftsComponent_th_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 15);
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "span", 27);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const d_r2 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("text-brand", d_r2.iso === ctx_r0.today);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(d_r2.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r2.date);
  }
}
function ShiftsComponent_tr_33_td_3_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 35);
    \u0275\u0275text(1, "Leave");
    \u0275\u0275elementEnd();
  }
}
function ShiftsComponent_tr_33_td_3_ng_template_2_option_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 39);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r6 = ctx.$implicit;
    \u0275\u0275property("value", s_r6.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(s_r6.name);
  }
}
function ShiftsComponent_tr_33_td_3_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "select", 36);
    \u0275\u0275listener("ngModelChange", function ShiftsComponent_tr_33_td_3_ng_template_2_Template_select_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const d_r4 = \u0275\u0275nextContext().$implicit;
      const u_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.set(u_r5.id, d_r4, $event));
    });
    \u0275\u0275elementStart(1, "option", 37);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, ShiftsComponent_tr_33_td_3_ng_template_2_option_3_Template, 2, 2, "option", 38);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r4 = \u0275\u0275nextContext().$implicit;
    const u_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r0.cell(u_r5.id, d_r4.iso) ? ctx_r0.color(ctx_r0.cell(u_r5.id, d_r4.iso)) : "")("disabled", ctx_r0.locked(u_r5.id, d_r4))("ngModel", ctx_r0.cell(u_r5.id, d_r4.iso));
    \u0275\u0275attribute("aria-label", u_r5.name + " " + ctx_r0.label(d_r4));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r4.weekend ? "Off" : "-");
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.shifts);
  }
}
function ShiftsComponent_tr_33_td_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 33);
    \u0275\u0275template(1, ShiftsComponent_tr_33_td_3_span_1_Template, 2, 0, "span", 34)(2, ShiftsComponent_tr_33_td_3_ng_template_2_Template, 4, 6, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r4 = ctx.$implicit;
    const pick_r7 = \u0275\u0275reference(3);
    const u_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.onLeave(u_r5.id, d_r4.iso))("ngIfElse", pick_r7);
  }
}
function ShiftsComponent_tr_33_select_7_option_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 39);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r9 = ctx.$implicit;
    \u0275\u0275property("value", s_r9.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(s_r9.name);
  }
}
function ShiftsComponent_tr_33_select_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "select", 40);
    \u0275\u0275listener("change", function ShiftsComponent_tr_33_select_7_Template_select_change_0_listener($event) {
      \u0275\u0275restoreView(_r8);
      const u_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      ctx_r0.fill(u_r5.id, $event.target.value);
      return \u0275\u0275resetView($event.target.value = "");
    });
    \u0275\u0275elementStart(1, "option", 37);
    \u0275\u0275text(2, "Choose");
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, ShiftsComponent_tr_33_select_7_option_3_Template, 2, 2, "option", 38);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const u_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275attribute("aria-label", "Fill week for " + u_r5.name);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r0.shifts);
  }
}
function ShiftsComponent_tr_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 28)(1, "td", 29);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, ShiftsComponent_tr_33_td_3_Template, 4, 2, "td", 30);
    \u0275\u0275elementStart(4, "td", 31);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "td");
    \u0275\u0275template(7, ShiftsComponent_tr_33_select_7_Template, 4, 2, "select", 32);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const u_r5 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", u_r5.name, "", u_r5.id === ctx_r0.me.id ? " (you)" : "", "");
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.days)("ngForTrackBy", ctx_r0.byDay);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r0.hours(u_r5.id), " h");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r0.canEdit(u_r5.id));
  }
}
function ShiftsComponent_tr_34_td_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r10 = ctx.$implicit;
    const s_r11 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.cover(d_r10.iso, s_r11.id));
  }
}
function ShiftsComponent_tr_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 41)(1, "td", 42);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, ShiftsComponent_tr_34_td_3_Template, 2, 1, "td", 43);
    \u0275\u0275element(4, "td", 44);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r11 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", s_r11.name, " cover");
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.days)("ngForTrackBy", ctx_r0.byDay);
  }
}
function ShiftsComponent_p_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 45);
    \u0275\u0275text(1, "No team members to schedule.");
    \u0275\u0275elementEnd();
  }
}
function ShiftsComponent_div_40_ng_container_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "button", 49);
    \u0275\u0275listener("click", function ShiftsComponent_div_40_ng_container_5_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r12);
      const s_r13 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.edit(s_r13));
    });
    \u0275\u0275text(2, "Edit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 49);
    \u0275\u0275listener("click", function ShiftsComponent_div_40_ng_container_5_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r12);
      const s_r13 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.remove(s_r13));
    });
    \u0275\u0275text(4, "Delete");
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
}
function ShiftsComponent_div_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 46)(1, "span", 47)(2, "b");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, ShiftsComponent_div_40_ng_container_5_Template, 5, 0, "ng-container", 48);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r13 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r0.color(s_r13.id));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(s_r13.name);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", s_r13.start, " to ", s_r13.end, "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.canDefine);
  }
}
function ShiftsComponent_section_41_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 50)(1, "h2", 22);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 51);
    \u0275\u0275twoWayListener("ngModelChange", function ShiftsComponent_section_41_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r14);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.f.name, $event) || (ctx_r0.f.name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 52)(5, "input", 53);
    \u0275\u0275twoWayListener("ngModelChange", function ShiftsComponent_section_41_Template_input_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r14);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.f.start, $event) || (ctx_r0.f.start = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "input", 54);
    \u0275\u0275twoWayListener("ngModelChange", function ShiftsComponent_section_41_Template_input_ngModelChange_6_listener($event) {
      \u0275\u0275restoreView(_r14);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.f.end, $event) || (ctx_r0.f.end = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "button", 55);
    \u0275\u0275listener("click", function ShiftsComponent_section_41_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.saveShift());
    });
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.editing ? "Edit shift" : "New shift");
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.f.name);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.f.start);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.f.end);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.editing ? "Save shift" : "Add shift");
  }
}
var COLORS = ["bg-brand text-white", "bg-mint text-ink", "bg-sun text-ink", "bg-rose/25 text-ink", "bg-brand-soft text-brand"];
var iso = (d) => d.toLocaleDateString("en-CA");
var mins = (t) => +t.slice(0, 2) * 60 + +t.slice(3, 5);
var ShiftsComponent = class _ShiftsComponent {
  get shifts() {
    return this.talent.shifts;
  }
  get roster() {
    return this.talent.roster;
  }
  constructor() {
    this.auth = inject(AuthService);
    this.tenant = inject(TenantService);
    this.talent = inject(TalentApi);
    this.leave = inject(LeaveService);
    this.me = this.auth.currentUser;
    this.company = this.tenant.companies.find((c) => c.id === this.auth.companyId)?.name ?? "";
    this.leaves = this.leave.company().filter((l) => l.status === "Approved");
    this.week = 0;
    this.error = "";
    this.saved = "";
    this.editing = "";
    this.f = { name: "", start: "09:00", end: "18:00" };
    this.today = iso(/* @__PURE__ */ new Date());
    this.days = this.buildDays();
    this.rows = [this.tenant.user(this.me.id), ...this.tenant.scope()].filter((u) => u?.active);
    this.byId = (_, u) => u.id;
    this.byDay = (_, d) => d.iso;
    void this.talent.loadShifts(this.days[0].iso);
  }
  setWeek(n) {
    this.week = n === 0 ? 0 : this.week + n;
    this.days = this.buildDays();
    this.error = this.saved = "";
    void this.talent.loadShifts(this.days[0].iso);
  }
  buildDays() {
    const n = /* @__PURE__ */ new Date();
    n.setDate(n.getDate() - (n.getDay() + 6) % 7 + this.week * 7);
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(n);
      d.setDate(n.getDate() + i);
      return { iso: iso(d), name: d.toLocaleDateString("en-US", { weekday: "short" }), date: d.toLocaleDateString("en-US", { day: "numeric", month: "short" }), weekend: i > 4, past: iso(d) < this.today };
    });
  }
  get canDefine() {
    return this.auth.can("employees.manage");
  }
  canEdit(id) {
    return id === this.me.id ? this.canDefine : this.auth.can("leave.approve") && this.tenant.scope().some((u) => u.id === id);
  }
  color(id) {
    return COLORS[Math.max(0, this.shifts.findIndex((s) => s.id === id)) % COLORS.length];
  }
  cell(id, d) {
    return this.roster[id + ":" + d] ?? "";
  }
  onLeave(id, d) {
    return this.leaves.some((l) => l.userId === id && l.from <= d && d <= l.to);
  }
  locked(id, d) {
    return !this.canEdit(id) || d.past || this.onLeave(id, d.iso);
  }
  hours(id) {
    return Math.round(this.days.reduce((n, d) => {
      const s = this.shifts.find((x) => x.id === this.cell(id, d.iso));
      return n + (s ? (mins(s.end) - mins(s.start) + 1440) % 1440 : 0);
    }, 0) / 6) / 10;
  }
  cover(d, sid) {
    return this.rows.filter((u) => this.cell(u.id, d) === sid).length;
  }
  label(d) {
    return `${d.name} ${d.date}`;
  }
  set(id, d, v) {
    return __async(this, null, function* () {
      this.error = "";
      if (this.locked(id, d))
        return;
      try {
        yield this.talent.putRoster(id, d.iso, v);
        yield this.talent.loadShifts(this.days[0].iso);
      } catch (e) {
        this.error = e.message;
      }
    });
  }
  fill(id, sid) {
    return __async(this, null, function* () {
      if (!sid)
        return;
      for (const d of this.days.filter((x) => !x.weekend && !this.locked(id, x)))
        yield this.talent.putRoster(id, d.iso, sid);
      yield this.talent.loadShifts(this.days[0].iso);
    });
  }
  copyLast() {
    return __async(this, null, function* () {
      try {
        yield this.talent.copyRoster(this.days[0].iso);
        this.error = "";
        this.saved = "Copied last week.";
      } catch (e) {
        this.error = e.message;
      }
    });
  }
  used(s) {
    return Object.values(this.roster).includes(s.id);
  }
  edit(s) {
    this.editing = s.id;
    this.f = { name: s.name, start: s.start, end: s.end };
  }
  saveShift() {
    return __async(this, null, function* () {
      this.error = this.saved = "";
      const n = this.f.name.trim();
      if (!this.canDefine)
        return;
      if (!n || this.f.start === this.f.end) {
        this.error = "Enter a name and different start and end times.";
        return;
      }
      if (this.shifts.some((s) => s.id !== this.editing && s.name.toLowerCase() === n.toLowerCase())) {
        this.error = "That shift already exists.";
        return;
      }
      try {
        yield this.talent.saveShift(this.editing || null, __spreadProps(__spreadValues({}, this.f), { name: n }));
        this.editing = "";
        this.f = { name: "", start: "09:00", end: "18:00" };
      } catch (e) {
        this.error = e.message;
      }
    });
  }
  remove(s) {
    return __async(this, null, function* () {
      this.error = "";
      if (!this.canDefine)
        return;
      if (this.used(s)) {
        this.error = `${s.name} is used in the roster, so it cannot be deleted.`;
        return;
      }
      try {
        yield this.talent.deleteShift(s.id);
      } catch (e) {
        this.error = e.message;
      }
    });
  }
  static {
    this.\u0275fac = function ShiftsComponent_Factory(t) {
      return new (t || _ShiftsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ShiftsComponent, selectors: [["app-shifts"]], decls: 42, vars: 11, consts: [["pick", ""], [1, "mx-auto", "space-y-5"], [1, "flex", "flex-col", "gap-3", "sm:flex-row", "sm:items-end", "sm:justify-between"], [1, "text-xs", "font-bold", "uppercase", "tracking-[0.18em]", "text-brand"], [1, "mt-1", "font-display", "text-3xl", "font-extrabold"], [1, "mt-1", "text-sm", "text-ink/50"], [1, "flex", "items-center", "gap-2"], [1, "btn-ghost", 3, "click"], [1, "btn-brand", 3, "click"], ["class", "rounded-xl bg-rose/10 px-3 py-2 text-sm font-bold text-rose", "role", "alert", 4, "ngIf"], ["class", "rounded-xl bg-mint/20 px-3 py-2 text-sm font-bold", "role", "status", 4, "ngIf"], [1, "grid", "items-start", "gap-5", "xl:grid-cols-4"], [1, "overflow-x-auto", "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5", "shadow-[0_16px_40px_rgba(23,19,46,.05)]", "xl:col-span-3"], [1, "w-full", "min-w-[860px]", "text-sm"], [1, "text-left", "text-xs", "text-ink/50"], [1, "pb-3"], ["class", "pb-3", 3, "text-brand", 4, "ngFor", "ngForOf", "ngForTrackBy"], ["class", "border-t border-ink/5", 4, "ngFor", "ngForOf", "ngForTrackBy"], ["class", "border-t border-ink/5 text-xs text-ink/60", 4, "ngFor", "ngForOf"], ["class", "py-8 text-center text-sm text-ink/50", 4, "ngIf"], [1, "space-y-5"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5"], [1, "font-display", "text-lg", "font-extrabold"], ["class", "mt-2 flex items-center gap-2 rounded-xl p-3 text-sm", 3, "ngClass", 4, "ngFor", "ngForOf"], ["class", "space-y-3 rounded-[28px] border border-ink/10 bg-white p-5", 4, "ngIf"], ["role", "alert", 1, "rounded-xl", "bg-rose/10", "px-3", "py-2", "text-sm", "font-bold", "text-rose"], ["role", "status", 1, "rounded-xl", "bg-mint/20", "px-3", "py-2", "text-sm", "font-bold"], [1, "block", "font-normal"], [1, "border-t", "border-ink/5"], [1, "py-2", "pr-2", "font-bold"], ["class", "pr-1", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "font-bold"], ["class", "input !px-2 !py-1.5 text-xs", 3, "change", 4, "ngIf"], [1, "pr-1"], ["class", "block rounded-lg bg-sun/30 px-2 py-1.5 text-center text-xs font-bold", 4, "ngIf", "ngIfElse"], [1, "block", "rounded-lg", "bg-sun/30", "px-2", "py-1.5", "text-center", "text-xs", "font-bold"], [1, "input", "!px-2", "!py-1.5", "text-xs", 3, "ngModelChange", "ngClass", "disabled", "ngModel"], ["value", ""], [3, "value", 4, "ngFor", "ngForOf"], [3, "value"], [1, "input", "!px-2", "!py-1.5", "text-xs", 3, "change"], [1, "border-t", "border-ink/5", "text-xs", "text-ink/60"], [1, "py-2", "font-bold"], [4, "ngFor", "ngForOf", "ngForTrackBy"], ["colspan", "2"], [1, "py-8", "text-center", "text-sm", "text-ink/50"], [1, "mt-2", "flex", "items-center", "gap-2", "rounded-xl", "p-3", "text-sm", 3, "ngClass"], [1, "flex-1"], [4, "ngIf"], [1, "text-xs", "underline", 3, "click"], [1, "space-y-3", "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5"], ["placeholder", "Name", "aria-label", "Shift name", 1, "input", 3, "ngModelChange", "ngModel"], [1, "grid", "grid-cols-2", "gap-2"], ["type", "time", "aria-label", "Start", 1, "input", 3, "ngModelChange", "ngModel"], ["type", "time", "aria-label", "End", 1, "input", 3, "ngModelChange", "ngModel"], [1, "btn-brand", "w-full", 3, "click"]], template: function ShiftsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "div")(3, "p", 3);
        \u0275\u0275text(4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "h1", 4);
        \u0275\u0275text(6, "Shifts");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "p", 5);
        \u0275\u0275text(8, "Plan the week for your team. Approved leave is blocked automatically.");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "div", 6)(10, "button", 7);
        \u0275\u0275listener("click", function ShiftsComponent_Template_button_click_10_listener() {
          return ctx.setWeek(-1);
        });
        \u0275\u0275text(11, "Previous");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(12, "button", 7);
        \u0275\u0275listener("click", function ShiftsComponent_Template_button_click_12_listener() {
          return ctx.setWeek(0);
        });
        \u0275\u0275text(13, "This week");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "button", 7);
        \u0275\u0275listener("click", function ShiftsComponent_Template_button_click_14_listener() {
          return ctx.setWeek(1);
        });
        \u0275\u0275text(15, "Next");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "button", 8);
        \u0275\u0275listener("click", function ShiftsComponent_Template_button_click_16_listener() {
          return ctx.copyLast();
        });
        \u0275\u0275text(17, "Copy last week");
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(18, ShiftsComponent_p_18_Template, 2, 1, "p", 9)(19, ShiftsComponent_p_19_Template, 2, 1, "p", 10);
        \u0275\u0275elementStart(20, "div", 11)(21, "section", 12)(22, "table", 13)(23, "thead")(24, "tr", 14)(25, "th", 15);
        \u0275\u0275text(26, "Person");
        \u0275\u0275elementEnd();
        \u0275\u0275template(27, ShiftsComponent_th_27_Template, 4, 4, "th", 16);
        \u0275\u0275elementStart(28, "th", 15);
        \u0275\u0275text(29, "Hours");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(30, "th", 15);
        \u0275\u0275text(31, "Fill Mon-Fri");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(32, "tbody");
        \u0275\u0275template(33, ShiftsComponent_tr_33_Template, 8, 6, "tr", 17)(34, ShiftsComponent_tr_34_Template, 5, 3, "tr", 18);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(35, ShiftsComponent_p_35_Template, 2, 0, "p", 19);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(36, "div", 20)(37, "section", 21)(38, "h2", 22);
        \u0275\u0275text(39, "Shift types");
        \u0275\u0275elementEnd();
        \u0275\u0275template(40, ShiftsComponent_div_40_Template, 6, 5, "div", 23);
        \u0275\u0275elementEnd();
        \u0275\u0275template(41, ShiftsComponent_section_41_Template, 9, 5, "section", 24);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1("People, ", ctx.company, "");
        \u0275\u0275advance(14);
        \u0275\u0275property("ngIf", ctx.error);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.saved);
        \u0275\u0275advance(8);
        \u0275\u0275property("ngForOf", ctx.days)("ngForTrackBy", ctx.byDay);
        \u0275\u0275advance(6);
        \u0275\u0275property("ngForOf", ctx.rows)("ngForTrackBy", ctx.byId);
        \u0275\u0275advance();
        \u0275\u0275property("ngForOf", ctx.shifts);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.rows.length);
        \u0275\u0275advance(5);
        \u0275\u0275property("ngForOf", ctx.shifts);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.canDefine);
      }
    }, dependencies: [NgClass, NgForOf, NgIf, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ShiftsComponent, { className: "ShiftsComponent", filePath: "src\\app\\shifts\\shifts.component.ts", lineNumber: 13 });
})();

// src/app/shifts/shifts-routing.module.ts
var routes = [{ path: "", component: ShiftsComponent }];
var ShiftsRoutingModule = class _ShiftsRoutingModule {
  static {
    this.\u0275fac = function ShiftsRoutingModule_Factory(t) {
      return new (t || _ShiftsRoutingModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _ShiftsRoutingModule });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
  }
};

// src/app/shifts/shifts.module.ts
var ShiftsModule = class _ShiftsModule {
  static {
    this.\u0275fac = function ShiftsModule_Factory(t) {
      return new (t || _ShiftsModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _ShiftsModule });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [CommonModule, FormsModule, ShiftsRoutingModule] });
  }
};
export {
  ShiftsModule
};
//# sourceMappingURL=chunk-K554M4KY.js.map
