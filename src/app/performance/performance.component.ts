import { Component, inject } from '@angular/core';
import { AuthService } from '../core/auth.service';
import { CompanyStore } from '../core/company-store';
import { TenantService } from '../core/tenant.service';

interface Goal { id: string; userId: string; title: string; due: string; progress: number; }
interface Review { userId: string; rating: number; comment: string; by: string; at: number; }

@Component({ selector: 'app-performance', templateUrl: './performance.component.html' })
export class PerformanceComponent {
  auth = inject(AuthService); tenant = inject(TenantService); private store = inject(CompanyStore);
  me = this.auth.currentUser!.id;
  goals = this.store.read<Goal[]>('goals', []); reviews = this.store.read<Review[]>('reviews', []);
  tab = 'My goals'; title = ''; due = ''; error = ''; saved = '';
  person = ''; rating = 3; comment = '';
  get team() { return this.tenant.scope(); }
  get mine() { return this.goals.filter(g => g.userId === this.me); }
  of(id: string) { return this.goals.filter(g => g.userId === id); }
  avg(id: string) { const g = this.of(id); return g.length ? Math.round(g.reduce((n, x) => n + x.progress, 0) / g.length) : 0; }
  review(id: string) { return this.reviews.find(r => r.userId === id); }
  private save() { this.store.write('goals', this.goals); this.store.write('reviews', this.reviews); }
  add() {
    this.error = '';
    if (!this.title.trim() || !this.due) { this.error = 'Enter a goal and a due date.'; return; }
    this.goals = [...this.goals, { id: this.store.id(), userId: this.me, title: this.title.trim(), due: this.due, progress: 0 }];
    this.title = this.due = ''; this.save();
  }
  setProgress(g: Goal, v: number) { if (g.userId === this.me) { g.progress = +v; this.save(); } }
  remove(g: Goal) { if (g.userId === this.me) { this.goals = this.goals.filter(x => x !== g); this.save(); } }
  pick(id: string) { this.person = id; const r = this.review(id); this.rating = r?.rating ?? 3; this.comment = r?.comment ?? ''; this.saved = this.error = ''; }
  submit() {
    if (!this.team.some(u => u.id === this.person)) { this.error = 'You cannot review this person.'; return; }
    if (!this.comment.trim()) { this.error = 'Add a short comment.'; return; }
    this.reviews = [...this.reviews.filter(r => r.userId !== this.person), { userId: this.person, rating: this.rating, comment: this.comment.trim(), by: this.auth.currentUser!.name, at: Date.now() }];
    this.save(); this.error = ''; this.saved = 'Review saved.';
  }
}
