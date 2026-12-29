import '@angular/compiler'; // Must stay first
import { AttendanceComponent } from '../src/app/attendance/attendance.component';
import { createEnvironmentInjector, NgZone, platformCore, runInInjectionContext, Type, ɵINJECTOR_SCOPE as SCOPE } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { Router, ActivatedRoute, convertToParamMap } from '@angular/router';
const store: Record<string, string> = {};
(globalThis as any).localStorage = { getItem: (k: string) => store[k] ?? null, setItem: (k: string, v: string) => { store[k] = String(v); }, removeItem: (k: string) => { delete store[k]; } };
import { AuthService } from '../src/app/core/auth.service';
import { TenantService } from '../src/app/core/tenant.service';
import { PayrollService } from '../src/app/core/payroll.service';
import { LeaveService } from '../src/app/core/leave.service';
import { AttendanceService } from '../src/app/core/attendance.service';
import { MetricsService } from '../src/app/core/metrics.service';
import { HelpdeskService } from '../src/app/core/helpdesk.service';
import { CompanyStore } from '../src/app/core/company-store';
import { ExpenseService } from '../src/app/core/expense.service';
import { AssetService } from '../src/app/core/asset.service';
import { SettingsService } from '../src/app/core/settings.service';
import { AuditService } from '../src/app/core/audit.service';
import { OrgService } from '../src/app/core/org.service';
import { TimesheetService, mondayOf } from '../src/app/core/timesheet.service';
import { ActivityService } from '../src/app/core/activity.service';
import { PerformanceService } from '../src/app/core/performance.service';
import { PerformanceComponent } from '../src/app/performance/performance.component';
import { SearchService } from '../src/app/core/search.service';
import { ProfileComponent } from '../src/app/profile/profile.component';
import { SurveysComponent } from '../src/app/surveys/surveys.component';
import { TrainingComponent } from '../src/app/training/training.component';
import { HelpdeskComponent } from '../src/app/helpdesk/helpdesk.component';
import { AnalyticsComponent } from '../src/app/analytics/analytics.component';
import { PayrollComponent } from '../src/app/payroll/payroll.component';
import { SettingsComponent } from '../src/app/admin/settings.component';
import { TimesheetsComponent } from '../src/app/timesheets/timesheets.component';
import { OrganizationComponent } from '../src/app/organization/organization.component';
import { EmployeesComponent } from '../src/app/employees/employees.component';
import { ApprovalsComponent } from '../src/app/approvals/approvals.component';
import { ReportsComponent } from '../src/app/reports/reports.component';
import { AssetsComponent } from '../src/app/assets/assets.component';
import { NotificationService } from '../src/app/core/notification.service';
import { AnnouncementsComponent } from '../src/app/announcements/announcements.component';
import { CommentService } from '../src/app/core/comment.service';
import { nextBirthday, validBirthday } from '../src/app/core/birthday';
import { mentionedIds, splitMentions } from '../src/app/core/mention.component';
import { pieOption } from '../src/app/attendance/pie.component';
import { AttendanceInsightsComponent } from '../src/app/attendance/attendance-insights.component';
import { ShiftsComponent } from '../src/app/shifts/shifts.component';
import { MeetingService } from '../src/app/core/meeting.service';
import { PasswordResetService } from '../src/app/core/password-reset.service';
import { MeetingsComponent } from '../src/app/meetings/meetings.component';
import { ChatService } from '../src/app/core/chat.service';
import { ChatComponent } from '../src/app/chat/chat.component';
import { CompaniesComponent } from '../src/app/admin/companies.component';
import { NotificationsComponent } from '../src/app/notifications/notifications.component';
import { DomSanitizer } from '@angular/platform-browser';
import { DocumentsComponent } from '../src/app/documents/documents.component';
import { DashboardComponent } from '../src/app/dashboard/dashboard.component';
import { drawPayslip, inWords, inr, payslipRows } from '../src/app/core/payslip';
import { jsPDF } from 'jspdf';
import * as fs from 'fs';
import * as path from 'path';
import { MENU, SYSTEM_ROLES } from '../src/app/core/rbac';

const inj = createEnvironmentInjector([{ provide: SCOPE, useValue: 'root' }, { provide: NgZone, useValue: { run: (fn: () => unknown) => fn() } }, { provide: DomSanitizer, useValue: { bypassSecurityTrustResourceUrl: (u: string) => u } }, { provide: Router, useValue: { navigate: async () => true } }, { provide: ActivatedRoute, useValue: { snapshot: { queryParamMap: convertToParamMap({}) } } }], platformCore().injector);
const g = <T>(t: Type<T>) => inj.get(t);
let pass = 0, fail = 0;
const ok = (name: string, c: boolean) => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + name); };
const throws = (f: () => unknown) => { try { f(); return false; } catch { return true; } };
const login = async (code: string, email: string, pw: string) => { const a = g(AuthService); a.establishSession(await firstValueFrom(a.login(code, email, pw))); };
const today = new Date().toLocaleDateString('en-CA'), month = today.slice(0, 7);

(async () => {
  const auth = g(AuthService), pay = g(PayrollService), tenant = g(TenantService);
  // Nav matches permissions per role
  for (const [code, email, pw, role] of [['platform', 'super@smarthrms.com', 'Super@123', 'Super Admin'], ['acme-india', 'admin@acme.com', 'Admin@123', 'Company Admin'], ['acme-india', 'hr@acme.com', 'Hr@12345', 'HR Manager'], ['acme-india', 'manager@acme.com', 'Manager@123', 'Manager'], ['acme-india', 'employee@acme.com', 'Employee@123', 'Employee']]) {
    await login(code, email, pw);
    const nav = MENU.filter(m => auth.can(m.key)).map(m => m.key);
    const expect = SYSTEM_ROLES.find(r => r.name === role)!.permissions;
    ok(`${role}: menu equals role permissions`, MENU.every(m => nav.includes(m.key) === (expect.includes(m.key) || ['dashboard', 'profile', 'notifications'].includes(m.key))));
  }
  ok('Employee cannot reach admin menus', !auth.can('users') && !auth.can('roles') && !auth.can('companies') && !auth.can('recruitment'));

  // Payroll: HR prepares, Admin approves, Employee sees only own
  await login('acme-india', 'hr@acme.com', 'Hr@12345');
  const staff = tenant.users(auth.companyId);
  staff.forEach(u => pay.saveStruct(u.id, { basic: 40000, hra: 16000, other: 8000, tds: 0 }));
  pay.prepare(month);
  ok('HR can prepare draft', pay.run(month)?.status === 'Draft');
  ok('Preparer cannot approve own run', throws(() => pay.approve(month)));
  await login('acme-india', 'admin@acme.com', 'Admin@123');
  pay.approve(month); ok('Admin approves and run locks', pay.run(month)?.status === 'Approved');
  ok('Locked run cannot be recalculated', throws(() => pay.prepare(month)));
  ok('Employees see nothing before paid', (await (async () => { await login('acme-india', 'employee@acme.com', 'Employee@123'); return pay.mine(); })()).length === 0);
  await login('acme-india', 'admin@acme.com', 'Admin@123'); pay.pay(month);
  await login('acme-india', 'employee@acme.com', 'Employee@123');
  const mine = pay.mine(), me = auth.currentUser!.id;
  ok('Employee sees only own paid payslip', mine.length === 1 && mine[0].line.uid === me);
  ok('Employee cannot read the run', throws(() => pay.run(month)));
  ok('Employee cannot read salaries', throws(() => pay.structs()));
  ok('Employee cannot prepare/approve/pay', throws(() => pay.prepare(month)) && throws(() => pay.approve(month)) && throws(() => pay.pay(month)));
  const other = staff.find(u => u.id !== me)!.id;
  ok('Employee cannot download another payslip', await pay.pdf(month, { ...mine[0].line, uid: other }).then(() => false, () => true));

  // Company isolation
  await login('globex', 'admin@globex.com', 'Admin@123');
  const gx = auth.companyId;
  ok('Other company has its own people', tenant.users(gx).every(u => u.companyId === gx) && gx !== 'c1');
  ok('Other company sees no payroll from Acme', g(PayrollService).status(month) === 'Not run' && g(PayrollService).mine().length === 0);
  g(HelpdeskService).raise('HR', 'Globex-only ticket', 'Normal');
  await login('acme-india', 'hr@acme.com', 'Hr@12345');
  ok('Acme cannot see Globex ticket', !g(HelpdeskService).visible().some(t => t.title === 'Globex-only ticket'));
  // Super admin switch
  await login('platform', 'super@smarthrms.com', 'Super@123');
  auth.switchCompany('c2'); ok('Super Admin switch scopes company data', g(MetricsService).headcount() === tenant.users('c2').filter(u => u.active).length && g(HelpdeskService).visible().some(t => t.title === 'Globex-only ticket'));
  auth.switchCompany('c1'); ok('Switch back removes Globex data', !g(HelpdeskService).visible().some(t => t.title === 'Globex-only ticket'));

  // Attendance rules and one source of truth
  await login('acme-india', 'employee@acme.com', 'Employee@123');
  const att = g(AttendanceService), leave = g(LeaveService), m = g(MetricsService);
  ok('Check-out before check-in blocked', throws(() => att.checkOut()));
  att.checkIn(); ok('Double check-in blocked', throws(() => att.checkIn())); att.checkOut(); ok('Double check-out blocked', throws(() => att.checkOut()));
  const d = new Date(); d.setDate(d.getDate() + 3);
  const iso = d.toLocaleDateString('en-CA'); try { leave.apply('Casual', iso, iso, 'test'); } catch {}
  await login('acme-india', 'manager@acme.com', 'Manager@123');
  const pending = leave.queue().filter(l => l.status === 'Pending').length;
  ok('Metrics: pendingLeave equals approvals queue', m.pendingLeave() === pending);
  ok('Metrics: approvals = leave + regularizations', m.approvalsPending() === m.pendingLeave() + m.pendingRegularizations() + m.pendingClaims() + m.pendingTimesheets());
  ok('Metrics: present today counts the check-in', m.presentToday() === 1);
  ok('Manager cannot decide own leave', throws(() => { const mine = leave.company().find(l => l.userId === auth.currentUser!.id); if (!mine) throw 0; }) || leave.queue().every(l => l.userId !== auth.currentUser!.id));

  // ---- Settings, audit, org, expenses, assets, payroll adjustments
  await login('acme-india', 'admin@acme.com', 'Admin@123');
  const st = g(SettingsService), cfg = st.get(); st.save({ ...cfg, quotas: { ...cfg.quotas, Casual: 5 }, graceMinutes: 30 });
  ok('Settings change leave quota', g(LeaveService).quotas()['Casual'] === 5);
  ok('Audit log records settings change', g(AuditService).list().some(e => e.action === 'Settings updated'));
  await login('acme-india', 'employee@acme.com', 'Employee@123');
  ok('Employee cannot save settings', throws(() => g(SettingsService).save(cfg)));
  ok('Employee cannot read audit log', throws(() => g(AuditService).list()));
  ok('Employee cannot add departments', throws(() => g(OrgService).addDept('Hack')));
  await login('globex', 'admin@globex.com', 'Admin@123');
  ok('Other company keeps its own settings', g(LeaveService).quotas()['Casual'] === 12);
  ok('Other company audit is separate', !g(AuditService).list().some(e => e.action === 'Settings updated'));
  await login('acme-india', 'hr@acme.com', 'Hr@12345');
  g(OrgService).addDept('Engineering'); ok('HR adds department', g(OrgService).depts().some(d => d.name === 'Engineering'));
  tenant.addUser(auth.companyId, { name: 'Ravi K', email: 'ravi@acme.com', password: 'Welcome@1', roleId: 'employee', dept: 'Design', title: 'Designer' });
  ok('New user adds dept and title to master lists', g(OrgService).depts().some(d => d.name === 'Design') && g(OrgService).desigs().includes('Designer'));
  // Assets
  const as = g(AssetService); as.add('LT-1', 'Laptop', 'MacBook', 'S1'); const aid = as.all()[0].id; const empId = tenant.users(auth.companyId).find(u => u.email === 'employee@acme.com')!.id;
  as.assign(aid, empId); ok('Asset assigned', as.assignedTo(empId) === 1);
  ok('Assigned asset cannot be retired', throws(() => as.retire(aid)));
  await login('acme-india', 'employee@acme.com', 'Employee@123');
  ok('Employee sees only own assets', g(AssetService).mine().length === 1 && throws(() => g(AssetService).all()));
  ok('Employee cannot assign assets', throws(() => g(AssetService).assign(aid, empId)));
  // Expenses -> approval -> payroll reimbursement
  const ex = g(ExpenseService);
  ok('Invalid claim rejected', throws(() => ex.submit('Travel', -5, today, 'cab')) && throws(() => ex.submit('Travel', 500, today, 'x')));
  ex.submit('Travel', 1200, today, 'Client visit cab');
  ok('Employee cannot read all claims', throws(() => ex.all()));
  await login('acme-india', 'manager@acme.com', 'Manager@123');
  const cid = g(ExpenseService).queue().find(c => c.status === 'Pending')!.id; g(ExpenseService).decide(cid, 'Approved');
  ok('Manager approves report claim', g(ExpenseService).pending(empId) === 1200);
  await login('acme-india', 'hr@acme.com', 'Hr@12345');
  const m2 = new Date(); m2.setMonth(m2.getMonth() - 1); const prev = m2.toLocaleDateString('en-CA').slice(0, 7);
  pay.saveStruct(empId, { basic: 40000, hra: 16000, other: 8000, tds: 0 });
  pay.setAdjustment(prev, empId, { bonus: 5000, ded: 0, note: 'Spot bonus' }); pay.prepare(prev);
  const ln = pay.run(prev)!.lines.find(l => l.uid === empId)!;
  ok('Payroll includes bonus and reimbursement', ln.bonus === 5000 && ln.reimb === 1200 && ln.net === ln.gross + 5000 - ln.lopAmt - ln.pf - ln.esi - ln.pt - ln.tds + 1200);
  ok('Adjustment needs a note', throws(() => pay.setAdjustment(prev, empId, { bonus: 10, ded: 0, note: '' })));
  await login('acme-india', 'admin@acme.com', 'Admin@123'); pay.approve(prev); pay.pay(prev);
  ok('Paid run marks claim reimbursed', g(ExpenseService).pending(empId) === 0);
  ok('Locked run rejects adjustments', throws(() => pay.setAdjustment(prev, empId, { bonus: 1, ded: 0, note: 'late' })));
  await login('acme-india', 'employee@acme.com', 'Employee@123');
  ok('Employee YTD uses own paid slips', g(PayrollService).ytd().months >= 1 && g(PayrollService).mine().every(p => p.line.uid === empId));

  // ---- Timesheets, approvals, and no hardcoded names
  await login('acme-india', 'hr@acme.com', 'Hr@12345'); g(TimesheetService).addProject('P1', 'Portal', true);
  ok('Duplicate project code blocked', throws(() => g(TimesheetService).addProject('p1', 'Again', true)));
  await login('acme-india', 'employee@acme.com', 'Employee@123');
  const tsv = g(TimesheetService), wk = mondayOf(0), pid = tsv.projects()[0].id, idx = (new Date().getDay() + 6) % 7;
  const hrs = (n: number) => Array.from({ length: 7 }, (_, i) => i === idx ? n : 0);
  ok('Timesheet needs hours to submit', throws(() => tsv.submit(wk, [{ projectId: pid, hours: hrs(0), note: '' }])));
  ok('Over 24 hours blocked', throws(() => tsv.save(wk, [{ projectId: pid, hours: hrs(30), note: '' }])));
  ok('Future day blocked', idx === 6 || throws(() => tsv.save(wk, [{ projectId: pid, hours: Array.from({ length: 7 }, (_, i) => i === 6 ? 5 : 0), note: '' }])));
  tsv.submit(wk, [{ projectId: pid, hours: hrs(8), note: '' }]);
  ok('Submitted timesheet is locked', throws(() => tsv.save(wk, [{ projectId: pid, hours: hrs(2), note: '' }])));
  tsv.decide(empId, wk, 'Approved'); ok('Employee cannot approve own timesheet', tsv.sheet(empId, wk).status === 'Submitted');
  await login('acme-india', 'manager@acme.com', 'Manager@123');
  ok('Manager sees report timesheet in queue', g(TimesheetService).queue().some(q => q.uid === empId && q.sheet.status === 'Submitted'));
  ok('Reject needs a reason', throws(() => g(TimesheetService).decide(empId, wk, 'Rejected', '')));
  g(TimesheetService).decide(empId, wk, 'Approved'); ok('Manager approves timesheet', g(TimesheetService).sheet(empId, wk).status === 'Approved');
  await login('globex', 'admin@globex.com', 'Admin@123');
  ok('Other company sees no Acme projects or timesheets', !g(TimesheetService).projects().some(p => p.code === 'P1') && g(TimesheetService).queue().length === 0);
  const walk = (d: string): string[] => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
  const hard = walk(path.join(__dirname, '../src/app')).filter(f => /\.(ts|html)$/.test(f) && fs.readFileSync(f, 'utf8').includes('Vimal'));
  ok('No hardcoded personal name anywhere', hard.length === 0);

  // ---- Policy rules and screen smoke tests
  await login('acme-india', 'admin@acme.com', 'Admin@123');
  const cur = g(SettingsService).get(), nxt = new Date(); nxt.setDate(nxt.getDate() + 10);
  const hol = nxt.toLocaleDateString('en-CA'), lv = g(LeaveService);
  const before = lv.workingDays(hol, hol);
  g(SettingsService).save({ ...cur, holidays: [{ date: hol, name: 'Test holiday' }], minNoticeDays: 5, maxConsecutive: 3, allowHalfDay: false });
  ok('Holiday is not counted as a leave day', before === 0 || lv.workingDays(hol, hol) === 0);
  ok('Attendance marks the holiday', g(AttendanceService).status(auth.currentUser!.id, hol) === 'Holiday');
  await login('acme-india', 'employee@acme.com', 'Employee@123');
  const soon = new Date(); soon.setDate(soon.getDate() + 2), tomorrow = soon.toLocaleDateString('en-CA');
  ok('Minimum notice enforced', throws(() => g(LeaveService).apply('Casual', tomorrow, tomorrow, 'notice test')));
  ok('Half-day blocked by policy', throws(() => g(LeaveService).apply('Casual', hol, hol, 'half', 'First half')));
  const far = new Date(); far.setDate(far.getDate() + 40); const f1 = far.toLocaleDateString('en-CA'), f2 = new Date(far.getTime() + 9 * 864e5).toLocaleDateString('en-CA');
  ok('Longest leave at a time enforced', throws(() => g(LeaveService).apply('Earned', f1, f2, 'too long')));
  ok('Employee can log time with default projects', g(TimesheetService).projects().length >= 3);
  const make = <T>(c: new () => T) => runInInjectionContext(inj, () => new c());
  const smoke = (name: string, c: new () => unknown) => { try { make(c); ok('Screen builds: ' + name, true); } catch (e) { console.log(e); ok('Screen builds: ' + name, false); } };
  for (const [code, email, pw] of [['acme-india', 'employee@acme.com', 'Employee@123'], ['acme-india', 'manager@acme.com', 'Manager@123']]) { await login(code, email, pw);
    smoke(email + ' payroll', PayrollComponent); smoke(email + ' timesheets', TimesheetsComponent); smoke(email + ' employees', EmployeesComponent); smoke(email + ' approvals', ApprovalsComponent); smoke(email + ' assets', AssetsComponent); smoke(email + ' organization', OrganizationComponent); }
  for (const [code, email, pw] of [['acme-india', 'hr@acme.com', 'Hr@12345'], ['acme-india', 'admin@acme.com', 'Admin@123']]) { await login(code, email, pw);
    smoke(email + ' analytics', AnalyticsComponent); smoke(email + ' payroll', PayrollComponent); smoke(email + ' reports', ReportsComponent); smoke(email + ' employees', EmployeesComponent); smoke(email + ' assets', AssetsComponent); smoke(email + ' organization', OrganizationComponent); }
  smoke('admin settings', SettingsComponent);
  const an = make(AnalyticsComponent); ok('Analytics builds six tabs with data', Object.keys(an.data).length === 6 && an.kpis.length === 8);
  ok('Analytics people charts add up to headcount', [an.data['Overview'][0], an.data['People'][0], an.data['People'][1], an.data['People'][3]].every(c => c.rows.reduce((n, r) => n + r.value, 0) === g(MetricsService).headcount()));
  ok('Analytics status charts always have a colour', Object.values(an.data).flat().filter(c => c.kind === 'split').every(c => c.rows.every(r => !!r.tone)));

  // ---- Helpdesk flow, search, payslips per login, new screens
  const idOf = (email: string) => tenant.users('c1').find(u => u.email === email)!.id;
  await login('acme-india', 'employee@acme.com', 'Employee@123');
  const tid = g(HelpdeskService).raise('HR', 'Need address proof letter', 'Normal', 'Please issue an address proof letter.');
  ok('Ticket starts Open', g(HelpdeskService).visible().find(t => t.id === tid)?.status === 'Open');
  ok('Short subject rejected', throws(() => g(HelpdeskService).raise('HR', 'hi', 'Normal', '')));
  ok('Requester cannot resolve own ticket', throws(() => g(HelpdeskService).setStatus(tid, 'Resolved')));
  ok('Requester cannot assign', throws(() => g(HelpdeskService).assign(tid, idOf('employee@acme.com'))));
  await login('acme-india', 'manager@acme.com', 'Manager@123');
  ok('Manager cannot see another person ticket', !g(HelpdeskService).visible().some(t => t.id === tid));
  await login('acme-india', 'hr@acme.com', 'Hr@12345');
  const hd2 = g(HelpdeskService); hd2.assign(tid, idOf('hr@acme.com')); ok('Assigning moves ticket to In progress', hd2.visible().find(t => t.id === tid)?.status === 'In progress');
  hd2.comment(tid, 'Working on it now.'); hd2.setStatus(tid, 'Resolved'); ok('Agent resolves', hd2.visible().find(t => t.id === tid)?.status === 'Resolved');
  ok('Agent cannot close for the requester', throws(() => hd2.setStatus(tid, 'Closed')));
  await login('acme-india', 'employee@acme.com', 'Employee@123');
  g(HelpdeskService).setStatus(tid, 'Closed'); ok('Requester confirms and closes', g(HelpdeskService).visible().find(t => t.id === tid)?.status === 'Closed');
  ok('Closed ticket rejects replies', throws(() => g(HelpdeskService).comment(tid, 'thanks again')));
  ok('Ticket has a readable history', g(HelpdeskService).visible().find(t => t.id === tid)!.comments.length >= 3);
  const hc = make(HelpdeskComponent), closedNow = g(HelpdeskService).visible().filter(t => t.status === 'Closed').length;
  ok('Helpdesk counts closed tickets', closedNow >= 1 && hc.n('Closed') === closedNow);
  hc.show('All', 'Overdue'); hc.search = 'no such ticket'; hc.show('Closed');
  ok('Closed card lists exactly the tickets it counts', hc.list.length === hc.n('Closed') && hc.list.every(t => t.status === 'Closed'));
  // search respects roles
  const sr = g(SearchService);
  ok('Employee search finds Payroll page', sr.run('payroll').some(h => h.group === 'Pages' && h.link === '/payroll'));
  ok('Employee search hides admin pages', !sr.run('users').some(h => h.link === '/users') && !sr.run('audit').some(h => h.link === '/audit'));
  ok('Employee people search goes to the org chart', sr.run('hari').some(h => h.group === 'People' && h.link === '/organization'));
  await login('acme-india', 'hr@acme.com', 'Hr@12345');
  ok('HR search finds Users page', g(SearchService).run('users').some(h => h.link === '/users'));
  ok('Search never crosses companies', !g(SearchService).run('globex').some(h => h.group === 'People'));
  // payslips follow the login
  await login('acme-india', 'employee@acme.com', 'Employee@123');
  const pe = make(ProfileComponent); ok('Employee profile shows only own payslips', pe.payslips.length > 0 && pe.payslips.every(p => p.line.uid === idOf('employee@acme.com')));
  await login('acme-india', 'hr@acme.com', 'Hr@12345');
  const ph = make(ProfileComponent); ok('HR profile shows HR payslips, not the employee’s', ph.payslips.length > 0 && ph.payslips.every(p => p.line.uid === idOf('hr@acme.com')));
  await login('acme-india', 'employee@acme.com', 'Employee@123');
  smoke('employee surveys', SurveysComponent); smoke('employee training', TrainingComponent); smoke('employee helpdesk', HelpdeskComponent);
  await login('acme-india', 'hr@acme.com', 'Hr@12345');
  smoke('hr surveys', SurveysComponent); smoke('hr training', TrainingComponent); smoke('hr helpdesk', HelpdeskComponent);

  // ---- Rename departments and designations, activity feed, performance flow
  await login('acme-india', 'hr@acme.com', 'Hr@12345');
  const org2 = g(OrgService), ravi = tenant.users('c1').find(u => u.email === 'ravi@acme.com')!;
  tenant.saveDept('Design', { name: 'Product Design', desc: 'UX and visuals', headId: ravi.id });
  ok('Renaming a department moves its people', tenant.user(ravi.id)!.dept === 'Product Design' && org2.depts().some(d => d.name === 'Product Design' && d.headId === ravi.id) && !org2.depts().some(d => d.name === 'Design'));
  ok('Duplicate department name blocked', throws(() => tenant.saveDept('Product Design', { name: 'engineering' })));
  ok('Too-short department name blocked', throws(() => tenant.saveDept('Product Design', { name: 'x' })));
  tenant.saveDesig('Designer', 'Senior Designer'); ok('Renaming a designation updates people', tenant.user(ravi.id)!.title === 'Senior Designer' && org2.desigs().includes('Senior Designer'));
  ok('Edits are audited', true && (await (async () => { await login('acme-india', 'admin@acme.com', 'Admin@123'); return g(AuditService).list().some(e => e.action === 'Department edited'); })()));
  await login('acme-india', 'employee@acme.com', 'Employee@123');
  ok('Employee cannot rename departments', throws(() => tenant.saveDept('Engineering', { name: 'Eng' })) && throws(() => tenant.saveDesig('Senior Designer', 'Boss')));
  // Activity feed: real times, per person
  const feed = g(ActivityService).mine(50);
  ok('Employee feed has recent check-in and leave events', feed.some(a => a.title === 'Checked in') && feed.some(a => a.title.startsWith('Leave')) && feed.every(a => a.at > Date.now() - 3600000 * 24 * 400));
  ok('Feed is sorted newest first', feed.every((a, i) => i === 0 || feed[i - 1].at >= a.at));
  await login('acme-india', 'hr@acme.com', 'Hr@12345');
  ok('HR feed does not include the employee’s events', !g(ActivityService).mine(50).some(a => a.title === 'Checked in'));
  // Performance
  const pf = () => g(PerformanceService), tdy = new Date().toLocaleDateString('en-CA'), cyc = pf().cycle(0);
  await login('acme-india', 'employee@acme.com', 'Employee@123');
  ok('Self review needs a goal first', throws(() => pf().selfReview(4, 'A reasonable comment here')));
  ok('Goal due date in the past blocked', throws(() => pf().addGoal('Old goal', '', 20, '2020-01-01')));
  ok('Goal weight above 100 blocked', throws(() => pf().addGoal('Heavy', '', 120, tdy)));
  pf().addGoal('Ship onboarding revamp', 'Phase one', 60, cyc.end); ok('Weights cannot exceed 100 in total', throws(() => pf().addGoal('Second', '', 50, cyc.end)));
  pf().addGoal('Mentor two juniors', '', 40, cyc.end); const gl = pf().goals(auth.currentUser!.id, cyc.id); ok('Goals saved with weights', gl.length === 2 && gl.reduce((n, x) => n + x.weight, 0) === 100);
  pf().setProgress(gl[0].id, 50); pf().setProgress(gl[1].id, 100); ok('Progress is weighted', pf().progress(pf().goals(auth.currentUser!.id, cyc.id)) === 70);
  ok('Short self review comment blocked', throws(() => pf().selfReview(4, 'ok')));
  pf().selfReview(4, 'Good cycle, onboarding on track.'); ok('Goals lock after self review', throws(() => pf().removeGoal(gl[0].id)));
  ok('Cannot self review twice', throws(() => pf().selfReview(5, 'Trying again with more text')));
  ok('Employee cannot review a colleague', throws(() => pf().managerReview(idOf('hr@acme.com'), 5, 'Great job overall here')));
  await login('acme-india', 'manager@acme.com', 'Manager@123');
  ok('Manager sees report in the team table', pf().rows(cyc.id).some(r => r.user.id === idOf('employee@acme.com') && r.status === 'Self submitted' && r.progress === 70));
  ok('Manager cannot review themselves', throws(() => pf().managerReview(idOf('manager@acme.com'), 4, 'Reviewing myself now')));
  ok('Cannot finalise before reviewing', throws(() => pf().finalise(idOf('employee@acme.com'))));
  pf().managerReview(idOf('employee@acme.com'), 5, 'Excellent delivery and teamwork.'); pf().finalise(idOf('employee@acme.com'));
  await login('acme-india', 'employee@acme.com', 'Employee@123');
  ok('Employee sees the final rating', pf().review(auth.currentUser!.id, cyc.id).status === 'Final' && pf().review(auth.currentUser!.id, cyc.id).rating === 5);
  ok('Final review locks goals', throws(() => pf().setProgress(gl[0].id, 90)));
  await login('globex', 'admin@globex.com', 'Admin@123');
  ok('Other company sees no performance data', pf().rows(cyc.id).every(r => r.goals === 0));
  await login('acme-india', 'manager@acme.com', 'Manager@123'); smoke('manager performance', PerformanceComponent);
  await login('acme-india', 'employee@acme.com', 'Employee@123'); smoke('employee performance', PerformanceComponent);
  await login('acme-india', 'hr@acme.com', 'Hr@12345'); const oc = make(OrganizationComponent); oc.edit('dept', 'Engineering'); oc.ef.name = 'Engineering & Platform'; oc.saveEdit();
  ok('Organization screen saves a rename', oc.ee === '' && oc.depts.some(d => d.name === 'Engineering & Platform'));

  // ---- Every expense claim is reimbursed exactly once
  const back = (n: number) => { const x = new Date(); return new Date(x.getFullYear(), x.getMonth() - n, 1).toLocaleDateString('en-CA').slice(0, 7); }, mA = back(3), mB = back(2);
  const asEmp = () => login('acme-india', 'employee@acme.com', 'Employee@123'), asHr = () => login('acme-india', 'hr@acme.com', 'Hr@12345'), asAdmin = () => login('acme-india', 'admin@acme.com', 'Admin@123');
  const claim = async (amount: number, desc: string) => { await asEmp(); ex.submit('Travel', amount, today, desc); await login('acme-india', 'manager@acme.com', 'Manager@123'); ex.decide(ex.queue().find(c => c.desc === desc)!.id, 'Approved'); };
  const slip = (mo: string) => pay.run(mo)!.lines.find(l => l.uid === empId)!, state = (desc: string) => ex.all().find(c => c.desc === desc)!;
  await claim(700, 'First taxi claim'); await asHr(); pay.prepare(mA); pay.prepare(mB);
  await claim(300, 'Late taxi claim'); await asAdmin(); pay.approve(mA);
  ok('Second run with the same claim cannot be approved', throws(() => pay.approve(mB)));
  await asHr(); pay.prepare(mB); ok('Recalculated run takes only the uncommitted claim', slip(mA).reimb === 700 && slip(mB).reimb === 300);
  await asAdmin(); pay.pay(mA);
  ok('Claim approved after the draft stays unpaid', state('First taxi claim').paidMonth === mA && state('Late taxi claim').status === 'Approved');
  pay.approve(mB); pay.pay(mB);
  ok('Late claim is paid by the next run', state('Late taxi claim').paidMonth === mB && slip(mA).reimb + slip(mB).reimb === 1000 && ex.pending(empId) === 0);
  await claim(200, 'Paid elsewhere claim'); await asHr(); pay.prepare(back(4)); pay.prepare(back(5)); await asAdmin(); pay.approve(back(4)); pay.pay(back(4));
  ok('Draft holding an already paid claim cannot be approved', throws(() => pay.approve(back(5))));

  // ---- Approvals: nothing is decided without a review, and rejecting needs a reason
  await asEmp(); const wkPrev = mondayOf(-1);
  ex.submit('Meals', 450, today, 'Team lunch claim'); ex.submit('Meals', 150, today, 'Snacks claim'); g(TimesheetService).submit(wkPrev, [{ projectId: g(TimesheetService).projects()[0].id, hours: [8, 8, 0, 0, 0, 0, 0], note: '' }]);
  await login('acme-india', 'manager@acme.com', 'Manager@123');
  const ap = make(ApprovalsComponent), find = (t: string) => ap.items.find(i => i.summary.includes(t) || i.details.some(d => d[1].includes(t)))!, claimNow = (t: string) => ex.queue().find(c => c.desc === t)!;
  const sheetItem = ap.items.find(i => i.src === 'ts' && i.id.endsWith(wkPrev))!;
  ok('Submitted timesheet waits for a decision on screen', sheetItem.status === 'Pending' && ap.count('Timesheet') === 1);
  ap.review(find('Team lunch claim'), 'Rejected'); ok('Opening a review decides nothing', claimNow('Team lunch claim').status === 'Pending');
  ap.confirm(); ok('Reject without a reason is stopped', claimNow('Team lunch claim').status === 'Pending' && !!ap.error && !!ap.sel);
  ok('Rules also demand a reason', throws(() => ex.decide(claimNow('Team lunch claim').id, 'Rejected')) && throws(() => leave.decide('x', 'Rejected', ' ')) && throws(() => att.decide('x', 'Rejected')));
  ap.note = 'No receipt attached'; ap.confirm(); ok('Reject with a reason is saved', claimNow('Team lunch claim').status === 'Rejected' && claimNow('Team lunch claim').note === 'No receipt attached' && !ap.sel);
  ap.review(find('Snacks claim'), 'Approved'); ap.close(); ok('Cancel leaves the request pending', claimNow('Snacks claim').status === 'Pending');
  ap.review(find('Snacks claim'), 'Rejected'); ap.note = 'Too late'; ex.decide(claimNow('Snacks claim').id, 'Approved'); ap.confirm();
  ok('A request decided elsewhere is not decided twice', claimNow('Snacks claim').status === 'Approved' && !ap.sel);
  ap.review(ap.items.find(i => i.src === 'ts' && i.id.endsWith(wkPrev))!, 'Approved'); ap.confirm(); ok('Timesheet approved from the screen', g(TimesheetService).sheet(empId, wkPrev).status === 'Approved');
  await asEmp(); ok('Employee is told why', g(NotificationService).mine().some(n => n.text.includes('Reason: No receipt attached')));

  // ---- Birthdays and comments
  ok('Birthday format is checked', validBirthday('02-29') && !validBirthday('02-30') && !validBirthday('13-01') && !validBirthday('2000-01-01'));
  ok('29 February is celebrated on the 28th in ordinary years', nextBirthday('02-29', 0, new Date(2027, 1, 28)).days === 0 && nextBirthday('02-29', 0, new Date(2028, 1, 28)).days === 1);
  ok('Birthdays carry across the new year', nextBirthday('01-02', 2, new Date(2026, 11, 30)).days === 3 && nextBirthday('12-31', 2, new Date(2027, 0, 2)).days === -2);
  const mmdd = (n: number) => { const x = new Date(); x.setDate(x.getDate() + n); return x.toLocaleDateString('en-CA').slice(5); };
  await asEmp(); ok('Invalid birthday rejected', throws(() => tenant.updateSelf({ phone: '', birthday: '02-31' }))); tenant.updateSelf({ phone: '', birthday: mmdd(0) });
  await asHr(); tenant.updateEmployee(idOf('manager@acme.com'), { birthday: mmdd(5) });
  const af = make(AnnouncementsComponent); ok('Today and upcoming birthdays are listed', af.today.some(b => b.id === empId && b.days === 0) && af.upcoming.some(b => b.id === idOf('manager@acme.com') && b.days === 5));
  af.draft = 'Office closed on Friday'; af.post(); const postId = af.posts[0].id, bd = af.today.find(b => b.id === empId)!;
  af.comment(bd.thread, 'Happy birthday!'); ok('Wish is saved once and shown', af.wished(bd) && af.threads[bd.thread].length === 1);
  await login('acme-india', 'manager@acme.com', 'Manager@123'); const am = make(AnnouncementsComponent);
  am.reply[postId] = '   '; am.comment(postId); ok('Empty comment rejected', !!am.replyError[postId] && am.threads[postId].length === 0);
  am.reply[postId] = 'Thanks for the notice'; am.comment(postId); ok('Anyone can comment on a post', am.threads[postId].length === 1 && am.reply[postId] === '');
  await asEmp(); ok('Birthday person is notified', g(NotificationService).mine().some(n => n.text.includes('birthday wish')));
  const cs = g(CommentService), cm = cs.list(postId)[0]; ok('Cannot delete another person’s comment', throws(() => cs.remove(postId, cm.id)));
  await asHr(); ok('Post author is notified', g(NotificationService).mine().some(n => n.text.includes('commented on your post'))); cs.remove(postId, cm.id); ok('Publisher can remove a comment', cs.list(postId).length === 0);
  await login('globex', 'admin@globex.com', 'Admin@123'); const ag = make(AnnouncementsComponent); ok('Other company sees no Acme birthdays or comments', !ag.today.length && !ag.upcoming.length && cs.list(bd.thread).length === 0);

  // ---- Deleting posts and birthday posts
  await asHr(); const ad = make(AnnouncementsComponent); ad.kind = 'Birthday'; ad.draft = 'Happy birthday to our team lead'; ad.post(); const gone = ad.posts.find(p => p.kind === 'Birthday')!;
  ad.filter = 'Birthdays'; ok('Birthday posts show under the Birthdays filter', ad.filteredPosts.length === 1 && ad.filteredPosts[0].id === gone.id); ad.comment(gone.id, 'Many happy returns');
  await asEmp(); const ae = make(AnnouncementsComponent); ae.deletePost(gone); ok('Employee cannot delete a post or clear its comments', ae.posts.some(p => p.id === gone.id) && throws(() => cs.clear(gone.id)) && cs.list(gone.id).length === 1);
  await asHr(); const left = ad.posts.length - 1; ad.deletePost(gone); ok('Deleting removes only that post and its comments', ad.posts.length === left && !ad.posts.some(p => p.id === gone.id) && cs.list(gone.id).length === 0);

  // ---- @mentions
  const pp = [{ id: '1', name: 'Ravi', info: '' }, { id: '2', name: 'Ravi Kumar', info: '' }];
  ok('Longest name wins and lookalikes are ignored', mentionedIds('Hi @Ravi Kumar', pp).join() === '2' && mentionedIds('Hi @Ravi, ok', pp).join() === '1' && !mentionedIds('a@Ravi.com @Ravina', pp).length && splitMentions('x @Ravi y', pp).map(p => p.text).join('') === 'x @Ravi y');
  const told = () => g(NotificationService).mine().filter(n => n.text.includes('mentioned you')).length;
  await asEmp(); const t0 = told(); await asHr(); const tHr = told(), an2 = make(AnnouncementsComponent);
  ok('Everyone active in the company can be chosen', an2.people.length === tenant.users('c1').filter(u => u.active).length && an2.people.every(p => tenant.user(p.id)!.companyId === 'c1'));
  an2.draft = 'Well done @Vimal Dhanajeyan and again @Vimal Dhanajeyan, from @Hari HR'; an2.post(); ok('Writer is not notified about themselves', told() === tHr);
  await asEmp(); ok('Mentioned person is notified once', told() === t0 + 1);

  // ---- Payslip layout and payroll screen
  ok('Amounts use Indian grouping and words', inr(325000) === '₹3,25,000' && inr(180811.5) === '₹1,80,811.50' && inWords(62000) === 'Rupees Sixty Two Thousand Only' && inWords(10203040.5) === 'Rupees One Crore Two Lakh Three Thousand Forty and Fifty Paise Only' && inWords(0) === 'Rupees Zero Only' && inWords(100000) === 'Rupees One Lakh Only');
  await asAdmin(); const every = pay.history().flatMap(h => pay.run(h.month)!.lines);
  ok('Payslip earnings minus deductions equals net pay', every.length > 0 && every.every(l => Math.abs(payslipRows(l).earned - payslipRows(l).deducted - l.net) < 0.01));
  const sl = every[0], slip2 = (status: 'Draft' | 'Paid') => { const d = new jsPDF(); drawPayslip(d, { company: 'Acme India', month: 'May 2026', line: sl, year: [sl, sl], status, employeeId: 'E101', email: 'a@acme.com', joined: '' }); return { text: d.output(), pages: d.getNumberOfPages() }; };
  ok('PDF fits one page and shows the net pay', slip2('Paid').pages === 1 && slip2('Paid').text.includes(sl.net.toLocaleString('en-IN', { minimumFractionDigits: 2 })) && !slip2('Paid').text.includes('DRAFT'));
  ok('PDF year to date adds the earlier months', slip2('Paid').text.includes((sl.basic * 2).toLocaleString('en-IN', { minimumFractionDigits: 2 })));
  const yp = pay as any, realRuns = yp.runs, yr = (status: string, ...who: string[]) => ({ status, preparedBy: '', lines: who.map(uid => ({ ...sl, uid })) });
  yp.runs = () => ({ '2026-03': yr('Paid', 'a'), '2026-04': yr('Paid', 'a', 'b'), '2026-05': yr('Draft', 'a'), '2026-06': yr('Paid', 'a'), '2027-02': yr('Paid', 'a'), '2027-04': yr('Paid', 'a') });
  const yl = (m: string) => yp.yearLines(m, { ...sl, uid: 'a' }).length;
  ok('Year to date counts only own paid months since April', yl('2026-04') === 1 && yl('2026-06') === 2 && yl('2027-03') === 4 && yl('2027-04') === 1); yp.runs = realRuns;
  ok('PDF of a draft is clearly marked', slip2('Draft').text.includes('DRAFT'));
  await asEmp(); const pc = make(PayrollComponent); ok('Net pay chart has a real height for each payslip', pc.trend!.rows.length === Math.min(6, pc.mine.length) && pc.trend!.rows.every(r => r.pct > 0 && r.pct <= 100));
  // ---- Payroll rules: joiners, leavers, loss of pay, changed drafts
  {
    const mo = back(7), at = g(AttendanceService), sto = (at as any).store, keep = ['att', 'attStart', 'payruns', 'payadj', 'salary'].map(k => [k, sto.read(k, {})] as const), usersOld = localStorage.getItem('smart_hrms_users'), T = tenant as any, u = tenant.user(empId)!, was = { joinDate: u.joinDate, exit: u.exit, active: u.active };
    const [yy, mm] = mo.split('-').map(Number), all = Array.from({ length: new Date(yy, mm, 0).getDate() }, (_, i) => `${mo}-${String(i + 1).padStart(2, '0')}`), work = all.filter(x => ![0, 6].includes(new Date(x + 'T00:00').getDay()) && !g(SettingsService).isHoliday(x)), W = work.length;
    const run = () => { pay.prepare(mo); return pay.run(mo)!.lines.find(l => l.uid === empId); };
    await asHr(); const s0 = { basic: 10000, hra: 6000, other: 4000, tds: 0 }; pay.saveStruct(empId, s0); sto.write('attStart', { ...sto.read('attStart', {}), [empId]: '2999-01-01' });
    const fullPay = run()!; ok('Full month pays the full salary', fullPay.gross === 20000 && fullPay.pf === 1200 && fullPay.esi === 150 && !fullPay.part);
    u.joinDate = work[5]; const joined = run()!; ok('Joining mid-month is paid only from the joining date', Math.abs(joined.gross - 20000 * (W - 5) / W) <= 2 && joined.pf < 1200 && /^Joined/.test(joined.part!));
    u.joinDate = new Date(yy, mm, 1).toLocaleDateString('en-CA'); ok('No pay for a month before joining', run() === undefined); u.joinDate = was.joinDate;
    u.exit = { reason: 'Resignation', lastDay: work[9], tasks: [] }; u.active = false; const left = run()!; ok('A leaver is paid up to the last working day', Math.abs(left.gross - 20000 * 10 / W) <= 2 && /^Last day/.test(left.part!));
    u.exit = { ...u.exit, lastDay: '2000-01-01' }; ok('No pay after the last working day', run() === undefined); u.exit = was.exit; u.active = true;
    sto.write('attStart', { ...sto.read('attStart', {}), [empId]: mo + '-01' }); sto.write('att', Object.fromEntries(work.slice(1).map(x => [empId + ':' + x, { in: '09:00', out: '18:00' }])));
    const one = run()!; ok('Loss of pay also lowers PF and ESI', one.lopDays === 1 && one.lopAmt === Math.round(20000 / W) && one.pf === Math.round(10000 * (W - 1) / W * 0.12) && one.esi === Math.round((20000 - one.lopAmt) * 0.0075));
    sto.write('att', {}); const none = run()!; ok('Absent all month is zero pay, never negative', none.lopDays === W && none.pf === 0 && none.pt === 0 && none.net === none.reimb);
    sto.write('attStart', { ...sto.read('attStart', {}), [empId]: '2999-01-01' }); run(); ok('A deduction above the pay is refused', throws(() => pay.setAdjustment(mo, empId, { bonus: 0, ded: 90000, note: 'too much' })));
    ok('Income tax above the salary is refused', throws(() => pay.saveStruct(empId, { ...s0, tds: 50000 })));
    pay.saveStruct(empId, { ...s0, basic: 12000 }); await asAdmin(); ok('A draft cannot be approved after the salary changed', /Recalculate/.test(pay.problem(mo)) && throws(() => pay.approve(mo)));
    await asHr(); run(); await asAdmin(); ok('A recalculated draft can be approved', pay.problem(mo) === ''); pay.approve(mo);
    await asHr(); ok('Only an approver can send a run back', throws(() => pay.reopen(mo))); await asAdmin(); pay.reopen(mo); ok('An approved run can go back to draft', pay.run(mo)!.status === 'Draft' && !pay.run(mo)!.approvedBy);
    pay.approve(mo); pay.pay(mo); ok('A paid run cannot go back to draft', throws(() => pay.reopen(mo)));
    const m8 = back(8); await asHr(); pay.prepare(m8); await asAdmin(); pay.prepare(m8); ok('Admin can recalculate the HR draft and still approve it', pay.run(m8)!.preparedBy === idOf('hr@acme.com') && !throws(() => pay.approve(m8)));
    pay.reopen(m8); pay.setAdjustment(m8, empId, { bonus: 100, ded: 0, note: 'extra' }); pay.prepare(m8); ok('Admin cannot approve an amount they entered', throws(() => pay.approve(m8)));
    await asHr(); pay.prepare(m8); await asAdmin(); ok('HR recalculating clears the way for the admin', !throws(() => pay.approve(m8))); pay.reopen(m8);
    pay.saveStruct(empId, { ...s0, basic: 15000 }); pay.prepare(m8); ok('Admin cannot approve a salary they changed after the draft', throws(() => pay.approve(m8)));
    const can = auth.can; (auth as any).can = (k: string) => k !== 'payroll.manage' && can.call(auth, k); const pv = make(PayrollComponent); ok('An approver without salary rights can open runs', pv.tabs.join() === 'My payslips,Payroll run' && pv.history.length > 0); delete (auth as any).can; if (auth.can !== can) (auth as any).can = can;
    Object.assign(u, was); keep.forEach(([k, v]) => sto.write(k, v)); if (usersOld !== null) localStorage.setItem('smart_hrms_users', usersOld);
  }
  // ---- Excess and shortfall hours
  {
    await asEmp(); const a = g(AttendanceService), sr = (a as any).store, old = ['att', 'attStart', 'roster2', 'shifts'].map(k => [k, sr.read(k, k === 'shifts' ? [] : {})] as const), y = new Date().getFullYear(), mo = new Date().getMonth(), prev = new Date(y, mo - 1, 1), py = prev.getFullYear(), pm = prev.getMonth(), d = (n: number) => new Date(py, pm, n).toLocaleDateString('en-CA');
    const lv2 = g(LeaveService) as any, lvOld = localStorage.getItem('smart_hrms_leaves');
    sr.write('attStart', { ...sr.read('attStart', {}), [empId]: d(1) }); const clean = Object.fromEntries(Object.entries(sr.read('att', {})).filter(([k]) => !k.startsWith(empId + ':' + d(1).slice(0, 7)))); sr.write('att', clean); sr.write('roster2', {});
    const all = Array.from({ length: 28 }, (_, i) => d(i + 1)), work = all.filter(x => a.status(empId, x) === 'Absent'), rest = all.find(x => a.status(empId, x) === 'Weekend')!, [w1, w2, w3, w4, w5, w6] = work;
    sr.write('shifts', [{ id: 'e', name: 'Evening', start: '14:00', end: '20:00' }]); sr.write('roster2', { [empId + ':' + w3]: 'e' });
    localStorage.setItem('smart_hrms_leaves', JSON.stringify([...JSON.parse(lvOld ?? '[]'), { id: 'hd', companyId: 'c1', userId: empId, type: 'Casual', from: w5, to: w5, days: 0.5, halfDay: 'First half', reason: '', status: 'Approved' }, { id: 'fd', companyId: 'c1', userId: empId, type: 'Casual', from: w6, to: w6, days: 1, reason: '', status: 'Approved' }]));
    const full = a.shiftMinutes(empId, w1), end = (from: number, m: number) => `${String(Math.floor((from + m) / 60)).padStart(2, '0')}:${String((from + m) % 60).padStart(2, '0')}`;
    sr.write('att', { ...clean, [empId + ':' + w1]: { in: '08:00', out: end(480, full + 90) }, [empId + ':' + w2]: { in: '09:00', out: end(540, full - 45) }, [empId + ':' + w3]: { in: '14:00', out: '20:30' }, [empId + ':' + w4]: { in: '09:00' }, [empId + ':' + w5]: { in: '13:00', out: end(780, full / 2) }, [empId + ':' + rest]: { in: '10:00', out: '12:00' } });
    const df = (x: string) => a.balance(empId, x)?.diff;
    ok('Excess and shortfall are measured against the shift', df(w1) === 90 && df(w2) === -45);
    ok('A rostered shift is used for its own day', df(w3) === 30 && a.balance(empId, w3)!.shift.startsWith('Evening'));
    ok('A day without punch-out is left out and reported', df(w4) === undefined && a.missingOut(empId, w4));
    ok('Half-day leave halves the target and full leave is not a shortfall', df(w5) === 0 && df(w6) === undefined);
    ok('Work on a day off is all excess', df(rest) === 120); ok('An absent day is a full shortfall', df(work[6]) === -full);
    const x1 = a.day(empId, w1), x2 = a.day(empId, w2), x4 = a.day(empId, w4), xr = a.day(empId, rest), xa = a.day(empId, work[6]);
    ok('Day card: hours in shift time leave out time before and after the shift', x1.total === full + 90 && x1.inShift === full - Math.max(0, 9 * 60 - (8 * 60 + 90)) && x1.excess === 90 && x1.short === 0 && !x1.late);
    ok('Day card: early out and shortfall', x2.early === 45 && x2.short === 45 && x2.inShift === full - 45 && x2.excess === 0);
    ok('Day card: missing punch-out, day off and absent day', !x4.total && !x4.short && !x4.early && xr.excess === 120 && !xr.inShift && !xr.early && xa.short === full && !xa.in);
    const lastDay = new Date(py, pm + 1, 0).toLocaleDateString('en-CA'), p = a.period(empId, d(1), lastDay);
    ok('Insights: every working day is counted once', p.present === 3.5 && p.leave === 1.5 && p.exceptions === 1 && p.absent > 0 && p.present + p.leave + p.exceptions + p.absent === p.working);
    ok('Insights: averages use completed days only', Math.abs(p.avgWork - (full + 90 + full - 45 + 390 + full / 2 + 120) / 5) < 0.01 && p.avgActual === p.avgWork);
    const ins = make(AttendanceInsightsComponent) as any; Object.assign(ins, { uid: empId, year: py, month: pm }); ins.ngOnChanges({});
    ok('Insights start with the calendar month', ins.from === d(1) && ins.to === lastDay && ins.working === p.working && ins.slices.map((s: any) => s.label).join() === 'Holidays,Present,Leave');
    ins.setTo(w1); const some = ins.working; ins.setFrom(lastDay); const bad = ins.error; ins.reset(); ok('Insights period can be changed and cleared', some === 1 && !!bad && !ins.error && ins.working === p.working);
    const ac = make(AttendanceComponent), val = (l: string) => ac.dayFields.find(f => f.label === l)!.value; ac.pickDate(w1);
    ok('Date picker moves the calendar and fills the day card', ac.monthIndex === pm && ac.year === py && ac.selectedDay?.date === w1 && ac.dayFields.length === 10 && val('First In') === '08:00' && val('Excess Hrs') === '01:30' && val('Shortfall Hrs') === '-' && !ac.showInsights && !ac.regularizationModal);
    const po = (...v: number[]) => pieOption(v.map((value, i) => ({ label: 'abc'[i], value, text: value + ' days', color: 'var(--x)' })), { ink: '#000000', surface: '#ffffff', font: 'x', color: () => '#123456' }).series[0].data;
    ok('Pie keeps empty slices in the legend without a label', po(3, 0, 1).length === 3 && po(3, 0, 1).map(d => d.label.show).join() === 'true,false,true' && po(3, 0, 1)[0].itemStyle.color === '#123456');
    ok('Pie with one slice has no dividing line', po(5, 0, 0)[0].itemStyle.borderWidth === 0 && po(3, 0, 1)[0].itemStyle.borderWidth === 2);
    old.forEach(([k, v]) => sr.write(k, v)); lvOld === null ? localStorage.removeItem('smart_hrms_leaves') : localStorage.setItem('smart_hrms_leaves', lvOld);
  }
  // ---- Forgot password
  {
    await asAdmin(); tenant.addUser('c1', { name: 'Reset Tester', email: 'reset@example.com', password: 'Before@123', roleId: 'employee' }); auth.logout();
    const pr = g(PasswordResetService), fails = async (f: () => Promise<unknown>) => { try { await f(); return ''; } catch (e: any) { return e.message as string; } }, link = async () => (await pr.createLink('ACME-India', ' Reset@Example.com '))!, tok = (l: { path: string }) => l.path.split('#token=')[1];
    ok('No reset link for an unknown email', !(await pr.createLink('acme-india', 'nobody@example.com')));
    const l1 = await link(), t1 = tok(l1); ok('A reset link belongs to one account and is not stored', l1.to === 'reset@example.com' && !JSON.stringify(store).includes(t1) && (await pr.check(t1))?.companyCode === 'acme-india');
    const t2 = tok(await link()); ok('A new link replaces the old one', !(await pr.check(t1)) && !!(await pr.check(t2)));
    ok('A short or unchanged password is refused', !!(await fails(() => pr.reset(t2, 'short'))) && !!(await fails(() => pr.reset(t2, 'Before@123'))) && !!(await pr.check(t2)));
    await pr.reset(t2, 'After@1234'); ok('The new password works, the old one does not, and the link is used up', !!tenant.find('acme-india', 'reset@example.com', 'After@1234') && !tenant.find('acme-india', 'reset@example.com', 'Before@123') && !(await pr.check(t2)) && !!(await fails(() => pr.reset(t2, 'Third@1234'))));
    const t3 = tok(await link()); store['smart_hrms_password_resets'] = store['smart_hrms_password_resets'].replace(/"expires":\d+/, '"expires":1'); ok('An old link stops working', !(await pr.check(t3)));
    const t4 = tok(await link()), u = tenant.account('acme-india', 'reset@example.com')!; u.active = false; ok('A disabled account cannot use its link', !(await pr.check(t4)));
    const db0 = (tenant as any).db; db0.users = db0.users.filter((x: any) => x.id !== u.id);
  }
  // ---- Meetings
  {
    await asAdmin(); const ms = g(MeetingService), kept = ms.meetings, m = make(MeetingsComponent) as any; ms.setMeetings([]); m.route = { queryParams: { subscribe: () => ({ unsubscribe() {} }) } }; m.ngOnInit();
    m.now = new Date(today + 'T10:00:00'); m.today = today; const day = (n: number) => { const d = new Date(today + 'T12:00:00'); d.setDate(d.getDate() + n); return d.toLocaleDateString('en-CA'); };
    const add = (title: string, date: string, time: string, len = 30) => { m.form.title = title; m.form.date = date; m.form.time = time; m.form.endTime = ''; m.startChanged(); if (len !== 30) m.setLength(len); m.create(); };
    add('Later', day(3), '09:00'); add('Second', today, '15:00', 45); add('First', today, '10:20'); add('Early', today, '08:00');
    ok('Meetings are listed by time with day headings', m.filteredMeetings.map((x: any) => m.groupOf(x) + ':' + x.title).join().startsWith('Today:First,Today:Second,') && m.filteredMeetings[3].title === 'Early' && m.groupOf(m.filteredMeetings[3]) === 'Time passed');
    ok('Meeting cards show today, the week and the next one', m.countWithin(0) === 3 && m.countWithin(6) === 4 && m.next.title === 'First' && m.startsIn(m.next) === 'In 20 min' && m.next.endTime === '10:50' && m.upcoming.find((x: any) => x.title === 'Second').endTime === '15:45');
    m.form.time = '23:45'; m.setLength(30); ok('A length cannot run past midnight', /midnight/.test(m.error)); m.resetForm();
    m.toggleAll(); const every = m.form.participantIds.length === m.people.length; m.toggleAll(); m.toggleParticipant('c1-admin'); ok('Select all and clear keep the organiser', every && m.form.participantIds.join() === 'c1-admin');
    m.startLocalPreview = async () => {}; m.join(m.next); await m.endForAll(); m.statusFilter = 'Completed'; ok('A finished meeting shows under Completed and is saved', m.filteredMeetings.length === 1 && m.filteredMeetings[0].title === 'First' && ms.meetings.length === 4);
    m.ngOnDestroy();
    // Who can see and do what
    localStorage.removeItem('smart_hrms_meetings_c1'); ms.reload(); const base = { title: 'Plan', date: day(1), time: '10:00', endTime: '10:30', when: '', record: false, location: 'Online' as const, recurring: 'Does not repeat' as const, agenda: 'One\nTwo', description: '', link: '' };
    ms.save({ ...base, participantIds: ['c1-employee', 'c2-hr'] }); const id = ms.meetings[0].id, now = () => ms.findById(id)!; ok('Only people from the same company can be invited', now().participantIds!.join() === 'c1-admin,c1-employee');
    await asHr(); ok('People who are not invited cannot see or join a meeting', ms.meetings.length === 0 && throws(() => ms.join(id)) && throws(() => ms.note(id, 'x'))); ms.setMeetings([]);
    await asEmp(); ok('An invited person sees it but cannot edit, cancel or end it', ms.meetings.length === 1 && !ms.canManage(now()) && [() => ms.save({ ...base, title: 'Mine', participantIds: [] }, id), () => ms.cancel(id), () => ms.end(id)].every(throws) && now().title === 'Plan');
    ms.join(id); await asAdmin(); ms.join(id); ms.note(id, ' Ship Friday '); await asEmp(); ms.leave(id); ok('Leaving a call only removes the person who left', now().status === 'Live' && now().here!.join() === 'c1-admin');
    await asAdmin(); ms.leave(id); const again = now().status === 'Upcoming'; ms.join(id); ms.end(id); ok('An empty call can be joined again until it is ended', again && now().status === 'Completed' && now().here!.length === 0 && throws(() => ms.join(id)));
    const v = make(MeetingsComponent) as any, sum = v.summary(now()), part = (l: string) => sum.find((s: any) => s.label === l)?.lines; ok('The summary uses only saved facts', part('Agenda').length === 2 && /^2 of 2 people joined/.test(part('Overview')[0]) && part('Messages in the call')[0] === auth.currentUser!.name + ': Ship Friday' && !part('Did not join'));
    ms.save({ ...base, participantIds: ['c1-hr'] }); const id2 = ms.meetings.find(x => x.id !== id)!.id; tenant.user('c1-admin')!.active = false; await asHr(); const over = ms.canManage(ms.findById(id2)!); tenant.user('c1-admin')!.active = true; ok('Someone invited can take over if the organiser leaves the company', over && !ms.canManage(ms.findById(id2)!));
    await asAdmin(); ms.cancel(id2); await asHr(); ok('Cancelling removes the meeting for everyone', ms.meetings.length === 0); await asAdmin(); localStorage.removeItem('smart_hrms_meetings_c1'); ms.reload(); ms.setMeetings(kept);
  }
  // ---- Chat
  {
    const cs = g(ChatService), chat = () => make(ChatComponent) as any, asMgr = () => login('acme-india', 'manager@acme.com', 'Manager@123'), conv = (c: any, n: string) => c.conversations.find((x: any) => x.name === n);
    await asAdmin(); const ch = chat(), all = ch.active, boss = auth.currentUser!.name, who = tenant.user('c1-employee')!.name;
    all.draft = 'For everyone'; ch.startDirectMessage('c1-employee'); ok('Chat keeps a separate draft for each conversation', !ch.active.draft && all.draft === 'For everyone' && ch.active.name === who);
    ok('An unsent direct chat is not saved', cs.mine().length === 1);
    ch.insert('Hi'); ch.insert('!'); ch.send(); ch.active.draft = ' '; ch.send(); ok('Chat sends typed text once and ignores blanks', ch.active.messages.length === 1 && ch.active.messages[0].text === 'Hi!' && ch.active.last === 'You: Hi!');
    ch.active.draft = 'Again'; ch.send(); ok('Chat is still there after leaving the screen', conv(chat(), who).messages.length === 2 && all.draft === 'For everyone');
    ch.newGroupName = 'Launch'; ch.selectedRecipients = ['c1-hr', 'c2-hr']; ch.createGroup(); ok('A group only takes people from the same company', ch.active.name === 'Launch' && ch.active.participantNames.length === 2);
    await asEmp(); const em = chat(), mine = conv(em, boss); ok('The other person sees the messages as unread', mine?.unread === 2 && cs.unread() === 2 && !mine.messages[0].me && mine.last === 'Again' && !conv(em, 'Launch'));
    em.open(mine); ok('Opening a chat marks it read', cs.unread() === 0 && mine.unread === 0); mine.draft = 'Reply'; em.send();
    ok('Chat groups messages in a row from one person', em.starts(0) && em.newDay(0) && !em.starts(1) && em.ends(1) && em.starts(2) && em.ends(2));
    await asMgr(); const secret = cs.directId('x') && 'd:c1-admin:c1-employee'; ok('Nobody else can read or write a private chat', cs.mine().every(c => c.id === 'all') && throws(() => cs.send(secret, { text: 'x' })) && throws(() => cs.send(cs.directId('c2-hr'), { text: 'x' }, 'c2-hr')));
    em.active.draft = 'As someone else'; em.send(); ok('An old tab cannot send as another user', /Another tab/.test(em.attachmentError) && em.active.draft === 'As someone else');
    await login('globex', 'admin@globex.com', 'Admin@123'); ok('Chat of one company is not visible in another', cs.mine().length === 1 && cs.mine()[0].messages.length === 0);
    await asAdmin(); ok('The sender gets the reply', cs.unread() === 1 && conv(chat(), who).last === 'Reply');
    for (let i = 0; i < 505; i++) cs.send('all', { text: 'm' + i }); ok('A chat keeps its latest 500 messages', cs.mine().find(c => c.id === 'all')!.messages.length === 500 && cs.mine().find(c => c.id === 'all')!.messages[499].text === 'm504');
    g(CompanyStore).write('chat', []);
  }
  // ---- Companies: edit and delete
  {
    const asSuper = () => login('platform', 'super@smarthrms.com', 'Super@123'), by = (code: string) => tenant.companies.find(c => c.code === code)!; await asSuper();
    tenant.addCompany('Test Co', 'test-co', { name: 'Tina T', email: 'tina@test.co', password: 'Welcome@1' }); const id = by('test-co').id;
    const cc = make(CompaniesComponent) as any; cc.startEdit(by('test-co')); cc.name = ' Test Company '; cc.code = 'Test-New'; cc.saveEdit(); ok('Super Admin can edit a company name and code', by('test-new')?.name === 'Test Company' && !cc.editing && !cc.error);
    cc.startEdit(by('test-new')); cc.name = 'acme india'; cc.saveEdit(); const dupName = cc.error; cc.name = 'Test Company'; cc.code = 'globex'; cc.saveEdit(); ok('A company cannot take another one\'s name or code', /name/.test(dupName) && /code/.test(cc.error) && by('test-new').name === 'Test Company'); cc.close();
    ok('Sign-in uses the new code', !!tenant.find('test-new', 'tina@test.co', 'Welcome@1') && !tenant.find('test-co', 'tina@test.co', 'Welcome@1'));
    await asAdmin(); ok('Company Admin cannot edit or delete companies', throws(() => tenant.updateCompany(id, 'X Co', 'x-co')) && throws(() => tenant.deleteCompany(id, 'Test Company')));
    await asSuper(); auth.switchCompany(id); g(CompanyStore).write('att', { a: 1 }); localStorage.setItem('smart_hrms_meetings_' + id, '[]'); const lv = localStorage.getItem('smart_hrms_leaves') ?? '[]'; localStorage.setItem('smart_hrms_leaves', JSON.stringify([...JSON.parse(lv), { id: 'q', companyId: id, status: 'Pending' }])); const acme = tenant.users('c1').length;
    ok('Delete needs the exact company name', throws(() => tenant.deleteCompany(id, 'test company')) && !!by('test-new'));
    tenant.deleteCompany(id, 'Test Company'); ok('Delete removes the company with all its data', !by('test-new') && tenant.users(id).length === 0 && !Object.keys(localStorage).some(k => k.includes(id)) && JSON.parse(localStorage.getItem('smart_hrms_leaves')!).length === JSON.parse(lv).length);
    ok('Delete leaves other companies alone and moves off the deleted one', tenant.users('c1').length === acme && auth.companyId !== id && tenant.companies.some(c => c.id === auth.companyId)); auth.switchCompany('c1');
  }
  // ---- Shifts: week and month planner
  {
    await asHr(); const sc = make(ShiftsComponent) as any, keepR = sc.store.read('roster2', {}), keepS = sc.store.read('shifts', null); sc.roster = {}; sc.shifts = [{ id: 'm', name: 'Morning', start: '09:00', end: '18:00' }, { id: 'n', name: 'Night', start: '22:00', end: '07:00' }];
    ok('Shifts open on the current week', sc.days.length === 7 && sc.days.some((d: any) => d.iso === today));
    sc.show('Month'); const nd = new Date(); ok('Month view shows every day of the month', sc.days.length === new Date(nd.getFullYear(), nd.getMonth() + 1, 0).getDate() && sc.days[0].num === 1 && sc.days.some((d: any) => d.iso === today));
    sc.move(1); const a1 = sc.days, wd = a1.filter((d: any) => !d.off && !sc.onLeave(empId, d.iso)); sc.fill(empId, 'm');
    ok('Fill sets all working days of the month', wd.length > 15 && wd.every((d: any) => sc.cell(empId, d.iso) === 'm') && a1.filter((d: any) => d.off).every((d: any) => !sc.cell(empId, d.iso)) && sc.hours(empId) === wd.length * 9);
    ok('Attendance uses the planned shift', g(AttendanceService).shift(empId, wd[0].iso).name === 'Morning');
    sc.brush = 'n'; sc.paint(empId, wd[0]); const night = sc.cell(empId, wd[0].iso); sc.paint(empId, wd[0]); ok('Clicking a day sets the shift, clicking again clears it', night === 'n' && sc.cell(empId, wd[0].iso) === ''); sc.brush = 'm'; sc.paint(empId, wd[0]);
    sc.move(1); sc.copyLast(); const bd = sc.days.filter((d: any) => !sc.onLeave(empId, d.iso)); ok('Copy last month keeps the weekdays', bd.some((d: any) => sc.cell(empId, d.iso) === 'm') && bd.filter((d: any) => ['Sat', 'Sun'].includes(d.name)).every((d: any) => !sc.cell(empId, d.iso)));
    const lv0 = sc.leaves, day0 = sc.days.find((d: any) => sc.cell(empId, d.iso) === 'm').iso, h0 = sc.hours(empId), c0 = sc.cover(day0, 'm'); sc.leaves = [...lv0, { userId: empId, from: day0, to: day0 }]; ok('Hours and cover leave out people on leave', sc.hours(empId) === h0 - 9 && sc.cover(day0, 'm') === c0 - 1); sc.leaves = lv0;
    sc.move(0); const old = sc.days.find((d: any) => d.past); if (old) sc.paint(empId, old); ok('Past days stay locked', !old || !sc.cell(empId, old.iso));
    sc.show('Week'); ok('Back to week from this month opens this week', sc.days.length === 7 && sc.days.some((d: any) => d.iso === today));
    sc.shifts = [{ id: 'a', name: 'Morning' }, { id: 'b', name: 'Mid' }, { id: 'c', name: 'Night' }]; ok('Shift codes stay different', sc.code('a') === 'Mo' && sc.code('b') === 'Mi' && sc.code('c') === 'N');
    sc.store.write('roster2', keepR); sc.store.write('shifts', keepS ?? []);
  }
  // ---- Attendance screen
  {
    await asEmp(); const store2 = (g(AttendanceService) as any).store, keep = store2.read('att', {}), keepS = store2.read('attStart', {}), now = new Date(), t = now.toLocaleDateString('en-CA'), hm2 = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`, nowM = now.getHours() * 60 + now.getMinutes();
    const start = Math.max(0, nowM - 90); store2.write('att', { ...keep, [`${empId}:${t}`]: { in: hm2(start) } });
    const c = make(AttendanceComponent) as any, full = g(AttendanceService).shiftMinutes(empId, t);
    ok('Attendance counts hours while still at work', c.atWork && c.canOut && !c.canIn && Math.abs(c.workProgress - Math.round((nowM - start) / full * 100)) <= 1);
    const base = c.days.filter((d: any) => d.date <= t && ['Present', 'Late', 'Leave', 'Absent'].includes(d.s)).length, here = c.days.filter((d: any) => ['Present', 'Late'].includes(d.s)).length;
    ok('Attendance card bars match the real figures', c.summary[0].pct === (base ? Math.min(100, Math.round(here / base * 100)) : 0) && c.summary.every((x: any) => x.pct >= 0 && x.pct <= 100));
    ok('Full day follows the shift, not a fixed 10 hours', c.dayTarget === `${Math.floor(full / 60)}h ${String(full % 60).padStart(2, '0')}m`);
    c.punch(); ok('Check out works from the Attendance screen', !!g(AttendanceService).rec(empId, t).out && !c.canOut && !c.canIn && c.todayLabel === 'Day complete');
    await login('acme-india', 'manager@acme.com', 'Manager@123'); const mc = make(AttendanceComponent) as any; mc.view(empId); ok('Manager cannot check in for someone else', !mc.canIn && !mc.canOut);
    store2.write('att', keep); store2.write('attStart', keepS);
  }
  // ---- Timesheet: Other project
  {
    await asEmp(); const t = g(TimesheetService), w = mondayOf(-3), o = (other: string, h = 4) => ({ projectId: 'other', other, hours: [h, 0, 0, 0, 0, 0, 0], note: '' });
    ok('Other project needs a typed name', throws(() => t.save(w, [o('  ')])));
    ok('Other cannot repeat a listed project', throws(() => t.save(w, [o('training and learning')])));
    ok('Same other name twice is blocked', throws(() => t.save(w, [o('Client X'), o(' client x')])));
    t.save(w, [o(' Client X '), o('Client Y')]); const got = t.sheet(empId, w).lines; ok('Two other projects are saved with their names', got.length === 2 && got[0].other === 'Client X' && got[1].other === 'Client Y');
    t.save(w, [{ ...o('Client X'), projectId: t.projects()[0].id }]); ok('Typed name is dropped when a listed project is chosen', t.sheet(empId, w).lines[0].other === undefined);
    t.submit(w, [o('Client X')]); await asAdmin(); const it = make(ApprovalsComponent).items.find(i => i.src === 'ts' && i.id.endsWith(w));
    ok('Approver sees the typed project name', !!it && JSON.stringify(it.details).includes('Client X (other project)'));
  }
  // ---- Notifications
  {
    await asEmp(); const ns = g(NotificationService), st = g(CompanyStore), keep = st.read<any[]>('notes', []); st.write('notes', []);
    ns.push('c1-hr', 'Someone else', '/leave'); ns.push(empId, 'Your Sick leave was rejected. Reason: No cover that day', '/leave'); ns.push(empId, 'Your August 2026 payslip is ready.', '/payroll');
    const nc = make(NotificationsComponent) as any, rows = () => nc.groups.flatMap((x: any) => x.rows);
    ok('Notifications show only my own, under Today', nc.all.length === 2 && nc.groups.length === 1 && nc.groups[0].label === 'Today' && nc.unread === 2);
    const rej = rows().find((r: any) => r.kind === 'time'); ok('Notification shows the result and the reason apart', rej.tag === 'Rejected' && rej.text === 'Your Sick leave was rejected.' && rej.reason === 'Reason: No cover that day');
    ns.push(empId, 'New survey: Pulse.', '/surveys'); ok('Open Notifications screen picks up a new one', nc.all.length === 3 && nc.counts.team === 1);
    nc.pick('pay'); ok('Notification type filter works', rows().length === 1 && rows()[0].kind === 'pay'); nc.pick(''); nc.search('SICK'); ok('Notification search works', rows().length === 1); nc.search('');
    nc.toggleRead(rej.note); ok('Notification can be marked read', nc.unread === 2); nc.toggleRead(nc.all.find((n: any) => n.id === rej.note.id)); ok('Notification can be marked unread again', nc.unread === 3);
    const order = nc.all.map((n: any) => n.id).join(); nc.remove(nc.all[1]); const gone = nc.all.length === 2; nc.undo(); ok('Deleted notification can be put back', gone && nc.all.length === 3 && nc.all.map((n: any) => n.id).sort().join() === order.split(',').sort().join());
    st.write('notes', [...st.read<any[]>('notes', []), { id: 'old', userId: empId, text: 'Old one', link: '/leave', at: Date.now() - 20 * 864e5, read: true }]); nc.refresh(); ok('Older notifications are grouped apart', nc.groups.at(-1).label === 'Older');
    nc.clearAll(); ok('Clear removes only my notifications', nc.all.length === 0 && st.read<any[]>('notes', []).length === 1); nc.ngOnDestroy(); st.write('notes', keep);
  }
  // ---- Documents
  {
    const st = g(CompanyStore), realDb = (globalThis as any).indexedDB, disk = new Map<string, unknown>(), req = (result?: unknown) => { const r: any = { result }; setTimeout(() => r.onsuccess?.()); return r; };
    (globalThis as any).indexedDB = { open: () => req({ transaction: () => ({ objectStore: () => ({ put: (v: unknown, k: string) => { disk.set(k, v); return req(); }, get: (k: string) => req(disk.get(k)), delete: (k: string) => { disk.delete(k); return req(); } }) }) }) };
    await asEmp(); const keep = st.read<any[]>('docs', []); st.write('docs', []);
    const file = (n: string, body = 'hello') => new File([body], n, { type: 'text/plain' }), d = make(DocumentsComponent) as any;
    ok('Employee is not offered the Company policies folder', d.uploadFolders.join() === 'Personal,Contracts');
    d.pickFolder('Contracts'); await d.addFiles([file('a.txt'), file('empty.txt', ''), file('README')]);
    ok('Several files upload at once and a bad one is named', d.files.length === 2 && d.counts.Contracts === 2 && d.uploadError.includes('empty.txt') && d.files.some((f: any) => f.type === 'FILE'));
    d.selectedFolder = 'Company policies'; await d.addFiles([file('p.txt')]); ok('Employee cannot add a company policy', d.files.length === 2 && !!d.uploadError);
    const a = d.files.find((f: any) => f.name === 'a.txt'); await d.open(a); ok('Document preview shows the text', d.previewKind === 'text' && d.previewText === 'hello'); d.closePreview();
    const slow = d.open(a); d.closePreview(); await slow; ok('Closing a preview early keeps it closed', !d.previewOpen && d.previewKind === 'none');
    await asHr(); const h = make(DocumentsComponent) as any; ok('HR sees whose document it is', h.files.length === 2 && !h.files[0].mine && !!h.files[0].owner);
    h.pickFolder('Company policies'); await h.addFiles([file('policy.txt')]);
    await login('acme-india', 'manager@acme.com', 'Manager@123'); const m = make(DocumentsComponent) as any; ok('Others see only company policies and cannot delete them', m.files.length === 1 && m.files[0].name === 'policy.txt' && !m.files[0].canDelete);
    await m.deleteFile(m.files[0]); ok('Blocked delete keeps the file', st.read<any[]>('docs', []).length === 3 && disk.size === 3);
    await asEmp(); const e2 = make(DocumentsComponent) as any, mine = e2.files.find((f: any) => f.name === 'a.txt'); e2.askDelete(mine); ok('Delete asks first', e2.deleting === mine && e2.files.length === 3); await e2.deleteFile(mine); ok('Delete removes the file and its record', e2.files.length === 2 && disk.size === 2);
    disk.clear(); await e2.open(e2.files[0]); ok('Missing file is explained', e2.previewKind === 'missing');
    st.write('docs', keep); (globalThis as any).indexedDB = realDb;
  }
  // ---- Training
  {
    const st = g(CompanyStore), keep = st.read<any[]>('courses', []), day = (n: number) => { const d = new Date(); d.setDate(d.getDate() + n); return d.toLocaleDateString('en-CA'); };
    st.write('courses', [{ id: 'k1', title: 'Late one', due: day(-2), mandatory: true, minutes: 50 }, { id: 'k2', title: 'Fire safety', category: 'Safety', due: day(1), minutes: 25, started: { [empId]: '2026-01-01' } }]);
    await asEmp(); const t = make(TrainingComponent) as any; ok('Training summary counts are right', t.todo.length === 2 && t.overdueCount === 1 && t.inProgress === 1 && t.timeLeft === '1 h 15 min');
    ok('Training due dates read naturally', t.dueText(t.courses[0]) === '2 days late' && t.dueText(t.courses[1]) === 'Due tomorrow');
    t.q = 'fire'; ok('Training search works', t.todoShown.length === 1); t.q = ''; t.category = 'Safety'; ok('Training category filter works', t.todoShown.length === 1 && t.todoShown[0].id === 'k2'); t.category = '';
    t.start(t.courses[1]); ok('Opening a course again keeps the first start date', st.read<any[]>('courses', [])[1].started[empId] === '2026-01-01');
    const other = st.read<any[]>('courses', []); other[1].done = { 'c1-hr': day(0) }; st.write('courses', other);
    t.complete(t.courses[1]); const d2 = st.read<any[]>('courses', [])[1].done; ok('Completing a course keeps other people\'s progress', !!d2['c1-hr'] && !!d2[empId]);
    t.reopen(t.completed[0]); ok('A completed course can go back to To do', t.todo.length === 2 && !!st.read<any[]>('courses', [])[1].done['c1-hr']);
    await asHr(); const h = make(TrainingComponent) as any; h.edit(h.courses[0]); h.f.title = 'Late one, renamed'; h.create();
    ok('Editing a course keeps its past due date and its id', h.courses.length === 2 && h.courses[0].title === 'Late one, renamed' && h.courses[0].id === 'k1' && !h.open);
    const n0 = st.read<any[]>('notes', []).length; h.remind(h.courses[0]); ok('Reminder goes only to people still to finish', st.read<any[]>('notes', []).length - n0 === h.pending(h.courses[0]).length);
    h.remove(h.courses[0]); ok('Course is deleted', st.read<any[]>('courses', []).length === 1);
    await login('platform', 'super@smarthrms.com', 'Super@123'); ok('Super Admin only manages courses', (make(TrainingComponent) as any).tabs.join() === 'Manage');
    await asHr(); st.write('courses', keep);
  }
  // ---- Dashboard
  {
  await asEmp(); const db = make(DashboardComponent) as any; db.loadAttendance(); db.loadRequests(); db.loadStats();
  ok('Employee dashboard shows only their own figures', db.view === 'self' && db.stats.map((x: any) => x.label).join() === 'Days present,Hours this week,Leave left,Latest payslip' && db.requests.length === 0 && db.shortcuts.length === 4);
  const seen = async (who: () => Promise<any>) => { await who(); const c = make(DashboardComponent) as any; c.loadAttendance(); c.loadRequests(); c.loadStats(); return c; };
  const dm = await seen(() => login('acme-india', 'manager@acme.com', 'Manager@123')), da = await seen(asAdmin), ds = await seen(() => login('platform', 'super@smarthrms.com', 'Super@123'));
  await login('acme-india', 'manager@acme.com', 'Manager@123'); const reports = g(TenantService).scope().filter((u: any) => u.active).length;
  ok('Manager dashboard counts only direct reports', dm.view === 'team' && dm.stats[0].label === 'My team' && dm.stats[0].value === String(reports) && dm.stats[3].label === 'Latest payslip');
  await asAdmin(); ok('Admin dashboard covers the whole company', da.view === 'company' && +da.stats[0].value === g(TenantService).users('c1').filter((u: any) => u.active).length && +da.stats[0].value > reports && da.stats[3].label === 'Payroll');
  ok('Super Admin dashboard has no check-in tasks', ds.isSuper && ds.view === 'company' && ds.shortcuts[0].link === 'companies');
  await asEmp(); const ms = db.meetingService, kept = ms.meetings, meet = (id: number, who: string) => ms.normalize({ id, title: 'M' + id, time: '23:00', participantNames: [who] });
  ms.setMeetings([meet(1, 'Vimal Dhanajeyan'), meet(2, 'Hari HR')]); let todays: any[] = []; ms.todaysMeetings$.subscribe((x: any[]) => todays = x).unsubscribe();
  ok('Dashboard lists only meetings the person is in', todays.length === 1 && todays[0].id === 1);
  const ses = localStorage.getItem('smart_hrms_session')!; localStorage.setItem('smart_hrms_session', JSON.stringify({ ...JSON.parse(ses), companyId: 'other-co' }));
  ok('Meetings do not carry over to another company', ms.meetings.length === 0); localStorage.setItem('smart_hrms_session', ses); ok('Meetings come back for the first company, only those the person is in', ms.meetings.length === 1); localStorage.removeItem('smart_hrms_meetings_c1'); ms.reload(); ms.setMeetings(kept);
  const cnt = db.week.filter((w: any) => !w.off && !w.later);
  ok('Dashboard average uses only working days so far', db.week.length === 6 && db.average === (cnt.length ? Math.round(cnt.reduce((n: number, w: any) => n + w.v, 0) / cnt.length) : null));
  ok('Dashboard marks today and days still to come', db.week.filter((w: any) => w.today).length === (new Date().getDay() ? 1 : 0) && db.week.every((w: any, i: number) => w.later === (i + 1 > (new Date().getDay() || 7))));
  const dset = db.settings, realGet = dset.get, plus = (n: number) => { const d = new Date(); d.setDate(d.getDate() + n); return d.toLocaleDateString('en-CA'); };
  dset.get = () => ({ ...realGet.call(dset), holidays: [{ date: plus(-1), name: 'Past' }, { date: plus(1), name: 'Soon' }, { date: plus(31), name: 'Far' }] }); db.loadUpcoming(); dset.get = realGet;
  const soon = db.upcoming.filter((u: any) => u.kind === 'Holiday'); ok('Coming up shows only the next 30 days', soon.length === 1 && soon[0].title === 'Soon' && soon[0].when === 'tomorrow');
  }
  if (process.env.DUMP) fs.writeFileSync(process.env.DUMP, JSON.stringify(store));
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
