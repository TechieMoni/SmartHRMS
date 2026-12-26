import {
  AttendanceService,
  AuthService,
  ExpenseService,
  HelpdeskService,
  LeaveService,
  NotificationService,
  TenantService,
  TimesheetService,
  inject,
  isoDate,
  ɵɵdefineInjectable
} from "./chunk-MGKAZ666.js";

// src/app/core/metrics.service.ts
var MetricsService = class _MetricsService {
  constructor() {
    this.auth = inject(AuthService);
    this.tenant = inject(TenantService);
    this.att = inject(AttendanceService);
    this.leave = inject(LeaveService);
    this.help = inject(HelpdeskService);
    this.notes = inject(NotificationService);
    this.exp = inject(ExpenseService);
    this.ts = inject(TimesheetService);
  }
  people() {
    return this.tenant.users(this.auth.companyId).filter((u) => u.active);
  }
  headcount() {
    return this.people().length;
  }
  presentToday() {
    const d = isoDate(/* @__PURE__ */ new Date());
    return this.people().filter((u) => this.att.rec(u.id, d).in).length;
  }
  onLeaveToday() {
    const d = isoDate(/* @__PURE__ */ new Date());
    return this.people().filter((u) => this.att.onLeave(u.id, d)).length;
  }
  pendingLeave() {
    return this.leave.queue().filter((l) => l.status === "Pending").length;
  }
  pendingRegularizations() {
    return this.att.queue().filter((r) => r.status === "Pending").length;
  }
  pendingClaims() {
    return this.exp.queue().filter((c) => c.status === "Pending").length;
  }
  pendingTimesheets() {
    return this.ts.queue().filter((t) => t.sheet.status === "Submitted").length;
  }
  approvalsPending() {
    return this.pendingLeave() + this.pendingRegularizations() + this.pendingClaims() + this.pendingTimesheets();
  }
  openTickets() {
    return this.help.open();
  }
  unread() {
    return this.notes.unread();
  }
  static {
    this.\u0275fac = function MetricsService_Factory(t) {
      return new (t || _MetricsService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _MetricsService, factory: _MetricsService.\u0275fac, providedIn: "root" });
  }
};

export {
  MetricsService
};
//# sourceMappingURL=chunk-X254DFW6.js.map
