import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../core/auth.service';
import { TenantService } from '../core/tenant.service';
import { TalentApi } from '../core/talent.service';

interface Job { id: string; title: string; dept: string; location: string; openings: number; open: boolean; posted: string; }
interface Cand {
  id: string; name: string; email: string; phone: string; source: string; jobId: string; stage: number;
  interview: string; ctc: string; note: string; reason: string; employeeId?: string; log: { at: number; text: string }[];
}
const blankJob = () => ({ title: '', dept: '', location: '', openings: 1 });
const blankCand = () => ({ name: '', email: '', phone: '', source: 'Referral', jobId: '' });
const STAGES = ['Applied', 'Screening', 'Interview', 'Offer', 'Hired'];

@Component({ standalone: true, imports: [CommonModule, FormsModule], templateUrl: './recruitment.component.html' })
export class RecruitmentComponent {
  private talent = inject(TalentApi); private auth = inject(AuthService); private tenant = inject(TenantService);
  stages = STAGES;
  sources = ['Referral', 'Job portal', 'Website', 'Agency', 'Campus'];
  get jobs() { return this.talent.jobs as Job[]; }
  get cands() { return this.talent.cands as Cand[]; }
  company = this.tenant.companies.find(c => c.id === this.auth.companyId)?.name ?? '';
  tab = 'Pipeline'; filter = ''; q = ''; error = ''; saved = '';
  jobForm = blankJob(); candForm = blankCand(); modal = ''; id = ''; reason = '';
  hire = { password: '', roleId: 'employee', joinDate: '', managerId: '' };
  constructor() { void this.talent.loadRecruitment(); }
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
  private async run(fn: () => void | Promise<void>, ok = '') { this.error = this.saved = ''; try { await fn(); this.saved = ok; } catch (e: any) { this.error = e.message; } }

  addJob() {
    this.run(async () => {
      const f = this.jobForm;
      if (!f.title.trim()) throw new Error('Enter a job title.');
      if (!(f.openings >= 1)) throw new Error('Openings must be at least 1.');
      await this.talent.addJob({ ...f, title: f.title.trim() });
      this.jobForm = blankJob(); this.modal = '';
    });
  }
  toggleJob(j: Job) { this.run(async () => { if (!j.open && this.hired(j) >= j.openings) throw new Error('All openings are filled. Raise the openings count first.'); await this.talent.saveJob({ ...j, open: !j.open }); }); }
  setOpenings(j: Job, n: number) { this.run(async () => { if (n < this.hired(j) || n < 1) throw new Error('Openings cannot be below the number already hired.'); await this.talent.saveJob({ ...j, openings: n }); }); }
  addCand() {
    this.run(async () => {
      const f = this.candForm, j = this.job(f.jobId);
      if (!f.name.trim() || !/^\S+@\S+\.\S+$/.test(f.email)) throw new Error('Enter a name and a valid email.');
      if (!j?.open) throw new Error('Choose an open job.');
      if (this.cands.some(c => c.jobId === j.id && c.stage >= -1 && c.email.toLowerCase() === f.email.toLowerCase())) throw new Error('This candidate already applied for that job.');
      await this.talent.addCand({ ...f, name: f.name.trim() });
      this.candForm = blankCand(); this.modal = '';
    });
  }
  open(c: Cand) { this.id = c.id; this.error = this.saved = ''; this.reason = ''; }
  saveDetails(c: Cand) { this.run(async () => this.talent.saveCand(c), 'Saved.'); }
  move(c: Cand, by: 1 | -1) {
    this.run(async () => {
      const to = c.stage + by, j = this.job(c.jobId);
      if (to < 0 || to > 4) return;
      if (to === 2 && !c.interview) { this.open(c); throw new Error('Set the interview date before moving to Interview.'); }
      if (to === 3 && c.stage === 2 && c.interview > new Date().toISOString().slice(0, 16)) throw new Error('The interview has not happened yet.');
      if (to === 4) {
        if (!c.ctc.trim()) { this.open(c); throw new Error('Enter the offered CTC before marking as Hired.'); }
        if (j && this.hired(j) >= j.openings) throw new Error('All openings for this job are filled.');
      }
      await this.talent.moveCand(c, STAGES[to], { note: `Moved to ${STAGES[to]}` });
      if (to === 4 && j && this.hired(j) + 1 >= j.openings) await this.talent.saveJob({ ...j, open: false });
    });
  }
  reject(c: Cand) {
    this.run(async () => {
      if (!this.reason.trim()) throw new Error('Give a reason for rejecting.');
      await this.talent.moveCand(c, 'Rejected', { note: 'Rejected: ' + this.reason.trim() }); this.id = '';
    });
  }
  reconsider(c: Cand) { this.run(async () => this.talent.moveCand(c, 'Applied', { note: 'Reconsidered' })); }
  convert(c: Cand) {
    this.run(async () => {
      await this.talent.convert(c, this.hire);
      await this.tenant.hydrate();
      this.hire = { password: '', roleId: 'employee', joinDate: '', managerId: '' }; this.modal = '';
    }, 'Employee created. Continue onboarding in Employees.');
  }
}
