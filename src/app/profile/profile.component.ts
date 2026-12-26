import { Component, inject } from '@angular/core';
import { AuthService } from '../core/auth.service';
import { AttendanceService } from '../core/attendance.service';
import { LeaveService } from '../core/leave.service';
import { TenantService } from '../core/tenant.service';

interface ProfileDetails { name: string; role: string; department: string; employeeId: string; manager: string; joined: string; email: string; phone: string; location: string; bio: string; }

@Component({ selector: 'app-profile', templateUrl: './profile.component.html' })
export class ProfileComponent {
  private auth = inject(AuthService); private tenant = inject(TenantService); private att = inject(AttendanceService); private leave = inject(LeaveService);
  tab: 'Overview' | 'Payslips' | 'Activity' | 'Security' = 'Overview';
  editing = false; error = ''; success = '';
  pw = { current: '', next: '', confirm: '' };
  profile = this.load();
  editProfile: ProfileDetails = { ...this.profile };
  payslips: { month: string; net: string; gross: string; deductions: string; status: string }[] = [];
  activity = this.buildActivity();

  private load(): ProfileDetails {
    const id = this.auth.currentUser!.id, u = this.tenant.user(id)!;
    const all = this.tenant.users(this.auth.companyId);
    const joined = u.joinDate ? new Date(u.joinDate + 'T00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Not set';
    return { name: u.name, role: u.title || this.tenant.role(u.roleId)?.name || '', department: u.dept || 'Not set', employeeId: u.companyId ? 'E' + (101 + all.findIndex(x => x.id === id)) : 'Platform',
      manager: this.tenant.user(u.managerId ?? '')?.name ?? 'No manager', joined, email: u.email, phone: u.phone ?? '', location: u.location ?? '', bio: u.bio ?? '' };
  }
  private buildActivity() {
    const me = this.auth.currentUser!.id, out: { title: string; detail: string; at: number; date: string; tone: string }[] = [];
    const add = (title: string, detail: string, at: number, tone: string) => out.push({ title, detail, at, tone, date: new Date(at).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }) });
    const today = new Date();
    for (let i = 0; i < 30; i++) {
      const d = new Date(today); d.setDate(today.getDate() - i); const date = d.toLocaleDateString('en-CA'), r = this.att.rec(me, date);
      if (r.in) add('Checked in', date, new Date(`${date}T${r.in}`).getTime(), 'bg-mint/20 text-ink');
      if (r.out) add('Checked out', date, new Date(`${date}T${r.out}`).getTime(), 'bg-brand-soft text-brand');
    }
    this.leave.mine().forEach(l => add(`${l.type} leave ${l.status.toLowerCase()}`, `${l.from} to ${l.to}`, new Date(l.from + 'T00:00').getTime(), 'bg-sun/35 text-ink'));
    this.att.myRegs().forEach(r => add(`Regularization ${r.status.toLowerCase()}`, r.date, new Date(r.date + 'T00:00').getTime(), 'bg-rose/15 text-rose'));
    return out.sort((a, b) => b.at - a.at).slice(0, 12);
  }
  get initials() { return this.profile.name.split(/\s+/).map(p => p[0]).join('').slice(0, 2).toUpperCase(); }

  startEdit() { this.tab = 'Overview'; this.editProfile = { ...this.profile }; this.error = this.success = ''; this.editing = true; }
  cancelEdit() { this.editProfile = { ...this.profile }; this.error = ''; this.editing = false; }
  async saveEdit() {
    this.error = this.success = '';
    try {
      const { phone, location, bio } = this.editProfile;
      await this.tenant.updateSelf({ phone: phone.trim(), location: location.trim(), bio: bio.trim() });
      this.profile = this.load(); this.editing = false; this.success = 'Profile updated successfully.';
    } catch (e: any) { this.error = e.message; }
  }
  async changePassword() {
    this.error = this.success = '';
    try {
      if (this.pw.next !== this.pw.confirm) throw new Error('The new passwords do not match.');
      await this.tenant.changePassword(this.pw.current, this.pw.next);
      this.pw = { current: '', next: '', confirm: '' }; this.success = 'Password changed.';
    } catch (e: any) { this.error = e.message; }
  }
  downloadPayslip(p: { month: string; net: string; gross: string; deductions: string }) {
    const content = `Smart HRMS Payslip\nMonth: ${p.month}\nName: ${this.profile.name}\nEmployee ID: ${this.profile.employeeId}\nGross pay: ${p.gross}\nDeductions: ${p.deductions}\nNet pay: ${p.net}`;
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([content], { type: 'text/plain;charset=utf-8' }));
    a.download = `payslip-${p.month.toLowerCase().replace(/\s+/g, '-')}.txt`; a.click(); URL.revokeObjectURL(a.href);
  }
}
