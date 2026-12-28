import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../core/auth.service';
import { ToastService } from '../core/toast.service';
import { TalentApi } from '../core/talent.service';

interface Q { id: string; text: string; type: 'rating' | 'text'; }
interface Survey { id: string; title: string; anon: boolean; open: boolean; qs: Q[]; by: string[]; answers: { uid?: string; a: Record<string, string | number> }[]; results?: any; }

@Component({ standalone: true, imports: [CommonModule, FormsModule], templateUrl: './surveys.component.html' })
export class SurveysComponent {
  private talent = inject(TalentApi); private auth = inject(AuthService); private toast = inject(ToastService);
  manage = this.auth.can('employees.manage'); me = this.auth.currentUser!.id; tab = 'Open surveys'; tabs = this.manage ? ['Open surveys', 'Results'] : ['Open surveys'];
  get list() { return this.talent.surveys as Survey[]; }
  modal = ''; error = ''; fe: Record<string, string> = {};
  f = { title: '', anon: true, qs: [{ id: 'q1', text: '', type: 'rating' as 'rating' | 'text' }] };
  taking: Survey | null = null; ans: Record<string, string | number> = {};
  constructor() { void this.talent.loadSurveys(); }
  get open() { return this.list.filter(s => s.open); }
  done(s: Survey) { return s.by.includes(this.me); }
  addQ() { this.f.qs = [...this.f.qs, { id: 'q' + (this.f.qs.length + 1) + Date.now() % 1000, text: '', type: 'rating' }]; }
  delQ(i: number) { this.f.qs = this.f.qs.filter((_, n) => n !== i); }
  async create() {
    this.fe = {}; this.error = '';
    if (this.f.title.trim().length < 3) this.fe['title'] = 'Enter a survey title.';
    if (!this.f.qs.length || this.f.qs.some(q => q.text.trim().length < 3)) this.fe['qs'] = 'Every question needs at least 3 characters.';
    if (Object.keys(this.fe).length) { this.error = 'Please fix the highlighted fields.'; return; }
    try {
      await this.talent.addSurvey({ title: this.f.title.trim(), anon: this.f.anon, qs: this.f.qs.map(q => ({ ...q, text: q.text.trim() })) });
      this.modal = ''; this.f = { title: '', anon: true, qs: [{ id: 'q1', text: '', type: 'rating' }] }; this.toast.ok('Survey published to everyone.');
    } catch (e: any) { this.error = e.message; }
  }
  publish(s: Survey) {
    s.status = 'Open'; this.save(); this.audit.log('Survey published', s.title);
    this.tenant.users(this.auth.companyId).filter(u => u.active && u.id !== this.me).forEach(u => this.notes.push(u.id, `New survey: ${s.title}${s.due ? ` (by ${s.due})` : ''}.`, '/surveys'));
    this.toast.ok('Survey published. Everyone has been notified.');
  }
  close(s: Survey) { s.status = 'Closed'; this.save(); this.toast.ok('Survey closed. No more responses.'); }
  remind(s: Survey) {
    const who = this.tenant.users(this.auth.companyId).filter(u => u.active && !s.by.includes(u.id) && u.id !== this.me);
    who.forEach(u => this.notes.push(u.id, `Reminder: please complete the survey "${s.title}".`, '/surveys')); this.toast.ok(`Reminder sent to ${who.length} ${who.length === 1 ? 'person' : 'people'}.`);
  }
  remove(s: Survey) { if (!window.confirm(`Delete the draft "${s.title}"?`)) return; this.list = this.list.filter(x => x !== s); this.save(); }
  take(s: Survey) { this.taking = s; this.ans = {}; this.error = ''; this.modal = 'take'; }
  async submit() {
    const s = this.taking!;
    if (this.state(s) !== 'Open') { this.error = 'This survey is closed.'; return; }
    if (this.done(s)) { this.error = 'You have already responded.'; return; }
    try { await this.talent.respond(s.id, this.ans); this.modal = ''; this.toast.ok('Thank you. Your response was recorded.'); }
    catch (e: any) { this.error = e.message; }
  }
  async close(s: Survey) { await this.talent.closeSurvey(s.id); this.toast.ok('Survey closed.'); }
  avg(s: Survey, q: Q) {
    const row = s.results?.results?.find((x: any) => x.id === q.id);
    if (row?.average != null) return Number(row.average).toFixed(1);
    const v = s.answers.map(a => +a.a[q.id]).filter(n => n > 0); return v.length ? (v.reduce((x, y) => x + y, 0) / v.length).toFixed(1) : '-';
  }
  texts(s: Survey, q: Q) {
    const row = s.results?.results?.find((x: any) => x.id === q.id);
    if (row?.answers) return row.answers;
    return s.answers.map(a => String(a.a[q.id] ?? '')).filter(Boolean);
  }
}
