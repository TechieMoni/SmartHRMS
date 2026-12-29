const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..', 'src', 'assets', 'mock');
const db = JSON.parse(fs.readFileSync(path.join(root, 'db.json'), 'utf8'));

const asArray = (value) => {
  if (Array.isArray(value)) return value;
  if (value == null) return [];
  if (typeof value === 'object') {
    const keys = Object.keys(value);
    if (!keys.length) return [];
    if (keys.every(k => /^\d+$/.test(k))) return keys.sort((a, b) => +a - +b).map(k => value[k]);
    return [value];
  }
  return [];
};

const byCompany = (value) => {
  const out = {};
  for (const [cid, rows] of Object.entries(value || {})) out[cid] = asArray(rows);
  return out;
};

const write = (name, data) => {
  fs.writeFileSync(path.join(root, name), JSON.stringify(data, null, 2));
};

write('accounts.json', asArray(db.accounts).map(a => ({
  companyCode: a.companyCode,
  email: a.email,
  password: a.password,
  user: a.user
})));
write('companies.json', asArray(db.companies));
write('people.json', {
  users: byCompany(db.users),
  employees: byCompany(db.employees),
  roles: byCompany(db.roles)
});
write('org.json', {
  settings: db.settings || {},
  departments: byCompany(db.departments),
  designations: byCompany(db.designations)
});
write('time.json', {
  leave: byCompany(db.leave),
  leaveBalances: db.leaveBalances || {},
  attendance: db.attendance || {},
  regs: byCompany(db.regs),
  shifts: byCompany(db.shifts),
  roster: db.roster || {},
  projects: byCompany(db.projects),
  timesheets: asArray(db.timesheets),
  timesheetQueue: byCompany(db.timesheetQueue)
});
write('money.json', {
  salaries: byCompany(db.salaries),
  payrollHistory: byCompany(db.payrollHistory),
  payslips: asArray(db.payslips),
  expenses: byCompany(db.expenses),
  declarations: db.declarations || {}
});
write('workplace.json', {
  announcements: byCompany(db.announcements),
  documents: byCompany(db.documents),
  meetings: byCompany(db.meetings),
  conversations: byCompany(db.conversations),
  messages: db.messages || {},
  notifications: asArray(db.notifications),
  audit: byCompany(db.audit),
  tickets: byCompany(db.tickets),
  assets: byCompany(db.assets)
});
write('talent.json', {
  goals: byCompany(db.goals),
  team: byCompany(db.team),
  jobs: byCompany(db.jobs),
  candidates: byCompany(db.candidates),
  training: byCompany(db.training),
  surveys: byCompany(db.surveys)
});

const emptyStore = () => ({
  surveys: [],
  courses: [],
  posts: [],
  comments: {},
  activity: [],
  activityBackfill: {},
  goals: [],
  reviews: [],
  jobs: [],
  cands: [],
  docs: []
});

write('company-store.json', {
  c1: {
    ...emptyStore(),
    courses: [
      { id: 'crs-posh', title: 'POSH awareness', desc: 'Annual workplace conduct training.', category: 'Compliance', minutes: 30, link: '', mandatory: true, due: '2026-12-31', dept: '', started: {}, done: {} },
      { id: 'crs-sec', title: 'Information security basics', desc: 'Passwords, phishing and device care.', category: 'Safety', minutes: 25, link: '', mandatory: true, due: '2026-12-31', dept: '', started: {}, done: { 'c1-admin': '2026-12-10' } }
    ],
    surveys: [
      { id: 'svy-pulse', title: 'December pulse check', desc: 'A short check-in on workload and support.', anon: true, status: 'Open', due: '2026-12-31', qs: [{ id: 'q1', text: 'I have what I need to do my job well.', type: 'rating' }, { id: 'q2', text: 'Anything we should improve?', type: 'text' }], by: [], answers: [], created: Date.parse('2026-12-20') }
    ],
    posts: [
      { id: 'post-welcome', userId: 'c1-hr', by: 'Hari HR', kind: 'Announcement', text: 'Year-end office hours stay 09:00 to 18:00. Submit pending claims before 31 Dec.', at: Date.parse('2026-12-22T09:30:00'), likedBy: ['c1-admin'], pinned: true }
    ]
  },
  c2: emptyStore()
});

fs.unlinkSync(path.join(root, 'db.json'));
console.log('Wrote mock JSON files to', root);
