import { permissionGuard } from '../core/auth.guard';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutComponent } from './layout.component';

const lazy = (p: string, f: () => Promise<any>) => ({ path: p, canActivate: [permissionGuard(p)], loadChildren: f });
const page = (p: string, f: () => Promise<any>) => ({ path: p, canActivate: [permissionGuard(p)], loadComponent: f });
const routes: Routes = [{
  path: '', component: LayoutComponent, children: [
    { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
    lazy('dashboard', () => import('../dashboard/dashboard.module').then(m => m.DashboardModule)),
    lazy('chat', () => import('../chat/chat.module').then(m => m.ChatModule)),
    // Phase 1
    lazy('employees', () => import('../employees/employees.module').then(m => m.EmployeesModule)),
    lazy('attendance', () => import('../attendance/attendance.module').then(m => m.AttendanceModule)),
    lazy('leave', () => import('../leave/leave.module').then(m => m.LeaveModule)),
    lazy('documents', () => import('../documents/documents.module').then(m => m.DocumentsModule)),
    lazy('profile', () => import('../profile/profile.module').then(m => m.ProfileModule)),
    // Phase 2
    lazy('shifts', () => import('../shifts/shifts.module').then(m => m.ShiftsModule)),
    lazy('payroll', () => import('../payroll/payroll.module').then(m => m.PayrollModule)),
    lazy('approvals', () => import('../approvals/approvals.module').then(m => m.ApprovalsModule)),
    lazy('meetings', () => import('../meetings/meetings.module').then(m => m.MeetingsModule)),
    lazy('analytics', () => import('../analytics/analytics.module').then(m => m.AnalyticsModule)),
    lazy('announcements', () => import('../announcements/announcements.module').then(m => m.AnnouncementsModule)),
    lazy('helpdesk', () => import('../helpdesk/helpdesk.module').then(m => m.HelpdeskModule))
    , lazy('performance', () => import('../performance/performance.module').then(m => m.PerformanceModule)),
    lazy('notifications', () => import('../notifications/notifications.module').then(m => m.NotificationsModule)),
    page('recruitment', () => import('../recruitment/recruitment.component').then(m => m.RecruitmentComponent)),
    page('companies', () => import('../admin/companies.component').then(m => m.CompaniesComponent)),
    page('users', () => import('../admin/users.component').then(m => m.UsersComponent)),
    page('roles', () => import('../admin/roles.component').then(m => m.RolesComponent))
  ]
}];
@NgModule({ imports: [RouterModule.forChild(routes)], exports: [RouterModule] })
export class LayoutRoutingModule {}
