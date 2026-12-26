import {
  MetricsService
} from "./chunk-X254DFW6.js";
import {
  ToastService
} from "./chunk-CP6NNRT3.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-FS3PD3K5.js";
import {
  Router,
  RouterModule
} from "./chunk-WUANADL7.js";
import {
  AttendanceService,
  AuthService,
  CommonModule,
  DatePipe,
  LeaveService,
  MeetingService,
  NgClass,
  NgForOf,
  NgIf,
  NotificationService,
  PayrollService,
  Subscription,
  TenantService,
  dur,
  inject,
  isoDate,
  monthLabel,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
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

// src/app/dashboard/dashboard.component.ts
function DashboardComponent_p_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 52);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.msg);
  }
}
function DashboardComponent_article_52_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 53);
    \u0275\u0275element(1, "span", 54);
    \u0275\u0275elementStart(2, "div", 55)(3, "p", 56);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 57);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "button", 58);
    \u0275\u0275listener("click", function DashboardComponent_article_52_Template_button_click_7_listener() {
      const m_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.joinMeeting(m_r3.title));
    });
    \u0275\u0275text(8, "Join");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const m_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", m_r3.accent);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(m_r3.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", m_r3.time, " \xB7 ", m_r3.who, "");
  }
}
function DashboardComponent_article_54_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 59)(1, "div", 37)(2, "p", 60);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 61);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(5, "svg", 62);
    \u0275\u0275element(6, "path");
    \u0275\u0275elementEnd()()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(7, "p", 63);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 64);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const s_r4 = ctx.$implicit;
    \u0275\u0275property("ngClass", s_r4.tone);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(s_r4.label);
    \u0275\u0275advance(3);
    \u0275\u0275attribute("d", s_r4.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r4.value);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r4.note);
  }
}
function DashboardComponent_div_66_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 65)(1, "span", 66);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 67);
    \u0275\u0275element(4, "div", 68);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 69);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const w_r5 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", w_r5.v, "%");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("height", w_r5.v, "%");
    \u0275\u0275property("ngClass", w_r5.v < 50 ? "bg-sun" : "bg-brand");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(w_r5.d);
  }
}
function DashboardComponent_p_76_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 70);
    \u0275\u0275text(1, "You are all caught up.");
    \u0275\u0275elementEnd();
  }
}
function DashboardComponent_article_78_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 71)(1, "span", 72);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 55)(4, "p", 56);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 73);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "button", 74);
    \u0275\u0275listener("click", function DashboardComponent_article_78_Template_button_click_8_listener() {
      const i_r7 = \u0275\u0275restoreView(_r6).index;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.rejectRequest(i_r7));
    });
    \u0275\u0275text(9, "\xD7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "button", 75);
    \u0275\u0275listener("click", function DashboardComponent_article_78_Template_button_click_10_listener() {
      const i_r7 = \u0275\u0275restoreView(_r6).index;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.approveRequest(i_r7));
    });
    \u0275\u0275text(11, "\u2713");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const r_r8 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", r_r8.color);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(r_r8.initials);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(r_r8.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", r_r8.type, " \xB7 ", r_r8.dates, "");
  }
}
function DashboardComponent_article_83_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 76)(1, "span", 77);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(2, "svg", 17);
    \u0275\u0275element(3, "path", 78);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(4, "div", 79)(5, "p", 80);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 81);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const item_r9 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", item_r9.tone);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(item_r9.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r9.time);
  }
}
function DashboardComponent_div_84_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 82);
    \u0275\u0275listener("click", function DashboardComponent_div_84_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.closeMeeting());
    });
    \u0275\u0275elementStart(1, "section", 83);
    \u0275\u0275listener("click", function DashboardComponent_div_84_Template_section_click_1_listener($event) {
      \u0275\u0275restoreView(_r10);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 26)(3, "div")(4, "p", 27);
    \u0275\u0275text(5, "New event");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "h2", 84);
    \u0275\u0275text(7, "Schedule meeting");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "button", 85);
    \u0275\u0275listener("click", function DashboardComponent_div_84_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.closeMeeting());
    });
    \u0275\u0275text(9, "\xD7");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 86)(11, "label", 87);
    \u0275\u0275text(12, "Title");
    \u0275\u0275elementStart(13, "input", 88);
    \u0275\u0275twoWayListener("ngModelChange", function DashboardComponent_div_84_Template_input_ngModelChange_13_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.meetingDraft.title, $event) || (ctx_r0.meetingDraft.title = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 89)(15, "label", 87);
    \u0275\u0275text(16, "Time");
    \u0275\u0275elementStart(17, "input", 90);
    \u0275\u0275twoWayListener("ngModelChange", function DashboardComponent_div_84_Template_input_ngModelChange_17_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.meetingDraft.time, $event) || (ctx_r0.meetingDraft.time = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "label", 87);
    \u0275\u0275text(19, "Team");
    \u0275\u0275elementStart(20, "input", 91);
    \u0275\u0275twoWayListener("ngModelChange", function DashboardComponent_div_84_Template_input_ngModelChange_20_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.meetingDraft.who, $event) || (ctx_r0.meetingDraft.who = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(21, "button", 92);
    \u0275\u0275listener("click", function DashboardComponent_div_84_Template_button_click_21_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.saveMeeting());
    });
    \u0275\u0275text(22, "Add to schedule");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(13);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.meetingDraft.title);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.meetingDraft.time);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.meetingDraft.who);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r0.meetingDraft.title.trim());
  }
}
var DashboardComponent = class _DashboardComponent {
  constructor(router, meetingService) {
    this.router = router;
    this.meetingService = meetingService;
    this.now = /* @__PURE__ */ new Date();
    this.auth = inject(AuthService);
    this.att = inject(AttendanceService);
    this.leave = inject(LeaveService);
    this.tenant = inject(TenantService);
    this.metrics = inject(MetricsService);
    this.notes = inject(NotificationService);
    this.payroll = inject(PayrollService);
    this.toast = inject(ToastService);
    this.firstName = this.auth.currentUser?.name.split(" ")[0] ?? "";
    this.checkedIn = false;
    this.done = false;
    this.msg = "";
    this.checkInTime = null;
    this.ids = [];
    this.subscription = new Subscription();
    this.meetingModal = false;
    this.meetingDraft = { title: "", time: "", who: "" };
    this.stats = [
      { label: "People", value: "248", note: "+6 this month", icon: "M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 11a4 4 0 100-8", tone: "bg-brand text-white" },
      { label: "Present", value: "211", note: "85% attendance", icon: "M9 12l2 2 4-4M21 12a9 9 0 11-18 0 9 9 0 0118 0", tone: "bg-mint text-ink" },
      { label: "On leave", value: "19", note: "7 requests open", icon: "M8 7V3m8 4V3M4 11h16M5 5h14v16H5z", tone: "bg-sun text-ink" },
      { label: "Payroll", value: "-", note: "", icon: "M3 7h18v12H3zM7 11h3m4 4h3", tone: "bg-white text-ink border border-ink/10" }
    ];
    this.week = [
      { d: "Mon", v: 92 },
      { d: "Tue", v: 88 },
      { d: "Wed", v: 95 },
      { d: "Thu", v: 85 },
      { d: "Fri", v: 78 },
      { d: "Sat", v: 40 }
    ];
    this.requests = [];
    this.meetings = [];
    this.activities = [];
  }
  ngOnInit() {
    this.timer = setInterval(() => this.now = /* @__PURE__ */ new Date(), 1e3);
    this.loadAttendance();
    this.loadRequests();
    this.loadStats();
    this.subscription.add(this.meetingService.todaysMeetings$.subscribe((meetings) => {
      this.meetings = meetings.map((meeting) => ({
        title: meeting.title,
        time: meeting.time,
        who: meeting.who,
        accent: meeting.accent
      }));
    }));
  }
  ngOnDestroy() {
    if (this.timer)
      clearInterval(this.timer);
    this.subscription.unsubscribe();
  }
  loadAttendance() {
    const r = this.att.rec(this.auth.currentUser?.id ?? "", isoDate(/* @__PURE__ */ new Date()));
    this.checkedIn = !!r.in && !r.out;
    this.done = !!r.out;
    this.checkInTime = r.in ? /* @__PURE__ */ new Date(`${isoDate(/* @__PURE__ */ new Date())}T${r.in}`) : null;
  }
  get worked() {
    if (!this.checkInTime)
      return "";
    const r = this.att.rec(this.auth.currentUser?.id ?? "", isoDate(/* @__PURE__ */ new Date()));
    return dur(Math.max(0, r.out ? this.att.minutes(r) : Math.floor((this.now.getTime() - this.checkInTime.getTime()) / 6e4)));
  }
  toggleCheckIn() {
    return __async(this, null, function* () {
      this.msg = "";
      try {
        const out = this.checkedIn;
        out ? yield this.att.checkOut() : yield this.att.checkIn();
        this.toast.ok(out ? "Checked out. Have a good evening." : "Checked in. Have a productive day.");
      } catch (e) {
        this.msg = e.message;
        this.toast.err(e.message);
      }
      this.loadAttendance();
      this.loadStats();
    });
  }
  loadStats() {
    const head = this.metrics.headcount(), present = this.metrics.presentToday(), month = isoDate(/* @__PURE__ */ new Date()).slice(0, 7);
    Object.assign(this.stats[0], { value: String(head), note: "Active in this company" });
    Object.assign(this.stats[1], { value: String(present), note: `${head ? Math.round(present / head * 100) : 0}% checked in today` });
    Object.assign(this.stats[2], { value: String(this.metrics.onLeaveToday()), note: `${this.metrics.pendingLeave()} leave requests open` });
    Object.assign(this.stats[3], { value: this.payroll.status(month), note: monthLabel(month) });
    const mon = /* @__PURE__ */ new Date();
    mon.setDate(mon.getDate() - (mon.getDay() + 6) % 7);
    this.week = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d, i) => {
      const x = new Date(mon);
      x.setDate(mon.getDate() + i);
      const iso = isoDate(x), n = this.metrics.people().filter((u) => this.att.rec(u.id, iso).in).length;
      return { d, v: head ? Math.round(n / head * 100) : 0 };
    });
    this.activities = this.notes.mine().slice(0, 3).map((n) => ({ title: n.text, time: new Date(n.at).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }), tone: n.read ? "bg-paper text-ink" : "bg-brand-soft text-brand" }));
  }
  loadRequests() {
    const colors = ["bg-rose", "bg-brand", "bg-mint"];
    const q = this.leave.queue().filter((l) => l.status === "Pending");
    this.ids = q.map((l) => l.id);
    this.requests = q.map((l, i) => {
      const n = this.tenant.user(l.userId)?.name ?? "";
      return { name: n, type: `${l.type} leave`, dates: l.from === l.to ? l.from : `${l.from} to ${l.to}`, initials: n.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase(), color: colors[i % 3] };
    });
  }
  approveRequest(index) {
    return __async(this, null, function* () {
      yield this.leave.decide(this.ids[index], "Approved");
      this.loadRequests();
      this.loadStats();
    });
  }
  rejectRequest(index) {
    return __async(this, null, function* () {
      yield this.leave.decide(this.ids[index], "Rejected");
      this.loadRequests();
      this.loadStats();
    });
  }
  newMeeting() {
    void this.router.navigate(["/meetings"], { queryParams: { schedule: "today" } });
  }
  closeMeeting() {
    this.meetingModal = false;
  }
  saveMeeting() {
    if (!this.meetingDraft.title.trim())
      return;
    const created = this.meetingService.add({
      title: this.meetingDraft.title.trim(),
      time: this.meetingDraft.time || "TBD",
      who: this.meetingDraft.who.trim() || "Team"
    });
    this.meetingModal = false;
    void this.router.navigate(["/meetings"], { queryParams: { join: created.id } });
  }
  joinMeeting(title) {
    const meeting = this.meetingService.findByTitle(title);
    void this.router.navigate(["/meetings"], meeting ? { queryParams: { join: meeting.id } } : { queryParams: { title } });
  }
  static {
    this.\u0275fac = function DashboardComponent_Factory(t) {
      return new (t || _DashboardComponent)(\u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(MeetingService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DashboardComponent, selectors: [["app-dashboard"]], decls: 85, vars: 36, consts: [[1, "mx-auto", "space-y-5"], [1, "flex", "flex-col", "gap-3", "sm:flex-row", "sm:items-end", "sm:justify-between"], [1, "text-sm", "font-bold", "uppercase", "tracking-[0.18em]", "text-brand"], [1, "mt-1", "font-display", "text-3xl", "font-extrabold", "sm:text-4xl"], ["aria-hidden", "true"], [1, "rounded-full", "border", "border-ink/10", "bg-white", "px-4", "py-2", "text-sm", "font-bold", "text-ink/60", "shadow-sm"], [1, "grid", "gap-5", "xl:grid-cols-12"], [1, "relative", "min-h-[330px]", "overflow-hidden", "rounded-[28px]", "bg-ink", "p-6", "text-white", "shadow-[0_24px_60px_rgba(23,19,46,.16)]", "sm:p-8", "xl:col-span-8"], [1, "absolute", "-right-20", "-top-24", "h-72", "w-72", "rounded-full", "bg-brand", "opacity-70", "blur-3xl"], [1, "absolute", "bottom-[-120px]", "left-[35%]", "h-64", "w-64", "rounded-full", "bg-mint", "opacity-10", "blur-3xl"], [1, "relative", "flex", "h-full", "flex-col", "justify-between", "gap-8", "sm:flex-row", "sm:items-center"], [1, "max-w-md"], [1, "inline-flex", "items-center", "gap-2", "rounded-full", "border", "border-white/10", "bg-white/10", "px-3", "py-1.5", "text-xs", "font-bold", "backdrop-blur"], [1, "h-2", "w-2", "rounded-full", 3, "ngClass"], [1, "mt-6", "font-display", "text-3xl", "font-extrabold", "leading-tight", "sm:text-5xl"], [1, "mt-3", "text-sm", "leading-6", "text-white/65"], [1, "mt-7", "inline-flex", "items-center", "gap-3", "rounded-2xl", "px-5", "py-3.5", "text-sm", "font-extrabold", "shadow-lg", "transition", "hover:-translate-y-0.5", "active:translate-y-0", 3, "click", "ngClass"], ["fill", "none", "stroke", "currentColor", "stroke-width", "2", "viewBox", "0 0 24 24", 1, "h-5", "w-5"], ["stroke-linecap", "round", "stroke-linejoin", "round", "d", "M12 6v6l4 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z"], ["class", "mt-3 text-sm font-bold text-sun", "role", "alert", 4, "ngIf"], [1, "relative", "grid", "h-44", "w-44", "shrink-0", "place-items-center", "self-center", "rounded-full", "border", "border-white/10", "bg-white/[0.06]", "backdrop-blur", "sm:h-52", "sm:w-52"], [1, "absolute", "inset-3", "rounded-full", "border-[8px]", 3, "ngClass"], [1, "relative", "text-center"], [1, "font-display", "text-4xl", "font-extrabold", "tabular-nums", "sm:text-5xl"], [1, "mt-1", "text-xs", "font-bold", "uppercase", "tracking-widest", "text-white/50"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5", "shadow-[0_16px_40px_rgba(23,19,46,.06)]", "sm:p-6", "xl:col-span-4"], [1, "flex", "items-center", "justify-between"], [1, "text-xs", "font-bold", "uppercase", "tracking-[0.16em]", "text-brand"], [1, "mt-1", "font-display", "text-xl", "font-extrabold"], ["aria-label", "Add meeting", 1, "grid", "h-10", "w-10", "place-items-center", "rounded-xl", "bg-brand", "text-white", "shadow-md", "transition", "hover:-translate-y-0.5", "hover:bg-brand-dark", 3, "click"], ["stroke-linecap", "round", "d", "M12 5v14M5 12h14"], [1, "mt-5", "space-y-2"], ["class", "group flex items-center gap-3 rounded-2xl border border-transparent bg-paper p-3 transition hover:border-brand/10 hover:bg-brand-soft/40", 4, "ngFor", "ngForOf"], [1, "grid", "grid-cols-2", "gap-3", "lg:grid-cols-4", "lg:gap-5"], ["class", "relative min-h-36 overflow-hidden rounded-[24px] p-4 sm:p-5", 3, "ngClass", 4, "ngFor", "ngForOf"], [1, "grid", "gap-5", "lg:grid-cols-12"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5", "shadow-[0_16px_40px_rgba(23,19,46,.05)]", "sm:p-6", "lg:col-span-7"], [1, "flex", "items-start", "justify-between"], [1, "rounded-full", "bg-mint/15", "px-3", "py-1.5", "text-xs", "font-extrabold", "text-ink"], [1, "mt-7", "flex", "h-52", "items-end", "gap-2", "sm:gap-4"], ["class", "flex h-full flex-1 flex-col items-center justify-end gap-2", 4, "ngFor", "ngForOf"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5", "shadow-[0_16px_40px_rgba(23,19,46,.05)]", "sm:p-6", "lg:col-span-5"], [1, "text-xs", "font-bold", "uppercase", "tracking-[0.16em]", "text-rose"], [1, "grid", "h-9", "min-w-9", "place-items-center", "rounded-full", "bg-rose/10", "px-2", "text-sm", "font-extrabold", "text-rose"], ["class", "mt-6 rounded-2xl bg-mint/15 p-5 text-center text-sm font-bold text-ink", 4, "ngIf"], [1, "mt-4", "space-y-2"], ["class", "flex items-center gap-3 rounded-2xl border border-ink/5 p-3", 4, "ngFor", "ngForOf"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5", "sm:p-6"], [1, "font-display", "text-xl", "font-extrabold"], [1, "mt-4", "grid", "gap-3", "md:grid-cols-3"], ["class", "flex items-center gap-3 rounded-2xl bg-paper p-4", 4, "ngFor", "ngForOf"], ["class", "fixed inset-0 z-50 grid place-items-center bg-ink/50 p-4 backdrop-blur-sm", 3, "click", 4, "ngIf"], ["role", "alert", 1, "mt-3", "text-sm", "font-bold", "text-sun"], [1, "group", "flex", "items-center", "gap-3", "rounded-2xl", "border", "border-transparent", "bg-paper", "p-3", "transition", "hover:border-brand/10", "hover:bg-brand-soft/40"], [1, "h-12", "w-1.5", "shrink-0", "rounded-full", 3, "ngClass"], [1, "min-w-0", "flex-1"], [1, "truncate", "text-sm", "font-extrabold"], [1, "mt-0.5", "text-xs", "text-ink/55"], [1, "rounded-xl", "bg-white", "px-3", "py-2", "text-xs", "font-extrabold", "text-brand", "shadow-sm", "ring-1", "ring-ink/5", "transition", "group-hover:bg-brand", "group-hover:text-white", 3, "click"], [1, "relative", "min-h-36", "overflow-hidden", "rounded-[24px]", "p-4", "sm:p-5", 3, "ngClass"], [1, "text-sm", "font-bold", "opacity-70"], [1, "grid", "h-9", "w-9", "place-items-center", "rounded-xl", "bg-white/20"], ["fill", "none", "stroke", "currentColor", "stroke-width", "1.8", "stroke-linecap", "round", "stroke-linejoin", "round", "viewBox", "0 0 24 24", 1, "h-5", "w-5"], [1, "mt-4", "font-display", "text-3xl", "font-extrabold", "sm:text-4xl"], [1, "mt-1", "text-xs", "font-bold", "opacity-65"], [1, "flex", "h-full", "flex-1", "flex-col", "items-center", "justify-end", "gap-2"], [1, "text-xs", "font-extrabold"], [1, "relative", "flex", "w-full", "max-w-12", "flex-1", "items-end", "overflow-hidden", "rounded-t-xl", "bg-paper"], [1, "w-full", "rounded-t-xl", "transition-all", "duration-700", 3, "ngClass"], [1, "text-xs", "font-bold", "text-ink/45"], [1, "mt-6", "rounded-2xl", "bg-mint/15", "p-5", "text-center", "text-sm", "font-bold", "text-ink"], [1, "flex", "items-center", "gap-3", "rounded-2xl", "border", "border-ink/5", "p-3"], [1, "grid", "h-11", "w-11", "shrink-0", "place-items-center", "rounded-2xl", "text-sm", "font-extrabold", "text-white", 3, "ngClass"], [1, "truncate", "text-xs", "text-ink/55"], ["aria-label", "Reject request", 1, "grid", "h-9", "w-9", "place-items-center", "rounded-xl", "bg-rose/10", "text-rose", "transition", "hover:bg-rose", "hover:text-white", 3, "click"], ["aria-label", "Approve request", 1, "grid", "h-9", "w-9", "place-items-center", "rounded-xl", "bg-mint/20", "text-ink", "transition", "hover:bg-mint", 3, "click"], [1, "flex", "items-center", "gap-3", "rounded-2xl", "bg-paper", "p-4"], [1, "grid", "h-10", "w-10", "shrink-0", "place-items-center", "rounded-xl", 3, "ngClass"], ["stroke-linecap", "round", "stroke-linejoin", "round", "d", "M5 12h14M13 6l6 6-6 6"], [1, "min-w-0"], [1, "truncate", "text-sm", "font-bold"], [1, "mt-0.5", "text-xs", "text-ink/45"], [1, "fixed", "inset-0", "z-50", "grid", "place-items-center", "bg-ink/50", "p-4", "backdrop-blur-sm", 3, "click"], [1, "w-full", "max-w-md", "rounded-[28px]", "bg-white", "p-6", "shadow-2xl", 3, "click"], [1, "mt-1", "font-display", "text-2xl", "font-extrabold"], ["aria-label", "Close", 1, "grid", "h-9", "w-9", "place-items-center", "rounded-xl", "bg-ink/5", "text-xl", 3, "click"], [1, "mt-5", "space-y-4"], [1, "block", "text-sm", "font-bold"], ["name", "meetingTitle", "placeholder", "Team sync", 1, "input", "mt-1.5", 3, "ngModelChange", "ngModel"], [1, "grid", "grid-cols-2", "gap-3"], ["name", "meetingTime", "placeholder", "10:30 AM", 1, "input", "mt-1.5", 3, "ngModelChange", "ngModel"], ["name", "meetingTeam", "placeholder", "Engineering", 1, "input", "mt-1.5", 3, "ngModelChange", "ngModel"], [1, "btn-brand", "w-full", "py-3", 3, "click", "disabled"]], template: function DashboardComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "p", 2);
        \u0275\u0275text(4, "People workspace");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "h1", 3);
        \u0275\u0275text(6);
        \u0275\u0275elementStart(7, "span", 4);
        \u0275\u0275text(8, "\u{1F44B}");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(9, "p", 5);
        \u0275\u0275text(10);
        \u0275\u0275pipe(11, "date");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(12, "div", 6)(13, "section", 7);
        \u0275\u0275element(14, "div", 8)(15, "div", 9);
        \u0275\u0275elementStart(16, "div", 10)(17, "div", 11)(18, "div", 12);
        \u0275\u0275element(19, "span", 13);
        \u0275\u0275text(20);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(21, "h2", 14);
        \u0275\u0275text(22);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(23, "p", 15);
        \u0275\u0275text(24);
        \u0275\u0275pipe(25, "date");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(26, "button", 16);
        \u0275\u0275listener("click", function DashboardComponent_Template_button_click_26_listener() {
          return ctx.toggleCheckIn();
        });
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(27, "svg", 17);
        \u0275\u0275element(28, "path", 18);
        \u0275\u0275elementEnd();
        \u0275\u0275text(29);
        \u0275\u0275elementEnd();
        \u0275\u0275template(30, DashboardComponent_p_30_Template, 2, 1, "p", 19);
        \u0275\u0275elementEnd();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(31, "div", 20);
        \u0275\u0275element(32, "div", 21);
        \u0275\u0275elementStart(33, "div", 22)(34, "p", 23);
        \u0275\u0275text(35);
        \u0275\u0275pipe(36, "date");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(37, "p", 24);
        \u0275\u0275text(38);
        \u0275\u0275pipe(39, "date");
        \u0275\u0275pipe(40, "date");
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275elementStart(41, "section", 25)(42, "div", 26)(43, "div")(44, "p", 27);
        \u0275\u0275text(45, "Schedule");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(46, "h2", 28);
        \u0275\u0275text(47, "Today\u2019s meetings");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(48, "button", 29);
        \u0275\u0275listener("click", function DashboardComponent_Template_button_click_48_listener() {
          return ctx.newMeeting();
        });
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(49, "svg", 17);
        \u0275\u0275element(50, "path", 30);
        \u0275\u0275elementEnd()()();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(51, "div", 31);
        \u0275\u0275template(52, DashboardComponent_article_52_Template, 9, 4, "article", 32);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(53, "div", 33);
        \u0275\u0275template(54, DashboardComponent_article_54_Template, 11, 5, "article", 34);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(55, "div", 35)(56, "section", 36)(57, "div", 37)(58, "div")(59, "p", 27);
        \u0275\u0275text(60, "Weekly pulse");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(61, "h2", 28);
        \u0275\u0275text(62, "Attendance overview");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(63, "span", 38);
        \u0275\u0275text(64, "85% average");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(65, "div", 39);
        \u0275\u0275template(66, DashboardComponent_div_66_Template, 7, 5, "div", 40);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(67, "section", 41)(68, "div", 26)(69, "div")(70, "p", 42);
        \u0275\u0275text(71, "Needs attention");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(72, "h2", 28);
        \u0275\u0275text(73, "Approval queue");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(74, "span", 43);
        \u0275\u0275text(75);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(76, DashboardComponent_p_76_Template, 2, 0, "p", 44);
        \u0275\u0275elementStart(77, "div", 45);
        \u0275\u0275template(78, DashboardComponent_article_78_Template, 12, 5, "article", 46);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(79, "section", 47)(80, "h2", 48);
        \u0275\u0275text(81, "Recent activity");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(82, "div", 49);
        \u0275\u0275template(83, DashboardComponent_article_83_Template, 9, 3, "article", 50);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(84, DashboardComponent_div_84_Template, 23, 4, "div", 51);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate1("Good day, ", ctx.firstName, " ");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(11, 21, ctx.now, "EEEE, d MMMM yyyy"), " ");
        \u0275\u0275advance(9);
        \u0275\u0275property("ngClass", ctx.checkedIn ? "bg-mint" : "bg-sun");
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.checkedIn ? "You are at work" : ctx.done ? "Day complete" : "Attendance is open", " ");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", ctx.checkedIn ? "Have a productive day." : "Ready to start?", " ");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", ctx.checkedIn ? "Checked in at " + \u0275\u0275pipeBind2(25, 24, ctx.checkInTime, "h:mm a") + ", worked " + ctx.worked : ctx.done ? "Checked out. You worked " + ctx.worked + " today." : "Check in now to begin tracking today\u2019s workday.", " ");
        \u0275\u0275advance(2);
        \u0275\u0275property("ngClass", ctx.checkedIn ? "bg-rose text-white" : "bg-sun text-ink");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.checkedIn ? "Check out now" : "Check in now", " ");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.msg);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngClass", ctx.checkedIn ? "border-mint/70" : "border-white/10");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(36, 27, ctx.now, "hh:mm"));
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind2(39, 30, ctx.now, "ss"), " sec \xB7 ", \u0275\u0275pipeBind2(40, 33, ctx.now, "a"), "");
        \u0275\u0275advance(14);
        \u0275\u0275property("ngForOf", ctx.meetings);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngForOf", ctx.stats);
        \u0275\u0275advance(12);
        \u0275\u0275property("ngForOf", ctx.week);
        \u0275\u0275advance(9);
        \u0275\u0275textInterpolate(ctx.requests.length);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.requests.length);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngForOf", ctx.requests);
        \u0275\u0275advance(5);
        \u0275\u0275property("ngForOf", ctx.activities);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.meetingModal);
      }
    }, dependencies: [NgClass, NgForOf, NgIf, DefaultValueAccessor, NgControlStatus, NgModel, DatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DashboardComponent, { className: "DashboardComponent", filePath: "src\\app\\dashboard\\dashboard.component.ts", lineNumber: 15 });
})();

// src/app/dashboard/dashboard-routing.module.ts
var routes = [{ path: "", component: DashboardComponent }];
var DashboardRoutingModule = class _DashboardRoutingModule {
  static {
    this.\u0275fac = function DashboardRoutingModule_Factory(t) {
      return new (t || _DashboardRoutingModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _DashboardRoutingModule });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
  }
};

// src/app/dashboard/dashboard.module.ts
var DashboardModule = class _DashboardModule {
  static {
    this.\u0275fac = function DashboardModule_Factory(t) {
      return new (t || _DashboardModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _DashboardModule });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [CommonModule, FormsModule, DashboardRoutingModule] });
  }
};
export {
  DashboardModule
};
//# sourceMappingURL=chunk-OSYSREVV.js.map
