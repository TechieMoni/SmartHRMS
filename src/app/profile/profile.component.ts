import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../core/auth.service';
import { AttendanceService } from '../core/attendance.service';
import { LeaveService } from '../core/leave.service';
import { ActivityService } from '../core/activity.service';
import { ExpenseService } from '../core/expense.service';
import { PayrollService, deductions, monthLabel } from '../core/payroll.service';
import { TenantService } from '../core/tenant.service';
import { inr } from '../core/payslip';
import { birthdayLabel } from '../core/birthday';
import { squarePhoto } from '../core/photo';

interface ProfileDetails { name: string; role: string; department: string; employeeId: string; manager: string; joined: string; email: string; phone: string; location: string; bio: string; birthday: string; }

@Component({ selector: 'app-profile', templateUrl: './profile.component.html' })
export class ProfileComponent {
  private router = inject(Router); private auth = inject(AuthService); private tenant = inject(TenantService); private att = inject(AttendanceService); private leave = inject(LeaveService); private payroll = inject(PayrollService); private feedSvc = inject(ActivityService); private expenses = inject(ExpenseService);
  tab: 'Overview' | 'Payslips' | 'Activity' | 'Security' = 'Overview';
  editing = false; error = ''; success = '';
  pw = { current: '', next: '', confirm: '' };
  profile = this.load();
  editProfile: ProfileDetails = { ...this.profile };
  payslips = this.loadPayslips();
  activity = this.feed();

  logout() { this.auth.logout(); void this.router.navigate(['/auth']); }
  /** Only the signed-in person's own paid payslips. */
  private loadPayslips() {
    const f = (n: number) => inr(n);
    return this.payroll.mine().map(p => ({ key: p.month, line: p.line, month: monthLabel(p.month), net: f(p.line.net), gross: f(p.line.gross + p.line.bonus), deductions: f(deductions(p.line)), status: 'Paid' }));
  }
  private load(): ProfileDetails {
    const id = this.auth.currentUser!.id, u = this.tenant.user(id)!;
    const all = this.tenant.users(this.auth.companyId);
    const joined = u.joinDate ? new Date(u.joinDate + 'T00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Not set';
    return { name: u.name, role: u.title || this.tenant.role(u.roleId)?.name || '', department: u.dept || 'Not set', employeeId: u.companyId ? 'E' + (101 + all.findIndex(x => x.id === id)) : 'Platform',
      manager: this.tenant.user(u.managerId ?? '')?.name ?? 'No manager', joined, email: u.email, phone: u.phone ?? '', location: u.location ?? '', bio: u.bio ?? '', birthday: u.birthday ?? '' };
  }
  private feed() {
    this.backfill();
    const tones: Record<string, string> = { in: 'bg-mint/20 text-ink', out: 'bg-brand-soft text-brand', leave: 'bg-sun/35 text-ink', reg: 'bg-rose/15 text-rose', money: 'bg-mint/20 text-ink', ticket: 'bg-brand-soft text-brand', time: 'bg-sun/35 text-ink', asset: 'bg-paper text-ink', profile: 'bg-paper text-ink' };
    const startOfDay = (t: number) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); }, today = startOfDay(Date.now());
    const when = (t: number) => { const time = new Date(t).toLocaleTimeString('en-GB', { hour: 'numeric', minute: '2-digit' }), day = startOfDay(t); return day === today ? `Today, ${time}` : day === today - 864e5 ? `Yesterday, ${time}` : `${new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}, ${time}`; };
    return this.feedSvc.mine(15).map(a => ({ title: a.title, detail: a.detail, date: when(a.at), tone: tones[a.kind] ?? 'bg-paper text-ink' }));
  }
  /** Brings earlier history into the feed once, using the real time each record was created. */
  private backfill() {
    if (this.feedSvc.count() > 0) return;
    const me = this.auth.currentUser!.id, items: { at: number; kind: string; title: string; detail: string }[] = [], stamp = (id: string, tail = 0) => parseInt(tail ? id.slice(0, -tail) : id, 36);
    for (let i = 0; i < 14; i++) { const d = new Date(); d.setDate(d.getDate() - i); const date = d.toLocaleDateString('en-CA'), r = this.att.rec(me, date);
      if (r.in) items.push({ at: new Date(`${date}T${r.in}`).getTime(), kind: 'in', title: 'Checked in', detail: `at ${r.in}` }); if (r.out) items.push({ at: new Date(`${date}T${r.out}`).getTime(), kind: 'out', title: 'Checked out', detail: `at ${r.out}` }); }
    this.leave.mine().forEach(l => items.push({ at: stamp(l.id), kind: 'leave', title: `Leave ${l.status === 'Pending' ? 'requested' : l.status.toLowerCase()}`, detail: `${l.type} ${l.from} to ${l.to}` }));
    this.att.myRegs().forEach(r => items.push({ at: stamp(r.id, 3), kind: 'reg', title: `Regularization ${r.status === 'Pending' ? 'requested' : r.status.toLowerCase()}`, detail: r.date }));
    this.expenses.mine().forEach(c => items.push({ at: c.at, kind: 'money', title: `Expense claim ${c.status === 'Pending' ? 'submitted' : c.status.toLowerCase()}`, detail: `₹${c.amount} ${c.cat}` }));
    this.feedSvc.backfill(items.filter(i => i.at > 0));
  }
  get initials() { return this.profile.name.split(/\s+/).map(p => p[0]).join('').slice(0, 2).toUpperCase(); }

  get photo() { return this.auth.currentUser?.photo; }
  async pickPhoto(e: Event) {
    const input = e.target as HTMLInputElement, file = input.files?.[0]; input.value = ''; if (!file) return;
    let photo: string; try { photo = await squarePhoto(file, 256); } catch { this.success = ''; this.error = 'This picture could not be opened. Choose a JPG or PNG photo.'; return; }
    this.setPhoto(photo);
  }
  setPhoto(photo: string) {
    this.error = this.success = '';
    try { this.tenant.setPhoto(photo); this.success = photo ? 'Profile photo updated.' : 'Profile photo removed.'; this.activity = this.feed(); } catch (e: any) { this.error = e.message; }
  }

  birthdayLabel = birthdayLabel;
  startEdit() { this.tab = 'Overview'; this.editProfile = { ...this.profile }; this.error = this.success = ''; this.editing = true; }
  cancelEdit() { this.editProfile = { ...this.profile }; this.error = ''; this.editing = false; }
  saveEdit() {
    this.error = this.success = '';
    try {
      const { phone, location, bio, birthday } = this.editProfile;
      this.tenant.updateSelf({ phone: phone.trim(), location: location.trim(), bio: bio.trim(), birthday });
      this.profile = this.load(); this.editing = false; this.success = 'Profile updated successfully.'; this.activity = this.feed();
    } catch (e: any) { this.error = e.message; }
  }
  changePassword() {
    this.error = this.success = '';
    try {
      if (this.pw.next !== this.pw.confirm) throw new Error('The new passwords do not match.');
      this.tenant.changePassword(this.pw.current, this.pw.next);
      this.pw = { current: '', next: '', confirm: '' }; this.success = 'Password changed.'; this.activity = this.feed();
    } catch (e: any) { this.error = e.message; }
  }
  downloadPayslip(p: { key: string; line: import('../core/payroll.service').Line }) { this.payroll.pdf(p.key, p.line); }
}
