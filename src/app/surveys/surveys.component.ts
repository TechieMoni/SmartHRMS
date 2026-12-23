import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuditService } from '../core/audit.service';
import { AuthService } from '../core/auth.service';
import { CompanyStore } from '../core/company-store';
import { ToastService } from '../core/toast.service';

interface Q { id: string; text: string; type: 'rating' | 'text'; }
interface Survey { id: string; title: string; anon: boolean; open: boolean; qs: Q[]; by: string[]; answers: { uid?: string; a: Record<string, string | number> }[]; }

@Component({ standalone: true, imports: [CommonModule, FormsModule], templateUrl: './surveys.component.html' })
export class SurveysComponent {
  private store = inject(CompanyStore); private auth = inject(AuthService); private toast = inject(ToastService); private audit = inject(AuditService);
  manage = this.auth.can('employees.manage'); me = this.auth.currentUser!.id; tab = 'Open surveys'; tabs = this.manage ? ['Open surveys', 'Results'] : ['Open surveys'];
  list: Survey[] = this.store.read<Survey[]>('surveys', []);
  modal = ''; error = ''; fe: Record<string, string> = {};
  f = { title: '', anon: true, qs: [{ id: 'q1', text: '', type: 'rating' as 'rating' | 'text' }] };
  taking: Survey | null = null; ans: Record<string, string | number> = {};
  get open() { return this.list.filter(s => s.open); }
  done(s: Survey) { return s.by.includes(this.me); }
  private save() { this.store.write('surveys', this.list); }
  addQ() { this.f.qs = [...this.f.qs, { id: 'q' + (this.f.qs.length + 1) + Date.now() % 1000, text: '', type: 'rating' }]; }
  delQ(i: number) { this.f.qs = this.f.qs.filter((_, n) => n !== i); }
  create() {
    this.fe = {}; this.error = '';
    if (this.f.title.trim().length < 3) this.fe['title'] = 'Enter a survey title.';
    if (!this.f.qs.length || this.f.qs.some(q => q.text.trim().length < 3)) this.fe['qs'] = 'Every question needs at least 3 characters.';
    if (Object.keys(this.fe).length) { this.error = 'Please fix the highlighted fields.'; return; }
    this.list = [{ id: this.store.id(), title: this.f.title.trim(), anon: this.f.anon, open: true, qs: this.f.qs.map(q => ({ ...q, text: q.text.trim() })), by: [], answers: [] }, ...this.list]; this.save();
    this.audit.log('Survey created', this.f.title.trim()); this.modal = ''; this.f = { title: '', anon: true, qs: [{ id: 'q1', text: '', type: 'rating' }] }; this.toast.ok('Survey published to everyone.');
  }
  take(s: Survey) { this.taking = s; this.ans = {}; this.error = ''; this.modal = 'take'; }
  submit() {
    const s = this.taking!;
    if (s.qs.some(q => q.type === 'rating' && !this.ans[q.id])) { this.error = 'Please rate every rating question.'; return; }
    if (this.done(s)) { this.error = 'You have already responded.'; return; }
    s.by = [...s.by, this.me]; s.answers = [...s.answers, { uid: s.anon ? undefined : this.me, a: { ...this.ans } }]; this.save(); this.modal = ''; this.toast.ok('Thank you. Your response was recorded.');
  }
  close(s: Survey) { s.open = false; this.save(); this.toast.ok('Survey closed.'); }
  avg(s: Survey, q: Q) { const v = s.answers.map(a => +a.a[q.id]).filter(n => n > 0); return v.length ? (v.reduce((x, y) => x + y, 0) / v.length).toFixed(1) : '-'; }
  texts(s: Survey, q: Q) { return s.answers.map(a => String(a.a[q.id] ?? '')).filter(Boolean); }
}
