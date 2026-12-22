import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../core/auth.service';
import { CompanyStore } from '../core/company-store';
import { NotificationService } from '../core/notification.service';
import { TenantService } from '../core/tenant.service';

interface Job { id: string; title: string; dept: string; location: string; openings: number; open: boolean; posted: string; }
interface Cand {
  id: string; name: string; email: string; phone: string; source: string; jobId: string; stage: number;
  interview: string; ctc: string; note: string; reason: string; employeeId?: string; log: { at: number; text: string }[];
}
const blankJob = () => ({ title: '', dept: '', location: '', openings: 1 });
const blankCand = () => ({ name: '', email: '', phone: '', source: 'Referral', jobId: '' });

@Component({ standalone: true, imports: [CommonModule, FormsModule], templateUrl: './recruitment.component.html' })
export class RecruitmentComponent {
  private store = inject(CompanyStore); private auth = inject(AuthService); private tenant = inject(TenantService); private notes = inject(NotificationService);
  stages = ['Applied', 'Screening', 'Interview', 'Offer', 'Hired'];
  sources = ['Referral', 'Job portal', 'Website', 'Agency', 'Campus'];
  jobs = this.store.read<Job[]>('jobs', []); cands = this.store.read<Cand[]>('cands', []);
  company = this.tenant.companies.find(c => c.id === this.auth.companyId)?.name ?? '';
  tab = 'Pipeline'; filter = ''; q = ''; error = ''; saved = '';
  jobForm = blankJob(); candForm = blankCand(); modal = ''; id = ''; reason = '';
  hire = { password: '', roleId: 'employee', joinDate: '', managerId: '' };
  get canHire() { return this.auth.can('users') && this.auth.can('employees.manage'); }
  get roles() { return this.tenant.roles(this.auth.companyId).filter(r => r.id !== 'super' && this.auth.covers(r.permissions)); }
  get managers() { return this.tenant.users(this.auth.companyId).filter(u => u.active); }
  get openJobs() { return this.jobs.filter(j => j.open); }
  get shown() { return this.cands.filter(c => (!this.filter || c.jobId === this.filter) && (c.name + c.email).toLowerCase().includes(this.q.toLowerCase())); }
  get sel() { return this.cands.find(c => c.id === this.id); }
  at(i: number) { return this.shown.filter(c => c.stage === i); }
  get rejected() { return this.shown.filter(c => c.stage < 0); }
  get inProcess() { return this.cands.filter(c => c.stage >= 0 && c.stage < 4).length; }
  job(id: string) { return this.jobs.find(j => j.id === id); }
  hired(j: Job) { return this.cands.filter(c => c.jobId === j.id && c.stage === 4).length; }
  total(j: Job) { return this.cands.filter(c => c.jobId === j.id && c.stage >= 0).length; }
  private persist() { this.store.write('jobs', this.jobs); this.store.write('cands', this.cands); }
  private log(c: Cand, text: string) { c.log = [{ at: Date.now(), text: `${text} (${this.auth.currentUser?.name})` }, ...c.log]; }
  private run(fn: () => void, ok = '') { this.error = this.saved = ''; try { fn(); this.persist(); this.saved = ok; } catch (e: any) { this.error = e.message; } }

  addJob() {
    this.run(() => {
      const f = this.jobForm;
      if (!f.title.trim()) throw new Error('Enter a job title.');
      if (!(f.openings >= 1)) throw new Error('Openings must be at least 1.');
      this.jobs = [...this.jobs, { ...f, title: f.title.trim(), id: this.store.id(), open: true, posted: new Date().toISOString().slice(0, 10) }];
      this.jobForm = blankJob(); this.modal = '';
    });
  }
  toggleJob(j: Job) { this.run(() => { if (!j.open && this.hired(j) >= j.openings) throw new Error('All openings are filled. Raise the openings count first.'); j.open = !j.open; }); }
  setOpenings(j: Job, n: number) { this.run(() => { if (n < this.hired(j) || n < 1) throw new Error('Openings cannot be below the number already hired.'); j.openings = n; }); }
  addCand() {
    this.run(() => {
      const f = this.candForm, j = this.job(f.jobId);
      if (!f.name.trim() || !/^\S+@\S+\.\S+$/.test(f.email)) throw new Error('Enter a name and a valid email.');
      if (!j?.open) throw new Error('Choose an open job.');
      if (this.cands.some(c => c.jobId === j.id && c.stage >= -1 && c.email.toLowerCase() === f.email.toLowerCase())) throw new Error('This candidate already applied for that job.');
      const c: Cand = { ...f, name: f.name.trim(), id: this.store.id(), stage: 0, interview: '', ctc: '', note: '', reason: '', log: [] };
      this.log(c, 'Application added'); this.cands = [...this.cands, c]; this.candForm = blankCand(); this.modal = '';
    });
  }
  open(c: Cand) { this.id = c.id; this.error = this.saved = ''; this.reason = ''; }
  saveDetails(c: Cand) { this.run(() => this.log(c, 'Details updated'), 'Saved.'); }
  move(c: Cand, by: 1 | -1) {
    this.run(() => {
      const to = c.stage + by, j = this.job(c.jobId);
      if (to < 0 || to > 4) return;
      if (to === 2 && !c.interview) { this.open(c); throw new Error('Set the interview date before moving to Interview.'); }
      if (to === 3 && c.stage === 2 && c.interview > new Date().toISOString().slice(0, 16)) throw new Error('The interview has not happened yet.');
      if (to === 4) {
        if (!c.ctc.trim()) { this.open(c); throw new Error('Enter the offered CTC before marking as Hired.'); }
        if (j && this.hired(j) >= j.openings) throw new Error('All openings for this job are filled.');
      }
      c.stage = to; this.log(c, `Moved to ${this.stages[to]}`);
      if (to === 4 && j && this.hired(j) >= j.openings) { j.open = false; this.log(c, 'Job closed: all openings filled'); }
    });
  }
  reject(c: Cand) {
    this.run(() => {
      if (!this.reason.trim()) throw new Error('Give a reason for rejecting.');
      c.stage = -1; c.reason = this.reason.trim(); this.log(c, 'Rejected: ' + c.reason); this.id = '';
    });
  }
  reconsider(c: Cand) { this.run(() => { c.stage = 0; this.log(c, 'Reconsidered'); }); }
  convert(c: Cand) {
    this.run(() => {
      const j = this.job(c.jobId), h = this.hire;
      this.tenant.addUser(this.auth.companyId, { name: c.name, email: c.email, password: h.password, roleId: h.roleId, title: j?.title, dept: j?.dept, joinDate: h.joinDate, managerId: h.managerId || undefined, phone: c.phone });
      c.employeeId = this.tenant.users(this.auth.companyId).find(u => u.email === c.email.toLowerCase())?.id;
      this.log(c, 'Employee login created');
      if (h.managerId) this.notes.push(h.managerId, `${c.name} joins your team as ${j?.title ?? 'a new hire'}.`, '/employees');
      this.hire = { password: '', roleId: 'employee', joinDate: '', managerId: '' }; this.modal = '';
    }, 'Employee created. Continue onboarding in Employees.');
  }
}
