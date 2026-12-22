export interface MenuItem { key: string; label: string; icon: string; group: string; badge?: string; }
export interface Role { id: string; name: string; companyId: string | null; permissions: string[]; }
export interface Company { id: string; code: string; name: string; active: boolean; }
export interface User { managerId?: string; dept?: string; status?: string; tasks?: boolean[]; title?: string; location?: string; bio?: string; phone?: string; joinDate?: string; id: string; companyId: string | null; name: string; email: string; password: string; roleId: string; active: boolean; }

const m = (group: string, key: string, label: string, icon: string, badge?: string): MenuItem => ({ group, key, label, icon, badge });
/** key = route path = permission. Add a menu here and in layout-routing. */
export const MENU: MenuItem[] = [
  m('Workspace', 'dashboard', 'Dashboard', 'M3 12l9-9 9 9M5 10v10h14V10'),
  m('Workspace', 'chat', 'Chat', 'M21 12a8 8 0 01-11.6 7.1L3 21l1.9-6.4A8 8 0 1121 12z', '4'),
  m('Workspace', 'meetings', 'Meetings', 'M15 10l5-3v10l-5-3M3 7h12v10H3z'),
  m('Workspace', 'announcements', 'Announcements', 'M3 11l9-5v12l-9-5zM5 16v3h5', '2'),
  m('Workspace', 'notifications', 'Notifications', 'M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9'),
  m('My work', 'attendance', 'Attendance', 'M12 6v6l4 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z'),
  m('My work', 'leave', 'Leave', 'M8 7V3m8 4V3M4 11h16M5 5h14v16H5z'),
  m('My work', 'payroll', 'Payroll', 'M3 7h18v12H3zM16 13h2'),
  m('My work', 'performance', 'Performance', 'M4 17l5-5 4 4 7-8'),
  m('My work', 'documents', 'Documents', 'M7 3h7l5 5v13H7zM14 3v5h5'),
  m('My work', 'helpdesk', 'Helpdesk', 'M12 22a10 10 0 100-20 10 10 0 000 20zM12 17h.01M12 8v5', '1'),
  m('People', 'employees', 'Employees', 'M17 20v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2M10 10a4 4 0 100-8 4 4 0 000 8z'),
  m('People', 'shifts', 'Shifts', 'M4 6h16M4 12h10M4 18h16'),
  m('People', 'approvals', 'Approvals', 'M5 13l4 4L19 7', '3'),
  m('People', 'recruitment', 'Recruitment', 'M10 17a7 7 0 100-14 7 7 0 000 14zM21 21l-6-6'),
  m('People', 'analytics', 'Analytics', 'M4 19V9m5 10V5m5 14v-7m5 7V7'),
  m('Administration', 'companies', 'Companies', 'M3 21h18M5 21V7l7-4 7 4v14'),
  m('Administration', 'users', 'Users and logins', 'M12 11a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0'),
  m('Administration', 'roles', 'Roles and access', 'M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z'),
  m('Account', 'profile', 'My profile', 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0'),
];
export const ACTIONS = [
  { key: 'leave.approve', label: 'Approve leave' },
  { key: 'employees.all', label: 'See all employees and leave' },
  { key: 'employees.manage', label: 'Edit employee details' },
  { key: 'announcements.publish', label: 'Publish announcements' },
];
export const ALWAYS = ['dashboard', 'profile', 'notifications'];
const all = [...MENU, ...ACTIONS].map(x => x.key);
const employee = [...ALWAYS, 'chat', 'meetings', 'announcements', 'attendance', 'leave', 'payroll', 'performance', 'documents', 'helpdesk'];
const manager = [...employee, 'employees', 'shifts', 'approvals', 'leave.approve'];
export const SYSTEM_ROLES: Role[] = [
  { id: 'super', name: 'Super Admin', companyId: null, permissions: all },
  { id: 'admin', name: 'Company Admin', companyId: null, permissions: all.filter(k => k !== 'companies') },
  { id: 'hr', name: 'HR Manager', companyId: null, permissions: [...manager, 'recruitment', 'analytics', 'users', 'employees.all', 'employees.manage', 'announcements.publish'] },
  { id: 'manager', name: 'Manager', companyId: null, permissions: manager },
  { id: 'employee', name: 'Employee', companyId: null, permissions: employee },
];
