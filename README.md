# Smart HRMS (Angular 17 + Tailwind CSS 3)
```
npm install
npm start        # http://localhost:4200  (open /auth for login)
npm run build
```
Phase 1: employees, attendance, leave, documents, profile. Phase 2: shifts, payroll, approvals. Also: dashboard, chat.
Set API/SignalR URLs in `src/environments/environment.ts`.

## Administration and access

The sidebar exposes administration screens according to role:

- **Super Admin**: all modules, company directory, users across workspaces, and tenant-specific role configuration.
- **Company Admin**: all company modules, user management, and company role configuration; cannot manage other companies.
- **HR Manager**: HR operations, employee records, approvals, and workforce reporting.
- **Manager**: team operations, attendance/leave approvals, shifts, and performance.
- **Employee**: self-service workspace modules.

The separate screens are `/companies`, `/users`, and `/roles`. They provide company create/edit/suspend/delete, user create/edit/activate/deactivate/remove with username and password, company assignment, and per-company permissions for the five built-in roles. Creating a company also creates its first Company Admin account. Company codes are immutable after creation. A company with user records, or the active/last company, cannot be deleted. Super Admin can switch workspaces from the sidebar.

## Local demo accounts

Use company code `acme-india`. Roles are assigned from the authenticated account, not selected on the login screen:

| Role | Username | Password |
|---|---|---|
| Super Admin | `superadmin` | `SuperAdmin@123` |
| Company Admin | `companyadmin` | `CompanyAdmin@123` |
| HR Manager | `hrmanager` | `HRManager@123` |
| Manager | `manager` | `Manager@123` |
| Employee | `employee` | `Employee@123` |

These are public demo credentials and must never be used in production. Demo accounts and company/user/permission data are stored in browser `localStorage`; user passwords are salted and hashed with PBKDF2. Company code is the tenant context and API calls send `X-Tenant-Id`. Profile and meeting records are partitioned by tenant.

This repository contains no identity or business API, so local accounts, client-side guards, and tenant headers are not security boundaries. There is no server for invitations, production credentials, tenant membership validation, or authorization. Replace the demo identity/data layer with server-side authentication and enforce tenant access and permissions on every API request before using real company data.
