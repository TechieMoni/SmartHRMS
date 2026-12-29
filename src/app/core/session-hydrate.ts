import { Injectable, inject } from '@angular/core';
import { TenantService } from './tenant.service';
import { SettingsService } from './settings.service';
import { LeaveService } from './leave.service';
import { AttendanceService } from './attendance.service';
import { NotificationService } from './notification.service';
import { AuditService } from './audit.service';
import { PayrollService } from './payroll.service';
import { ExpenseService } from './expense.service';
import { HelpdeskService } from './helpdesk.service';
import { AssetService } from './asset.service';
import { TimesheetService } from './timesheet.service';
import { MeetingService } from './meeting.service';
import { WorkplaceApi } from './workplace.service';
import { TalentApi } from './talent.service';
import { CompanyStore } from './company-store';

@Injectable({ providedIn: 'root' })
export class SessionHydrate {
  private store = inject(CompanyStore);
  private tenant = inject(TenantService);
  private settings = inject(SettingsService);
  private leave = inject(LeaveService);
  private att = inject(AttendanceService);
  private notes = inject(NotificationService);
  private audit = inject(AuditService);
  private payroll = inject(PayrollService);
  private exp = inject(ExpenseService);
  private help = inject(HelpdeskService);
  private assets = inject(AssetService);
  private ts = inject(TimesheetService);
  private meetings = inject(MeetingService);
  private workplace = inject(WorkplaceApi);
  private talent = inject(TalentApi);

  async run() {
    await this.tenant.hydrate();
    await this.store.hydrate();
    await this.settings.hydrate();
    await Promise.all([
      this.leave.hydrate(),
      this.notes.hydrate(),
      this.audit.hydrate(),
      this.payroll.hydrate(),
      this.exp.hydrate(),
      this.help.hydrate(),
      this.assets.hydrate(),
      this.ts.hydrate(),
      this.meetings.hydrate(),
      this.workplace.hydrate(),
      this.talent.hydrate()
    ]);
    await this.att.hydrate();
  }
}
