import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';
import { SYSTEM_ROLES } from './rbac';

type Row = Record<string, any>;

/** In-memory stand-in for the Spring API. Loads JSON from assets once, then serves CRUD for the session. */
@Injectable({ providedIn: 'root' })
export class MockApiService {
  private http = inject(HttpClient);
  private ready?: Promise<void>;
  private db: Row = {};
  private sessions = new Map<string, { userId: string; companyId: string | null }>();
  private blobs = new Map<string, Blob>();

  request<T>(method: string, path: string, body: unknown = {}, token = ''): Promise<T> {
    return this.ensure().then(() => this.dispatch(method, path, body, token) as T);
  }

  async upload<T>(path: string, file: File, folder: string | undefined, token: string): Promise<T> {
    await this.ensure();
    if (path === '/documents') {
      const me = this.me(token);
      const row = { id: this.id(), name: file.name, folder: folder || 'Personal', sizeBytes: file.size, contentType: file.type, ownerId: me.id, companyId: me.companyId, starred: false, at: new Date().toISOString() };
      this.companyList('documents', me.companyId).unshift(row);
      this.blobs.set(row.id, file);
      return row as T;
    }
    const chat = path.match(/^\/chat\/conversations\/([^/]+)\/attachments$/);
    if (chat) {
      const me = this.me(token);
      const msg = { id: this.id(), conversationId: chat[1], senderId: me.id, text: file.name, attachmentId: this.id(), at: new Date().toISOString(), companyId: me.companyId };
      this.messages(chat[1]).push(msg);
      this.blobs.set(msg.attachmentId, file);
      return msg as T;
    }
    throw new Error('Upload is not available for this path.');
  }

  async blob(path: string, token: string): Promise<Blob> {
    await this.ensure();
    this.me(token);
    const doc = path.match(/^\/documents\/([^/]+)\/(download|preview)$/);
    if (doc) return this.blobs.get(doc[1]) ?? new Blob(['Mock document'], { type: 'text/plain' });
    return new Blob([''], { type: 'text/plain' });
  }

  private async ensure() {
    if (!this.ready) this.ready = this.load();
    await this.ready;
  }

  private async load() {
    const base = environment.mockDataUrl.replace(/\/$/, '');
    const names = ['accounts', 'companies', 'people', 'org', 'time', 'money', 'workplace', 'talent'];
    const files = await Promise.all(names.map(name => firstValueFrom(this.http.get<any>(`${base}/${name}.json`))));
    const [accounts, companies, people, org, time, money, workplace, talent] = files;
    this.db = {
      accounts: this.clone(accounts ?? []),
      companies: this.clone(companies ?? []),
      ...this.clone(people ?? {}),
      ...this.clone(org ?? {}),
      ...this.clone(time ?? {}),
      ...this.clone(money ?? {}),
      ...this.clone(workplace ?? {}),
      ...this.clone(talent ?? {}),
      payrollRuns: {},
      reportSchedules: [],
      reportHistory: []
    };
    this.numberAll();
  }

  private dispatch(method: string, rawPath: string, body: unknown, token: string): unknown {
    const [path, query] = rawPath.split('?');
    const q = new URLSearchParams(query ?? '');
    const data = (body ?? {}) as Row;
    const m = method.toUpperCase();

    if (path === '/auth/login' && m === 'POST') return this.login(data);
    if (path === '/auth/forgot-password' && m === 'POST') return null;
    if (path === '/auth/refresh' && m === 'POST') return this.refresh(String(data.refreshToken ?? token));
    if (path === '/auth/logout' && m === 'POST') { this.sessions.delete(token); return null; }
    if (path === '/auth/me' && m === 'GET') return this.view(this.me(token));
    if (path === '/auth/switch-company' && m === 'POST') return this.switchCompany(token, String(data.companyId ?? ''));

    const me = this.me(token);
    const cid = me.companyId;

    if (path === '/companies' && m === 'GET') return me.roleId === 'super' ? this.db.companies : this.db.companies.filter((c: Row) => c.id === cid);
    if (path === '/companies' && m === 'POST') return this.addCompany(data);
    const companyStatus = path.match(/^\/companies\/([^/]+)\/status$/);
    if (companyStatus && m === 'PATCH') return this.patch(this.db.companies, companyStatus[1], { active: !!data.active });

    if (path === '/users' && m === 'GET') return this.people(cid);
    const userPatch = path.match(/^\/users\/([^/]+)$/);
    if (userPatch && m === 'PATCH') return this.patchPerson(userPatch[1], data);

    if (path === '/roles' && m === 'GET') return [...SYSTEM_ROLES, ...(this.db.roles?.[cid!] ?? []).filter((r: Row) => r.companyId)];
    if (path === '/roles' && m === 'POST') return this.addRole(cid, data);
    const roleId = path.match(/^\/roles\/([^/]+)$/);
    if (roleId && m === 'PUT') return this.patch(this.companyList('roles', cid), roleId[1], data);
    if (roleId && m === 'DELETE') return this.remove(this.companyList('roles', cid), roleId[1]);

    if (path === '/settings' && m === 'GET') return this.clone(this.db.settings?.[cid!] ?? {});
    if (path === '/settings' && m === 'PUT') { this.db.settings[cid!] = this.clone(data); return this.clone(data); }

    if (path === '/employees' && m === 'GET') return this.people(cid);
    if (path === '/employees' && m === 'POST') return this.addEmployee(cid, data);
    if (path === '/chat/directory' && m === 'GET') return this.people(cid);
    const emp = path.match(/^\/employees\/([^/]+)(?:\/(.+))?$/);
    if (emp) return this.employeeAction(m, emp[1], emp[2], data);

    if (path === '/profile' && m === 'GET') return this.person(me.id);
    if (path === '/profile' && m === 'PUT') return this.patchPerson(me.id, data);
    if (path === '/profile/change-password' && m === 'POST') return this.changePassword(me, data);

    if (path === '/departments' && m === 'GET') return this.companyList('departments', cid);
    if (path === '/departments' && m === 'POST') return this.push(this.companyList('departments', cid), { id: this.id(), companyId: cid, name: data.name, headUserId: null });
    const dept = path.match(/^\/departments\/([^/]+)(?:\/head)?$/);
    if (dept && m === 'PATCH') return this.patch(this.companyList('departments', cid), dept[1], { headUserId: data.headUserId ?? null });
    if (dept && m === 'DELETE') return this.remove(this.companyList('departments', cid), dept[1]);
    if (path === '/designations' && m === 'GET') return this.companyList('designations', cid);
    if (path === '/designations' && m === 'POST') return this.push(this.companyList('designations', cid), { id: this.id(), companyId: cid, name: data.name });
    const desig = path.match(/^\/designations\/([^/]+)$/);
    if (desig && m === 'DELETE') return this.remove(this.companyList('designations', cid), desig[1]);

    if (path === '/leave/mine' && m === 'GET') return this.companyList('leave', cid).filter((l: Row) => l.userId === me.id);
    if (path === '/leave/queue' && m === 'GET') return this.companyList('leave', cid).filter((l: Row) => l.status === 'Pending' && l.userId !== me.id);
    if (path === '/leave/calendar' && m === 'GET') return this.companyList('leave', cid).filter((l: Row) => (!q.get('from') || l.toDate >= q.get('from')!) && (!q.get('to') || l.fromDate <= q.get('to')!));
    if (path === '/leave/balances' && m === 'GET') return this.balances(me);
    if (path === '/leave' && m === 'POST') return this.applyLeave(me, data);
    const leaveAct = path.match(/^\/leave\/([^/]+)\/(cancel|approve|reject)$/);
    if (leaveAct && m === 'POST') return this.decideLeave(leaveAct[1], leaveAct[2], data, me);

    if (path === '/attendance/month' && m === 'GET') return this.month(q.get('userId') || me.id, +(q.get('year') || new Date().getFullYear()), +(q.get('month') || new Date().getMonth() + 1));
    if (path === '/attendance/check-in' && m === 'POST') return this.punch(me, 'in');
    if (path === '/attendance/check-out' && m === 'POST') return this.punch(me, 'out');
    if (path === '/attendance/regularizations/mine' && m === 'GET') return this.companyList('regs', cid).filter((r: Row) => r.userId === me.id);
    if (path === '/attendance/regularizations/queue' && m === 'GET') return this.companyList('regs', cid).filter((r: Row) => r.status === 'Pending');
    if (path === '/attendance/regularizations' && m === 'POST') return this.push(this.companyList('regs', cid), { id: this.id(), companyId: cid, userId: me.id, workDate: data.date, category: data.category, punchIn: data.in, punchOut: data.out, reason: data.reason, status: 'Pending' });
    const regAct = path.match(/^\/attendance\/regularizations\/([^/]+)\/(approve|reject)$/);
    if (regAct && m === 'POST') return this.decideReg(regAct[1], regAct[2], data, me);

    if (path === '/expenses/mine' && m === 'GET') return this.companyList('expenses', cid).filter((c: Row) => c.userId === me.id);
    if (path === '/expenses' && m === 'GET') return this.companyList('expenses', cid);
    if (path === '/expenses' && m === 'POST') return this.push(this.companyList('expenses', cid), { id: this.id(), companyId: cid, userId: me.id, cat: data.cat, amount: data.amount, date: data.date, description: data.description, status: 'Pending', at: new Date().toISOString() });
    const expAct = path.match(/^\/expenses\/([^/]+)\/(withdraw|approve|reject)$/);
    if (expAct && m === 'POST') return this.decideExpense(expAct[1], expAct[2], data, me);

    if (path === '/helpdesk/tickets' && m === 'GET') return this.companyList('tickets', cid);
    if (path === '/helpdesk/tickets' && m === 'POST') return this.push(this.companyList('tickets', cid), { id: this.id(), companyId: cid, userId: me.id, category: data.category, title: data.title, body: data.body, priority: data.priority ?? 'Normal', status: 'Open', at: new Date().toISOString(), comments: [] });
    const ticket = path.match(/^\/helpdesk\/tickets\/([^/]+)\/resolve$/);
    if (ticket && m === 'POST') return this.patch(this.companyList('tickets', cid), ticket[1], { status: 'Resolved', updated: new Date().toISOString() });

    if (path === '/assets' && m === 'GET') return this.companyList('assets', cid);
    if (path === '/assets/mine' && m === 'GET') return this.companyList('assets', cid).filter((a: Row) => a.assignedTo === me.id);
    if (path === '/assets' && m === 'POST') return this.push(this.companyList('assets', cid), { id: this.id(), companyId: cid, type: data.type, name: data.name, serialNo: data.serialNo, status: 'Available' });
    const asset = path.match(/^\/assets\/([^/]+)\/(assign|return|retire)$/);
    if (asset && m === 'POST') return this.assetAction(cid, asset[1], asset[2], data);

    if (path === '/projects' && m === 'GET') return this.companyList('projects', cid);
    if (path === '/projects' && m === 'POST') return this.push(this.companyList('projects', cid), { id: this.id(), companyId: cid, code: data.code, name: data.name, billable: !!data.billable, active: true });
    const project = path.match(/^\/projects\/([^/]+)\/active$/);
    if (project && m === 'PATCH') return this.patch(this.companyList('projects', cid), project[1], { active: !!data.active });
    if (path === '/timesheets' && m === 'GET') return this.sheet(me.id, q.get('week') || '');
    if (path === '/timesheets' && m === 'PUT') return this.saveSheet(me, data, 'Draft');
    if (path === '/timesheets/submit' && m === 'POST') return this.saveSheet(me, data, 'Submitted');
    if (path === '/timesheets/queue' && m === 'GET') return this.db.timesheets.filter((s: Row) => s.companyId === cid && s.status === 'Submitted');
    const tsAct = path.match(/^\/timesheets\/([^/]+)\/([^/]+)\/(approve|reject)$/);
    if (tsAct && m === 'POST') return this.decideSheet(tsAct[1], tsAct[2], tsAct[3], data);

    if (path === '/meetings' && m === 'GET') return this.companyList('meetings', cid);
    if (path === '/meetings' && m === 'POST') return this.saveMeeting(cid, null, data, me);
    const meeting = path.match(/^\/meetings\/([^/]+)(?:\/(cancel|join|complete))?$/);
    if (meeting && m === 'PUT') return this.saveMeeting(cid, meeting[1], data, me);
    if (meeting && m === 'POST' && meeting[2]) return this.patch(this.companyList('meetings', cid), meeting[1], { status: meeting[2] === 'join' ? 'In progress' : meeting[2] === 'complete' ? 'Completed' : 'Cancelled' });

    if (path === '/announcements' && m === 'GET') return this.companyList('announcements', cid);
    if (path === '/announcements' && m === 'POST') return this.push(this.companyList('announcements', cid), { id: this.id(), companyId: cid, authorId: me.id, kind: data.kind, title: data.title, body: data.body, likes: 0, liked: false, pinned: false, at: new Date().toISOString() });
    const post = path.match(/^\/announcements\/([^/]+)\/(like|pin)$/);
    if (post && m === 'POST') {
      const row = this.find(this.companyList('announcements', cid), post[1]);
      if (post[2] === 'like') { row.liked = !row.liked; row.likes = Math.max(0, (row.likes ?? 0) + (row.liked ? 1 : -1)); }
      else row.pinned = !row.pinned;
      return this.clone(row);
    }

    if (path === '/documents' && m === 'GET') return this.companyList('documents', cid);
    const doc = path.match(/^\/documents\/([^/]+)(?:\/(star))?$/);
    if (doc && m === 'POST' && doc[2] === 'star') { const row = this.find(this.companyList('documents', cid), doc[1]); row.starred = !row.starred; return this.clone(row); }
    if (doc && m === 'DELETE') return this.remove(this.companyList('documents', cid), doc[1]);

    if (path === '/notifications' && m === 'GET') return this.db.notifications.filter((n: Row) => n.userId === me.id);
    if (path === '/notifications' && m === 'POST') return this.push(this.db.notifications, { id: this.id(), userId: data.userId, title: data.text, body: data.link, at: new Date().toISOString(), readFlag: false });
    if (path === '/notifications' && m === 'DELETE') { this.db.notifications = this.db.notifications.filter((n: Row) => n.userId !== me.id); return null; }
    if (path === '/notifications/read-all' && m === 'POST') { this.db.notifications.filter((n: Row) => n.userId === me.id).forEach((n: Row) => n.readFlag = true); return null; }
    const note = path.match(/^\/notifications\/([^/]+)\/read$/);
    if (note && m === 'POST') return this.patch(this.db.notifications, note[1], { readFlag: true });

    if (path === '/audit' && m === 'GET') return this.companyList('audit', cid);
    if (path === '/audit' && m === 'POST') return this.companyList('audit', cid).unshift({ id: this.id(), companyId: cid, userId: me.id, name: me.name, action: data.action, detail: data.detail ?? '', at: new Date().toISOString() });

    if (path === '/payroll/my-payslips' && m === 'GET') return this.db.payslips.filter((p: Row) => p.userId === me.id);
    if (path === '/payroll/salaries' && m === 'GET') return this.companyList('salaries', cid);
    const salary = path.match(/^\/payroll\/salaries\/([^/]+)$/);
    if (salary && m === 'PUT') return this.saveSalary(cid, salary[1], data);
    if (path === '/payroll/history' && m === 'GET') return Object.values(this.db.payrollRuns).filter((r: any) => r.companyId === cid).map((r: any) => ({ month: r.month, status: r.status }));
    if (path === '/payroll/runs' && m === 'GET') return this.clone(this.db.payrollRuns[`${cid}:${q.get('month')}`] ?? null);
    const run = path.match(/^\/payroll\/runs\/([^/]+)(?:\/(prepare|approve|pay)|\/adjustments\/([^/]+))?$/);
    if (run && m === 'POST' && run[2]) return this.payrollAction(cid, run[1], run[2], me);
    if (run && m === 'PUT' && run[3]) return this.adjustPayroll(cid, run[1], run[3], data);

    if (path === '/performance/goals' && m === 'GET') return this.companyList('goals', cid).filter((g: Row) => g.userId === me.id);
    if (path === '/performance/goals' && m === 'POST') return this.push(this.companyList('goals', cid), { id: this.id(), companyId: cid, userId: me.id, title: data.title, dueDate: data.due, progress: 0 });
    const goal = path.match(/^\/performance\/goals\/([^/]+)$/);
    if (goal && m === 'PATCH') return this.patch(this.companyList('goals', cid), goal[1], data);
    if (goal && m === 'DELETE') return this.remove(this.companyList('goals', cid), goal[1]);
    if (path === '/performance/team' && m === 'GET') return this.team(cid);
    const review = path.match(/^\/performance\/reviews\/([^/]+)$/);
    if (review && m === 'PUT') return data;

    if (path === '/recruitment/jobs' && m === 'GET') return this.companyList('jobs', cid);
    if (path === '/recruitment/jobs' && m === 'POST') return this.push(this.companyList('jobs', cid), { id: this.id(), companyId: cid, ...data, status: data.open === false ? 'Closed' : 'Open' });
    const job = path.match(/^\/recruitment\/jobs\/([^/]+)$/);
    if (job && m === 'PUT') return this.patch(this.companyList('jobs', cid), job[1], data);
    if (path === '/recruitment/candidates' && m === 'GET') return this.companyList('candidates', cid);
    if (path === '/recruitment/candidates' && m === 'POST') return this.push(this.companyList('candidates', cid), { id: this.id(), companyId: cid, stage: 'Applied', log: [], ...data });
    const cand = path.match(/^\/recruitment\/candidates\/([^/]+)(?:\/(stage|convert))?$/);
    if (cand && m === 'PUT') return this.patch(this.companyList('candidates', cid), cand[1], data);
    if (cand && m === 'POST' && cand[2] === 'stage') return this.patch(this.companyList('candidates', cid), cand[1], { stage: data.stage, interviewDate: data.interviewDate, ctc: data.ctc });
    if (cand && m === 'POST' && cand[2] === 'convert') return this.convert(cid, cand[1], data);

    if (path === '/training' && m === 'GET') return this.companyList('training', cid);
    if (path === '/training/mine' && m === 'GET') return this.companyList('training', cid);
    if (path === '/training' && m === 'POST') return this.push(this.companyList('training', cid), { id: this.id(), companyId: cid, title: data.title, description: data.description, dueDate: data.dueDate, mandatory: data.mandatory, dept: data.dept, done: {} });
    const course = path.match(/^\/training\/([^/]+)(?:\/complete)?$/);
    if (course && m === 'DELETE') return this.remove(this.companyList('training', cid), course[1]);
    if (course && m === 'POST') { const row = this.find(this.companyList('training', cid), course[1]); row.done = { ...(row.done ?? {}), [me.id]: new Date().toISOString().slice(0, 10) }; return this.clone(row); }

    if (path === '/surveys' && m === 'GET') return this.companyList('surveys', cid);
    if (path === '/surveys/open' && m === 'GET') return this.companyList('surveys', cid).filter((s: Row) => s.status === 'Open');
    if (path === '/surveys' && m === 'POST') return this.push(this.companyList('surveys', cid), { id: this.id(), companyId: cid, title: data.title, anonymous: data.anonymous, questions: data.questions, status: 'Open', submitted: false });
    const survey = path.match(/^\/surveys\/([^/]+)(?:\/(responses|close|results))?$/);
    if (survey && m === 'POST' && survey[2] === 'responses') { const row = this.find(this.companyList('surveys', cid), survey[1]); row.submitted = true; row.answers = [...(row.answers ?? []), data.answers]; return this.clone(row); }
    if (survey && m === 'POST' && survey[2] === 'close') return this.patch(this.companyList('surveys', cid), survey[1], { status: 'Closed' });
    if (survey && m === 'GET' && survey[2] === 'results') return { results: [] };

    if (path === '/shifts' && m === 'GET') return this.companyList('shifts', cid);
    if (path === '/shifts' && m === 'POST') return this.push(this.companyList('shifts', cid), { id: this.id(), companyId: cid, ...data });
    const shift = path.match(/^\/shifts\/([^/]+)$/);
    if (shift && m === 'PUT') return this.patch(this.companyList('shifts', cid), shift[1], data);
    if (shift && m === 'DELETE') return this.remove(this.companyList('shifts', cid), shift[1]);
    if (path === '/shifts/roster' && m === 'GET') return this.roster(cid, q.get('weekStart') || '');
    if (path === '/shifts/roster' && m === 'PUT') return this.putRoster(cid, data);
    if (path === '/shifts/roster/fill' && m === 'POST') return this.fillRoster(cid, data);
    if (path === '/shifts/roster/copy-last-week' && m === 'POST') return this.copyRoster(cid, data);

    if (path === '/declarations/mine' && m === 'GET') return this.clone(this.db.declarations[me.id] ?? { userId: me.id, companyId: cid, fy: '2026-27', status: 'Draft', regime: 'New', rent: 0, med: 0, nps: 0, loan: 0 });
    if (path === '/declarations/mine' && m === 'PUT') { this.db.declarations[me.id] = { ...(this.db.declarations[me.id] ?? {}), ...data, userId: me.id, companyId: cid, status: this.db.declarations[me.id]?.status ?? 'Draft' }; return this.clone(this.db.declarations[me.id]); }
    if (path === '/declarations/mine/submit' && m === 'POST') { this.db.declarations[me.id] = { ...(this.db.declarations[me.id] ?? {}), status: 'Submitted' }; return this.clone(this.db.declarations[me.id]); }
    if (path === '/declarations/review' && m === 'GET') return Object.values(this.db.declarations).filter((d: any) => d.companyId === cid && d.status === 'Submitted');
    const decl = path.match(/^\/declarations\/([^/]+)\/(approve|return)$/);
    if (decl && m === 'POST') { this.db.declarations[decl[1]] = { ...(this.db.declarations[decl[1]] ?? {}), status: decl[2] === 'approve' ? 'Approved' : 'Returned', note: data.note }; return this.clone(this.db.declarations[decl[1]]); }

    if (path === '/chat/conversations' && m === 'GET') return this.companyList('conversations', cid).filter((c: Row) => (c.memberIds ?? []).includes(me.id));
    if (path === '/chat/conversations/direct' && m === 'POST') return this.directChat(cid, me.id, String(data.userId));
    if (path === '/chat/conversations/group' && m === 'POST') return this.push(this.companyList('conversations', cid), { id: this.id(), kind: 'group', name: data.name, memberIds: [...new Set([me.id, ...(data.memberIds ?? [])])] });
    const chat = path.match(/^\/chat\/conversations\/([^/]+)(?:\/(messages|read))?$/);
    if (chat && m === 'GET' && chat[2] === 'messages') return this.messages(chat[1]);
    if (chat && m === 'POST' && chat[2] === 'messages') return this.messages(chat[1]).push({ id: this.id(), conversationId: chat[1], senderId: me.id, text: data.text, at: new Date().toISOString(), companyId: cid });
    if (chat && m === 'POST' && chat[2] === 'read') return null;

    if (path === '/reports/schedules' && m === 'GET') return this.db.reportSchedules;
    if (path === '/reports/schedules' && m === 'POST') return this.push(this.db.reportSchedules, { id: this.id(), ...data });
    const schedule = path.match(/^\/reports\/schedules\/([^/]+)$/);
    if (schedule && m === 'DELETE') return this.remove(this.db.reportSchedules, schedule[1]);
    if (path === '/reports/history' && m === 'GET') return this.db.reportHistory;
    const report = path.match(/^\/reports\/([^/]+)$/);
    if (report && m === 'GET') return { csv: `${report[1]}\n` };
    if (path === '/analytics' && m === 'GET') return { headcount: this.people(cid).length };
    if (path === '/dashboard' && m === 'GET') return { headcount: this.people(cid).length };

    throw new Error(`Mock API has no handler for ${m} ${path}`);
  }

  private login(data: Row) {
    const code = String(data.companyCode ?? '').trim().toLowerCase();
    const email = String(data.email ?? '').trim().toLowerCase();
    const account = this.db.accounts.find((a: Row) => a.companyCode.toLowerCase() === code && a.email.toLowerCase() === email && a.password === data.password);
    if (!account) throw new Error('Company, email or password is incorrect, or the account is disabled.');
    const user = this.person(account.user.id) ?? account.user;
    if (user.active === false) throw new Error('Company, email or password is incorrect, or the account is disabled.');
    return this.issue(user, user.companyId ?? null);
  }

  private refresh(token: string) {
    const session = this.sessions.get(token);
    if (!session) throw new Error('Please sign in again.');
    return this.issue(this.person(session.userId), session.companyId);
  }

  private switchCompany(token: string, companyId: string) {
    const me = this.me(token);
    if (me.roleId !== 'super') throw new Error('Only Super Admin can switch company.');
    const company = this.db.companies.find((c: Row) => c.id === companyId);
    if (!company?.active) throw new Error('That company is disabled.');
    this.sessions.delete(token);
    return this.issue(this.person(me.id), companyId);
  }

  private issue(user: Row, companyId: string | null) {
    const accessToken = `mock.${user.id}.${companyId ?? 'platform'}.${this.id()}`;
    this.sessions.set(accessToken, { userId: user.id, companyId });
    return { accessToken, refreshToken: accessToken, expiresIn: 3600, user: this.view({ ...user, companyId }) };
  }

  private me(token: string) {
    const session = this.sessions.get(token) ?? this.parse(token);
    if (!session) throw new Error('Please sign in again.');
    const user = this.person(session.userId);
    if (!user) throw new Error('Please sign in again.');
    return { ...user, companyId: session.companyId };
  }

  private parse(token: string) {
    const parts = token.split('.');
    if (parts[0] !== 'mock' || !parts[1]) return null;
    return { userId: parts[1], companyId: parts[2] === 'platform' ? null : parts[2] };
  }

  private view(user: Row) {
    const company = this.db.companies.find((c: Row) => c.id === user.companyId);
    const role = [...SYSTEM_ROLES, ...Object.values(this.db.roles ?? {}).flat() as Row[]].find(r => r.id === user.roleId);
    return {
      ...user,
      companyCode: company?.code ?? 'platform',
      role: role?.name ?? user.role,
      permissions: role?.permissions ?? user.permissions ?? [],
      initials: user.initials || this.initials(user.name)
    };
  }

  private people(cid: string | null) { return cid ? this.clone(this.db.employees?.[cid] ?? []) : []; }
  private person(id: string) {
    for (const list of Object.values(this.db.employees ?? {}) as Row[][]) {
      const row = list.find(u => u.id === id || String(u.displayId) === id);
      if (row) return row;
    }
    return this.db.accounts.find((a: Row) => a.user.id === id || String(a.user.displayId) === id)?.user;
  }

  private addCompany(data: Row) {
    const id = this.id();
    const company = { id, displayId: this.nextNo(this.db.companies), code: String(data.code ?? '').toLowerCase(), name: data.name, active: true, userCount: 1 };
    this.db.companies.push(company);
    this.db.employees[id] = [];
    this.db.users[id] = [];
    this.db.roles[id] = [];
    this.ensureCompanyMaps(id);
    const admin = data.admin ?? {};
    this.addEmployee(id, { ...admin, roleId: 'admin', title: 'Company Admin', dept: 'Operations' });
    return company;
  }

  private addEmployee(cid: string | null, data: Row) {
    if (!cid) throw new Error('Choose a company first.');
    const id = this.id();
    const role = SYSTEM_ROLES.find(r => r.id === data.roleId) ?? SYSTEM_ROLES.find(r => r.id === 'employee')!;
    const row = {
      id, displayId: this.nextNo(this.companyList('employees', cid)), companyId: cid, name: data.name, email: data.email, roleId: role.id, role: role.name, permissions: role.permissions,
      active: true, status: 'Active', managerId: data.managerId ?? null, title: data.title ?? '', dept: data.dept ?? '',
      phone: data.phone ?? null, joinDate: data.joinDate ?? new Date().toISOString().slice(0, 10), initials: this.initials(data.name), tasks: []
    };
    this.companyList('employees', cid).push(row);
    this.companyList('users', cid).push(row);
    this.db.accounts.push({ companyCode: this.db.companies.find((c: Row) => c.id === cid)?.code, email: data.email, password: data.password || 'Welcome@123', user: row });
    const company = this.db.companies.find((c: Row) => c.id === cid);
    if (company) company.userCount = this.companyList('employees', cid).length;
    return this.clone(row);
  }

  private patchPerson(id: string, data: Row) {
    const row = this.person(id);
    if (!row) throw new Error('Person not found.');
    Object.assign(row, data);
    if (data.roleId) {
      const role = SYSTEM_ROLES.find(r => r.id === data.roleId);
      if (role) { row.role = role.name; row.permissions = role.permissions; }
    }
    return this.clone(row);
  }

  private employeeAction(method: string, id: string, action: string | undefined, data: Row) {
    if (!action && method === 'GET') return this.clone(this.person(id));
    if (!action && method === 'PUT') return this.patchPerson(id, data);
    if (action === 'status' && method === 'PATCH') return this.patchPerson(id, { status: data.status });
    if (action === 'onboarding-tasks' && method === 'PUT') return this.patchPerson(id, { tasks: data });
    if (action === 'offboarding' && method === 'POST') return this.patchPerson(id, { status: 'Offboarding', exit: { reason: data.reason, lastDay: data.lastDay, tasks: [] } });
    if (action === 'offboarding-tasks' && method === 'PUT') { const u = this.person(id); u.exit = { ...(u.exit ?? {}), tasks: data }; return this.clone(u); }
    if (action === 'offboarding/cancel' && method === 'POST') return this.patchPerson(id, { status: 'Active', exit: undefined });
    throw new Error('Employee action is not available.');
  }

  private changePassword(me: Row, data: Row) {
    const account = this.db.accounts.find((a: Row) => a.user.id === me.id);
    if (!account || account.password !== data.currentPassword) throw new Error('Current password is incorrect.');
    account.password = data.newPassword;
    return null;
  }

  private addRole(cid: string | null, data: Row) {
    return this.push(this.companyList('roles', cid), { id: this.id(), companyId: cid, name: data.name, permissions: data.permissions ?? [], builtIn: false });
  }

  private applyLeave(me: Row, data: Row) {
    const days = data.halfDay ? 0.5 : this.days(data.from, data.to);
    return this.push(this.companyList('leave', me.companyId), { id: this.id(), companyId: me.companyId, userId: me.id, type: data.type, fromDate: data.from, toDate: data.to, days, halfDay: data.halfDay ?? null, reason: data.reason, status: 'Pending' });
  }

  private decideLeave(id: string, action: string, data: Row, me: Row) {
    const row = this.find(this.companyList('leave', me.companyId), id);
    row.status = action === 'cancel' ? 'Cancelled' : action === 'approve' ? 'Approved' : 'Rejected';
    row.decidedBy = me.id;
    row.note = data.note;
    return this.clone(row);
  }

  private balances(me: Row) {
    const quotas = this.db.settings?.[me.companyId]?.quotas ?? { Casual: 12, Sick: 10, Earned: 18, 'Comp-off': 2 };
    const used = this.companyList('leave', me.companyId).filter((l: Row) => l.userId === me.id && (l.status === 'Approved' || l.status === 'Pending'));
    const out: Record<string, number> = {};
    for (const [type, quota] of Object.entries(quotas)) out[type] = Number(quota) - used.filter((l: Row) => l.type === type).reduce((n: number, l: Row) => n + (l.days ?? 0), 0);
    return out;
  }

  private month(userId: string, year: number, month: number) {
    const cached = this.db.attendance[userId];
    if (cached?.days && cached.days[0]?.date?.startsWith(`${year}-${String(month).padStart(2, '0')}`)) return this.clone(cached);
    const last = new Date(year, month, 0).getDate();
    const days = [];
    for (let d = 1; d <= last; d++) {
      const date = `${year}-${String(month).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const dow = new Date(date + 'T00:00:00').getDay();
      days.push({ date, status: dow === 0 || dow === 6 ? 'Weekend' : date < new Date().toISOString().slice(0, 10) ? 'Absent' : 'Scheduled', in: null, out: null });
    }
    this.db.attendance[userId] = { days };
    return this.clone(this.db.attendance[userId]);
  }

  private punch(me: Row, field: 'in' | 'out') {
    const today = new Date().toISOString().slice(0, 10);
    const month = this.month(me.id, new Date().getFullYear(), new Date().getMonth() + 1);
    const day = this.db.attendance[me.id].days.find((d: Row) => d.date === today) ?? month.days.find((d: Row) => d.date === today);
    const time = new Date().toTimeString().slice(0, 5);
    if (day) { day[field] = time; day.status = field === 'in' && time > '09:15' ? 'Late' : 'Present'; }
    return day;
  }

  private decideReg(id: string, action: string, data: Row, me: Row) {
    const row = this.find(this.companyList('regs', me.companyId), id);
    row.status = action === 'approve' ? 'Approved' : 'Rejected';
    row.decidedBy = me.id;
    row.note = data.note;
    if (action === 'approve') {
      const month = this.month(row.userId, +row.workDate.slice(0, 4), +row.workDate.slice(5, 7));
      const day = this.db.attendance[row.userId].days.find((d: Row) => d.date === row.workDate);
      if (day) { day.in = row.punchIn; day.out = row.punchOut; day.status = 'Present'; }
      void month;
    }
    return this.clone(row);
  }

  private decideExpense(id: string, action: string, data: Row, me: Row) {
    const row = this.companyList('expenses', me.companyId).find((c: Row) => c.id === id);
    if (!row) throw new Error('Claim not found.');
    row.status = action === 'withdraw' ? 'Withdrawn' : action === 'approve' ? 'Approved' : 'Rejected';
    row.decidedBy = me.id;
    row.note = data.note;
    return this.clone(row);
  }

  private assetAction(cid: string | null, id: string, action: string, data: Row) {
    const row = this.find(this.companyList('assets', cid), id);
    if (action === 'assign') { row.status = 'Assigned'; row.assignedTo = data.userId; }
    if (action === 'return') { row.status = 'Available'; row.assignedTo = null; }
    if (action === 'retire') { row.status = 'Retired'; row.assignedTo = null; }
    return this.clone(row);
  }

  private sheet(userId: string, week: string) {
    return this.clone(this.db.timesheets.find((s: Row) => s.userId === userId && s.weekStart === week) ?? { userId, weekStart: week, status: 'Draft', lines: [] });
  }

  private saveSheet(me: Row, data: Row, status: string) {
    const week = data.week;
    let row = this.db.timesheets.find((s: Row) => s.userId === me.id && s.weekStart === week);
    if (!row) { row = { id: this.id(), companyId: me.companyId, userId: me.id, weekStart: week, lines: [] }; this.db.timesheets.push(row); }
    row.lines = data.lines ?? [];
    row.status = status;
    return this.clone(row);
  }

  private decideSheet(userId: string, week: string, action: string, data: Row) {
    const row = this.db.timesheets.find((s: Row) => s.userId === userId && s.weekStart === week);
    if (!row) throw new Error('Timesheet not found.');
    row.status = action === 'approve' ? 'Approved' : 'Rejected';
    row.reason = data.reason;
    return this.clone(row);
  }

  private saveMeeting(cid: string | null, id: string | null, data: Row, me: Row) {
    const row = {
      id: id ?? this.id(), companyId: cid, title: data.title, startsAt: data.startsAt, endsAt: data.endsAt,
      location: data.location, agenda: data.agenda, participantIds: data.participantIds?.length ? data.participantIds : [me.id],
      status: 'Upcoming'
    };
    if (id) return this.patch(this.companyList('meetings', cid), id, row);
    return this.push(this.companyList('meetings', cid), row);
  }

  private saveSalary(cid: string | null, userId: string, data: Row) {
    const list = this.companyList('salaries', cid);
    const row = list.find((s: Row) => s.userId === userId);
    if (row) Object.assign(row, data);
    else list.push({ companyId: cid, userId, ...data });
    return this.clone(list.find((s: Row) => s.userId === userId));
  }

  private payrollAction(cid: string | null, month: string, action: string, me: Row) {
    const key = `${cid}:${month}`;
    if (action === 'prepare') {
      const lines = this.people(cid).filter((u: Row) => u.active).map((u: Row) => this.payLine(u, this.companyList('salaries', cid).find((s: Row) => s.userId === u.id)));
      this.db.payrollRuns[key] = { companyId: cid, month, status: 'Draft', preparedBy: me.name, lines };
    }
    const run = this.db.payrollRuns[key];
    if (!run) throw new Error('Prepare payroll first.');
    if (action === 'approve') { run.status = 'Approved'; run.approvedBy = me.name; }
    if (action === 'pay') {
      run.status = 'Paid';
      for (const line of run.lines) this.db.payslips.push({ userId: line.userId, month, line });
    }
    return this.clone(run);
  }

  private adjustPayroll(cid: string | null, month: string, userId: string, data: Row) {
    const run = this.db.payrollRuns[`${cid}:${month}`];
    const line = run?.lines?.find((l: Row) => l.userId === userId);
    if (line) { line.bonus = data.bonus ?? 0; line.otherDed = data.ded ?? 0; line.adjNote = data.note ?? ''; line.net = line.gross + line.bonus - line.otherDed - line.pf - line.esi - line.pt - line.tds; }
    return this.clone(run);
  }

  private payLine(user: Row, salary?: Row) {
    const basic = salary?.basic ?? 0, hra = salary?.hra ?? 0, other = salary?.other ?? 0, tds = salary?.tds ?? 0;
    const gross = basic + hra + other, pf = Math.round(Math.min(basic, 15000) * 0.12), esi = gross <= 21000 ? Math.round(gross * 0.0075) : 0, pt = gross > 21000 ? 200 : 0;
    return { userId: user.id, uid: user.id, name: user.name, title: user.title ?? '', dept: user.dept ?? '', basic, hra, other, gross, bonus: 0, otherDed: 0, adjNote: '', reimb: 0, lopDays: 0, lopAmt: 0, pf, esi, pt, tds, net: gross - pf - esi - pt - tds, erPf: pf, erEsi: gross <= 21000 ? Math.round(gross * 0.0325) : 0 };
  }

  private team(cid: string | null) {
    return this.people(cid).map((u: Row) => ({ userId: u.id, name: u.name, goals: this.companyList('goals', cid).filter((g: Row) => g.userId === u.id), review: null }));
  }

  private convert(cid: string | null, id: string, data: Row) {
    const cand = this.find(this.companyList('candidates', cid), id);
    cand.stage = 'Hired';
    this.addEmployee(cid, { name: cand.name, email: cand.email, roleId: 'employee', title: data.title, dept: data.dept, password: data.password });
    return this.clone(cand);
  }

  private roster(cid: string | null, weekStart: string) {
    const rows = this.db.roster[cid!] ;
    const list = Array.isArray(rows) ? rows : [];
    return list.filter((r: Row) => !weekStart || (r.workDate ?? r.date) >= weekStart);
  }

  private putRoster(cid: string | null, data: Row) {
    if (!Array.isArray(this.db.roster[cid!])) this.db.roster[cid!] = [];
    const list = this.db.roster[cid!];
    const row = list.find((r: Row) => r.userId === data.userId && (r.workDate ?? r.date) === data.date);
    if (row) row.shiftId = data.shiftId;
    else list.push({ userId: data.userId, workDate: data.date, date: data.date, shiftId: data.shiftId, companyId: cid });
    return data;
  }

  private fillRoster(cid: string | null, data: Row) {
    const start = new Date(data.weekStart + 'T00:00:00');
    for (const u of this.people(cid)) for (let i = 0; i < 7; i++) {
      const d = new Date(start); d.setDate(start.getDate() + i);
      this.putRoster(cid, { userId: u.id, date: d.toISOString().slice(0, 10), shiftId: data.shiftId });
    }
    return this.roster(cid, data.weekStart);
  }

  private copyRoster(cid: string | null, data: Row) {
    return this.roster(cid, data.weekStart);
  }

  private directChat(cid: string | null, me: string, other: string) {
    const list = this.companyList('conversations', cid);
    const existing = list.find((c: Row) => c.kind === 'direct' && c.memberIds?.includes(me) && c.memberIds?.includes(other));
    return existing ? this.clone(existing) : this.push(list, { id: this.id(), kind: 'direct', name: null, memberIds: [me, other] });
  }

  private messages(id: string) {
    if (!this.db.messages[id]) this.db.messages[id] = [];
    return this.db.messages[id];
  }

  private companyList(name: string, cid: string | null) {
    if (!cid) return [];
    if (!this.db[name]) this.db[name] = {};
    if (!Array.isArray(this.db[name][cid])) this.db[name][cid] = [];
    return this.db[name][cid];
  }

  private ensureCompanyMaps(cid: string) {
    for (const name of ['departments', 'designations', 'leave', 'regs', 'expenses', 'tickets', 'assets', 'projects', 'meetings', 'announcements', 'documents', 'audit', 'salaries', 'goals', 'jobs', 'candidates', 'training', 'surveys', 'shifts', 'conversations']) this.companyList(name, cid);
    if (!this.db.settings[cid]) this.db.settings[cid] = this.clone(this.db.settings.c1 ?? {});
  }

  private push(list: Row[], row: Row) { if (row.displayId == null) row.displayId = this.nextNo(list); list.unshift(row); return this.clone(row); }
  private find(list: Row[], id: string) { const row = list.find(x => x.id === id || String(x.displayId) === id); if (!row) throw new Error('Record not found.'); return row; }
  private patch(list: Row[], id: string, data: Row) { const row = this.find(list, id); Object.assign(row, data); return this.clone(row); }
  private remove(list: Row[], id: string) { const i = list.findIndex(x => x.id === id); if (i >= 0) list.splice(i, 1); return null; }
  private clone<T>(value: T): T { return JSON.parse(JSON.stringify(value)); }
  private id() { return Math.random().toString(36).slice(2) + Date.now().toString(36); }
  private nextNo(list: Row[]) { return Math.max(0, ...(list ?? []).map(x => Number(x?.displayId) || 0)) + 1; }
  private numberList(list: Row[]) {
    if (!Array.isArray(list)) return;
    let n = 0;
    for (const row of list) {
      if (!row?.id) continue;
      n += 1;
      if (row.displayId == null) row.displayId = n;
      else n = Math.max(n, Number(row.displayId) || n);
    }
  }
  private numberAll() {
    this.numberList(this.db.companies);
    for (const key of ['employees', 'users', 'leave', 'regs', 'expenses', 'tickets', 'assets', 'projects', 'meetings', 'announcements', 'documents', 'audit', 'goals', 'jobs', 'candidates', 'training', 'surveys', 'shifts', 'departments', 'designations']) {
      const bucket = this.db[key];
      if (Array.isArray(bucket)) this.numberList(bucket);
      else if (bucket && typeof bucket === 'object') Object.values(bucket).forEach(list => this.numberList(list as Row[]));
    }
  }
  private initials(name = '') { return name.split(' ').filter(Boolean).slice(0, 2).map(p => p[0]?.toUpperCase() ?? '').join('') || 'U'; }
  private days(from: string, to: string) { return Math.max(1, Math.round((Date.parse(to) - Date.parse(from)) / 86400000) + 1); }
}
