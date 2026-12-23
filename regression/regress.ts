import '@angular/compiler';
import { createEnvironmentInjector, platformCore, Type, ɵINJECTOR_SCOPE as SCOPE } from '@angular/core';
import { firstValueFrom } from 'rxjs';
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
import * as fs from 'fs';
import * as path from 'path';
import { MENU, SYSTEM_ROLES } from '../src/app/core/rbac';

const inj = createEnvironmentInjector([{ provide: SCOPE, useValue: 'root' }], platformCore().injector);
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
  ok('Other company sees no Acme projects or timesheets', g(TimesheetService).projects().length === 0 && g(TimesheetService).queue().length === 0);
  const walk = (d: string): string[] => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
  const hard = walk(path.join(__dirname, '../src/app')).filter(f => /\.(ts|html)$/.test(f) && fs.readFileSync(f, 'utf8').includes('Vimal'));
  ok('No hardcoded personal name anywhere', hard.length === 0);
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
