import { Component, inject } from '@angular/core';
import { AuthService } from '../core/auth.service';
import { TenantService } from '../core/tenant.service';
import { TalentApi } from '../core/talent.service';

interface Goal { id: string; userId: string; title: string; due: string; progress: number; }
interface Review { userId: string; rating: number; comment: string; by: string; at: number; }

@Component({ selector: 'app-performance', templateUrl: './performance.component.html' })
export class PerformanceComponent {
  auth = inject(AuthService); tenant = inject(TenantService); private talent = inject(TalentApi);
  me = this.auth.currentUser!.id;
  get goals() { return this.talent.goals as Goal[]; }
  get reviews() { return this.talent.reviews as Review[]; }
  tab = 'My goals'; title = ''; due = ''; error = ''; saved = '';
  person = ''; rating = 3; comment = '';
  constructor() { void this.talent.loadGoals(); }
  get team() { return this.tenant.scope(); }
  get mine() { return this.goals.filter(g => g.userId === this.me); }
  of(id: string) { return this.goals.filter(g => g.userId === id); }
  avg(id: string) { const g = this.of(id); return g.length ? Math.round(g.reduce((n, x) => n + x.progress, 0) / g.length) : 0; }
  review(id: string) { return this.reviews.find(r => r.userId === id); }
  async add() {
    this.error = '';
    if (!this.title.trim() || !this.due) { this.error = 'Enter a goal and a due date.'; return; }
    try { await this.talent.addGoal(this.title.trim(), this.due); this.title = this.due = ''; }
    catch (e: any) { this.error = e.message; }
  }
  async setProgress(g: Goal, v: number) { if (g.userId === this.me) await this.talent.setProgress(g.id, +v); }
  async remove(g: Goal) { if (g.userId === this.me) await this.talent.deleteGoal(g.id); }
  pick(id: string) { this.person = id; const r = this.review(id); this.rating = r?.rating ?? 3; this.comment = r?.comment ?? ''; this.saved = this.error = ''; }
  async submit() {
    if (!this.team.some(u => u.id === this.person)) { this.error = 'You cannot review this person.'; return; }
    if (!this.comment.trim()) { this.error = 'Add a short comment.'; return; }
    try { await this.talent.review(this.person, this.rating, this.comment.trim()); this.error = ''; this.saved = 'Review saved.'; }
    catch (e: any) { this.error = e.message; }
  }
}
