export const USER_ROLES = [
  'Super Admin',
  'Company Admin',
  'HR Manager',
  'Manager',
  'Employee'
] as const;

export type UserRole = typeof USER_ROLES[number];

export const PERMISSION_CATALOG = [
  { id: 'dashboard', label: 'Dashboard', category: 'Workspace' },
  { id: 'chat', label: 'Chat', category: 'Workspace' },
  { id: 'attendance', label: 'Attendance', category: 'People operations' },
  { id: 'leave', label: 'Leave', category: 'People operations' },
  { id: 'meetings', label: 'Meetings', category: 'Workspace' },
  { id: 'employees', label: 'Employees', category: 'People operations' },
  { id: 'organization', label: 'Organization', category: 'People operations' },
  { id: 'leave.configure', label: 'Leave policy configuration', category: 'Administration' },
  { id: 'documents', label: 'Documents', category: 'People operations' },
  { id: 'shifts', label: 'Shifts', category: 'People operations' },
  { id: 'approvals', label: 'Approvals', category: 'People operations' },
  { id: 'payroll', label: 'Payroll', category: 'Finance' },
  { id: 'analytics', label: 'Analytics', category: 'Insights' },
  { id: 'announcements', label: 'Announcements', category: 'Workspace' },
  { id: 'helpdesk', label: 'Helpdesk', category: 'Workspace' },
  { id: 'performance', label: 'Performance', category: 'People operations' },
  { id: 'notifications', label: 'Notifications', category: 'Workspace' },
  { id: 'profile', label: 'My profile', category: 'Workspace' },
  { id: 'users', label: 'User Management', category: 'Administration' },
  { id: 'roles', label: 'Roles & Permissions', category: 'Administration' },
  { id: 'companies', label: 'Companies', category: 'Platform administration' }
] as const;

export type PermissionKey = typeof PERMISSION_CATALOG[number]['id'];

export const ROLE_PERMISSIONS: Record<UserRole, readonly PermissionKey[]> = {
  'Super Admin': PERMISSION_CATALOG.map(permission => permission.id),
  'Company Admin': [
    'dashboard', 'chat', 'employees', 'organization', 'leave.configure', 'attendance', 'leave', 'documents', 'profile',
    'shifts', 'payroll', 'approvals', 'meetings', 'analytics', 'announcements',
    'helpdesk', 'performance', 'notifications', 'users', 'roles'
  ],
  'HR Manager': [
    'dashboard', 'chat', 'employees', 'organization', 'leave.configure', 'attendance', 'leave', 'documents', 'profile',
    'shifts', 'approvals', 'meetings', 'analytics', 'announcements', 'helpdesk',
    'performance', 'notifications'
  ],
  Manager: [
    'dashboard', 'chat', 'attendance', 'leave', 'profile', 'shifts', 'approvals',
    'meetings', 'announcements', 'helpdesk', 'performance', 'notifications'
  ],
  Employee: [
    'dashboard', 'chat', 'attendance', 'leave', 'documents', 'profile', 'meetings',
    'announcements', 'helpdesk', 'notifications'
  ]
};

export function isUserRole(value: unknown): value is UserRole {
  return typeof value === 'string' && USER_ROLES.some(role => role === value);
}
