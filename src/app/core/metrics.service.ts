import { Injectable, inject } from '@angular/core';
import { AttendanceService, isoDate } from './attendance.service';
import { AuthService } from './auth.service';
import { ExpenseService } from './expense.service';
import { TimesheetService } from './timesheet.service';
import { HelpdeskService } from './helpdesk.service';
import { LeaveService } from './leave.service';
import { NotificationService } from './notification.service';
import { TenantService } from './tenant.service';

/** The only place headline numbers are calculated. Dashboard, Analytics, badges and pages all call this. */
@Injectable({ providedIn: 'root' })
export class MetricsService {
  private auth = inject(AuthService); private tenant = inject(TenantService); private att = inject(AttendanceService);
  private leave = inject(LeaveService); private help = inject(HelpdeskService); private notes = inject(NotificationService); private exp = inject(ExpenseService); private ts = inject(TimesheetService);
  people() { return this.tenant.users(this.auth.companyId).filter(u => u.active); }
  headcount() { return this.people().length; }
  presentToday() { const d = isoDate(new Date()); return this.people().filter(u => this.att.rec(u.id, d).in).length; }
  onLeaveToday() { const d = isoDate(new Date()); return this.people().filter(u => this.att.onLeave(u.id, d)).length; }
  pendingLeave() { return this.leave.queue().filter(l => l.status === 'Pending').length; }
  pendingRegularizations() { return this.att.queue().filter(r => r.status === 'Pending').length; }
  pendingClaims() { return this.exp.queue().filter(c => c.status === 'Pending').length; }
  pendingTimesheets() { return this.ts.queue().filter(t => t.sheet.status === 'Submitted').length; }
  approvalsPending() { return this.pendingLeave() + this.pendingRegularizations() + this.pendingClaims() + this.pendingTimesheets(); }
  openTickets() { return this.help.open(); }
  unread() { return this.notes.unread(); }
}
