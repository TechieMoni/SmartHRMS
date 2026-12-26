import { Injectable, Injector, inject } from '@angular/core';
import { ApiService } from './api.service';
import { AuthService } from './auth.service';

const STAGES = ['Applied', 'Screening', 'Interview', 'Offer', 'Hired'];

@Injectable({ providedIn: 'root' })
export class TalentApi {
  private api = inject(ApiService);
  private injector = inject(Injector);
  private get auth() { return this.injector.get(AuthService); }
  goals: any[] = [];
  reviews: any[] = [];
  team: any[] = [];
  jobs: any[] = [];
  cands: any[] = [];
  courses: any[] = [];
  surveys: any[] = [];
  shifts: any[] = [];
  roster: Record<string, string> = {};
  declaration: any = null;
  declarations: any[] = [];
  analytics: any = null;
  schedules: any[] = [];
  history: any[] = [];

  async hydrate() {
    await Promise.all([
      this.loadGoals(), this.loadRecruitment(), this.loadTraining(), this.loadSurveys(),
      this.loadShifts(), this.loadDeclarations(), this.loadReports()
    ]);
  }

  async loadGoals() {
    this.goals = ((await this.api.get<any[]>('/performance/goals').catch(() => [])) ?? []).map(g => ({
      id: g.id, userId: g.userId, title: g.title, due: g.dueDate ?? g.due ?? '', progress: g.progress ?? 0
    }));
    this.team = await this.api.get<any[]>('/performance/team').catch(() => []) ?? [];
    this.reviews = this.team.filter(t => t.review).map(t => ({
      userId: t.userId, rating: t.review.rating, comment: t.review.comment, by: t.review.reviewerId, at: 0
    }));
    for (const row of this.team) {
      for (const g of row.goals ?? []) {
        if (!this.goals.some(x => x.id === g.id)) this.goals.push({ id: g.id, userId: g.userId, title: g.title, due: g.dueDate ?? '', progress: g.progress ?? 0 });
      }
    }
  }
  async addGoal(title: string, due: string) { await this.api.post('/performance/goals', { title, due }); await this.loadGoals(); }
  async setProgress(id: string, progress: number) { await this.api.patch(`/performance/goals/${id}`, { progress }); await this.loadGoals(); }
  async deleteGoal(id: string) { await this.api.delete(`/performance/goals/${id}`); await this.loadGoals(); }
  async review(userId: string, rating: number, comment: string) { await this.api.put(`/performance/reviews/${userId}`, { rating, comment }); await this.loadGoals(); }

  async loadRecruitment() {
    if (!this.auth.can('recruitment')) { this.jobs = []; this.cands = []; return; }
    const jobs = await this.api.get<any[]>('/recruitment/jobs').catch(() => []) ?? [];
    const cands = await this.api.get<any[]>('/recruitment/candidates').catch(() => []) ?? [];
    this.jobs = jobs.map(j => ({ id: j.id, title: j.title, dept: j.dept, location: j.location, openings: j.openings, open: j.status !== 'Closed', posted: '' }));
    this.cands = cands.map(c => ({
      id: c.id, name: c.name, email: c.email, phone: c.phone ?? '', source: c.source ?? '', jobId: c.jobId,
      stage: c.stage === 'Rejected' ? -1 : Math.max(0, STAGES.indexOf(c.stage)),
      interview: c.interviewDate ?? '', ctc: c.ctc ? String(c.ctc) : '', note: '', reason: '',
      log: (c.log ?? []).map((e: any) => ({ at: Date.parse(e.at), text: e.text }))
    }));
  }
  async addJob(job: any) { await this.api.post('/recruitment/jobs', job); await this.loadRecruitment(); }
  async saveJob(job: any) { await this.api.put(`/recruitment/jobs/${job.id}`, { ...job, status: job.open ? 'Open' : 'Closed' }); await this.loadRecruitment(); }
  async addCand(c: any) { await this.api.post('/recruitment/candidates', c); await this.loadRecruitment(); }
  async saveCand(c: any) { await this.api.put(`/recruitment/candidates/${c.id}`, { interview: c.interview, ctc: c.ctc, note: c.note }); await this.loadRecruitment(); }
  async moveCand(c: any, stage: string, extra: any = {}) { await this.api.post(`/recruitment/candidates/${c.id}/stage`, { stage, interview: c.interview, interviewDate: (c.interview || '').slice(0, 10), ctc: c.ctc, note: extra.note }); await this.loadRecruitment(); }
  async convert(c: any, hire: any) { await this.api.post(`/recruitment/candidates/${c.id}/convert`, hire); await this.loadRecruitment(); }

  async loadTraining() {
    const manage = this.auth.can('employees.manage');
    const rows = manage ? await this.api.get<any[]>('/training').catch(() => []) : await this.api.get<any[]>('/training/mine').catch(() => []);
    this.courses = (rows ?? []).map(c => ({
      id: c.id, title: c.title, desc: c.description ?? '', mandatory: !!c.mandatory, due: c.dueDate ?? '', dept: c.dept ?? '',
      done: c.done ?? (c.completed ? { [this.auth.currentUser?.id ?? '']: '1' } : {})
    }));
  }
  async addCourse(f: any) { await this.api.post('/training', { title: f.title, description: f.desc, dueDate: f.due, mandatory: f.mandatory, dept: f.dept }); await this.loadTraining(); }
  async completeCourse(id: string) { await this.api.post(`/training/${id}/complete`); await this.loadTraining(); }
  async deleteCourse(id: string) { await this.api.delete(`/training/${id}`); await this.loadTraining(); }

  async loadSurveys() {
    const rows = this.auth.can('employees.manage')
      ? await this.api.get<any[]>('/surveys').catch(() => [])
      : await this.api.get<any[]>('/surveys/open').catch(() => []);
    this.surveys = [];
    for (const s of rows ?? []) {
      const results = this.auth.can('employees.manage') ? await this.api.get<any>(`/surveys/${s.id}/results`).catch(() => null) : null;
      this.surveys.push({
        id: s.id, title: s.title, anon: !!s.anonymous, open: s.status === 'Open',
        qs: (s.questions ?? []).map((q: any) => ({ id: q.id, text: q.text, type: q.type })),
        by: s.submitted ? [this.auth.currentUser?.id] : [],
        answers: results ? [{ a: Object.fromEntries((results.results ?? []).map((q: any) => [q.id, q.average ?? (q.answers ?? [])[0] ?? ''])) }] : [],
        results
      });
    }
  }
  async addSurvey(f: any) { await this.api.post('/surveys', { title: f.title, anonymous: f.anon, questions: f.qs }); await this.loadSurveys(); }
  async respond(id: string, answers: Record<string, string | number>) { await this.api.post(`/surveys/${id}/responses`, { answers }); await this.loadSurveys(); }
  async closeSurvey(id: string) { await this.api.post(`/surveys/${id}/close`); await this.loadSurveys(); }

  async loadShifts(weekStart?: string) {
    if (!this.auth.can('shifts')) { this.shifts = []; this.roster = {}; return; }
    const start = weekStart ?? this.monday();
    const [shifts, roster] = await Promise.all([
      this.api.get<any[]>('/shifts').catch(() => []),
      this.api.get<any[]>(`/shifts/roster?weekStart=${start}`).catch(() => [])
    ]);
    this.shifts = (shifts ?? []).map(s => ({ id: s.id, name: s.name, start: s.startTime ?? s.start, end: s.endTime ?? s.end }));
    this.roster = {};
    for (const r of roster ?? []) this.roster[r.userId + ':' + (r.workDate ?? r.date)] = r.shiftId;
  }
  async saveShift(id: string | null, f: any) {
    if (id) await this.api.put(`/shifts/${id}`, f); else await this.api.post('/shifts', f);
    await this.loadShifts();
  }
  async deleteShift(id: string) { await this.api.delete(`/shifts/${id}`); await this.loadShifts(); }
  async putRoster(userId: string, date: string, shiftId: string) { await this.api.put('/shifts/roster', { userId, date, shiftId: shiftId || null }); }
  async fillRoster(weekStart: string, shiftId: string) { await this.api.post('/shifts/roster/fill', { weekStart, shiftId }); await this.loadShifts(weekStart); }
  async copyRoster(weekStart: string) { await this.api.post('/shifts/roster/copy-last-week', { weekStart }); await this.loadShifts(weekStart); }

  async loadDeclarations() {
    this.declaration = await this.api.get<any>('/declarations/mine').catch(() => null);
    this.declarations = this.auth.can('payroll.manage') ? await this.api.get<any[]>('/declarations/review').catch(() => []) ?? [] : [];
  }
  async saveDeclaration(d: any) { await this.api.put('/declarations/mine', d); await this.loadDeclarations(); }
  async submitDeclaration(d: any) { await this.api.put('/declarations/mine', d); await this.api.post('/declarations/mine/submit'); await this.loadDeclarations(); }
  async decideDeclaration(userId: string, approve: boolean, note?: string) {
    await this.api.post(`/declarations/${userId}/${approve ? 'approve' : 'return'}`, { note });
    await this.loadDeclarations();
  }

  async loadReports() {
    if (!this.auth.can('reports')) return;
    this.schedules = await this.api.get<any[]>('/reports/schedules').catch(() => []) ?? [];
    this.history = await this.api.get<any[]>('/reports/history').catch(() => []) ?? [];
  }
  async reportCsv(key: string, month?: string) {
    const data = await this.api.get<{ csv: string }>(`/reports/${key}${month ? '?month=' + month : ''}`);
    return data.csv;
  }
  async addSchedule(reportKey: string, cadence: string) { await this.api.post('/reports/schedules', { reportKey, cadence }); await this.loadReports(); }
  async deleteSchedule(id: string) { await this.api.delete(`/reports/schedules/${id}`); await this.loadReports(); }
  async loadAnalytics() { this.analytics = await this.api.get<any>('/analytics').catch(() => null); }

  monday() {
    const n = new Date(); n.setDate(n.getDate() - ((n.getDay() + 6) % 7));
    return n.toLocaleDateString('en-CA');
  }
}
