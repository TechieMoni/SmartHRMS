import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';
import { AuthService } from './auth.service';
import { ApiService } from './api.service';

/** Per-company in-memory store. Seeded from mock JSON or the live API. */
@Injectable({ providedIn: 'root' })
export class CompanyStore {
  private auth = inject(AuthService);
  private http = inject(HttpClient);
  private api = inject(ApiService);
  private memory = new Map<string, unknown>();
  private loadedFor = '';

  async hydrate() {
    const cid = this.auth.companyId;
    if (!cid) { this.memory.clear(); this.loadedFor = ''; return; }
    const stamp = `${cid}:${this.auth.currentUser?.id ?? ''}`;
    if (this.loadedFor === stamp && this.memory.size) return;
    this.memory.clear();
    this.loadedFor = stamp;
    if (environment.useMockData) {
      const all = await firstValueFrom(this.http.get<Record<string, Record<string, unknown>>>(`${environment.mockDataUrl}/company-store.json`)).catch(() => ({} as Record<string, Record<string, unknown>>));
      const seed = all[cid] ?? {};
      for (const [name, value] of Object.entries(seed)) this.memory.set(this.k(name), this.clone(value));
      return;
    }
    await this.hydrateFromApi();
  }

  read<T>(name: string, fallback: T): T {
    const value = this.memory.get(this.k(name));
    return value === undefined ? fallback : this.clone(value as T);
  }
  write(name: string, value: unknown) { this.memory.set(this.k(name), this.clone(value)); }
  id() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 5); }

  private k(name: string) { return `${this.auth.companyId}_${name}`; }
  private clone<T>(value: T): T { return JSON.parse(JSON.stringify(value)); }

  private async hydrateFromApi() {
    const me = this.auth.currentUser?.id ?? '';
    const [posts, docs, surveys, courses, jobs, cands, goals] = await Promise.all([
      this.api.get<any[]>('/announcements').catch(() => []),
      this.api.get<any[]>('/documents').catch(() => []),
      this.api.get<any[]>('/surveys').catch(() => []),
      this.api.get<any[]>('/training').catch(() => this.api.get<any[]>('/training/mine').catch(() => [])),
      this.api.get<any[]>('/recruitment/jobs').catch(() => []),
      this.api.get<any[]>('/recruitment/candidates').catch(() => []),
      this.api.get<any[]>('/performance/goals').catch(() => [])
    ]);
    this.write('posts', (posts ?? []).map(p => ({
      id: p.id, userId: p.authorId, by: p.by || '', kind: p.kind || 'Announcement', text: p.body || p.title || '',
      at: Date.parse(p.at) || Date.now(), likedBy: p.liked ? [me] : [], pinned: !!p.pinned
    })));
    this.write('docs', (docs ?? []).map(d => ({ id: d.id, name: d.name, folder: d.folder, ownerId: d.ownerId })));
    this.write('surveys', (surveys ?? []).map(s => ({
      id: s.id, title: s.title, desc: s.description ?? '', anon: !!s.anonymous, status: s.status ?? 'Open', due: s.dueDate ?? '',
      qs: s.questions ?? [], by: s.submitted ? [me] : [], answers: [], created: Date.parse(s.at) || 0
    })));
    this.write('courses', (courses ?? []).map(c => ({
      id: c.id, title: c.title, desc: c.description ?? '', category: 'Other', minutes: 30, link: '', mandatory: !!c.mandatory,
      due: c.dueDate ?? '', dept: c.dept ?? '', started: {}, done: c.done ?? {}
    })));
    this.write('jobs', (jobs ?? []).map(j => ({ id: j.id, title: j.title, open: j.status !== 'Closed', openings: j.openings ?? 1 })));
    this.write('cands', (cands ?? []).map(c => ({ stage: c.stage, jobId: c.jobId, source: c.source })));
    this.write('goals', (goals ?? []).map(g => ({
      id: g.id, userId: g.userId, title: g.title, desc: g.desc ?? '', weight: g.weight ?? 0, due: g.dueDate ?? g.due ?? '', progress: g.progress ?? 0, cycle: g.cycle ?? ''
    })));
    this.write('reviews', []);
    this.write('comments', {});
    this.write('activity', []);
  }
}
