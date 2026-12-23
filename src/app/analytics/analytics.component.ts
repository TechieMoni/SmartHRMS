import { Component, inject } from '@angular/core';
import { AuthService } from '../core/auth.service';
import { CompanyStore } from '../core/company-store';
import { LeaveService } from '../core/leave.service';
import { MetricsService } from '../core/metrics.service';
import { TenantService } from '../core/tenant.service';

interface Group { title: string; rows: { label: string; value: number; pct: number }[]; }

@Component({ selector: 'app-analytics', templateUrl: './analytics.component.html' })
export class AnalyticsComponent {
  private auth = inject(AuthService); private tenant = inject(TenantService); private store = inject(CompanyStore); private leave = inject(LeaveService); private metrics = inject(MetricsService);
  private users = this.tenant.users(this.auth.companyId);
  private cands = this.store.read<{ stage: number }[]>('cands', []);
  private goals = this.store.read<{ progress: number }[]>('goals', []);
  private reviews = this.store.read<{ rating: number }[]>('reviews', []);
  private leaves = this.leave.company();
  private tally(items: string[]): Group['rows'] {
    const m = new Map<string, number>(); items.forEach(i => m.set(i, (m.get(i) ?? 0) + 1));
    const max = Math.max(1, ...m.values());
    return [...m].map(([label, value]) => ({ label, value, pct: Math.round(value / max * 100) }));
  }
  state = (u: { active: boolean; status?: string }) => u.active ? u.status || 'Active' : 'Disabled';
  private buildStats() {
    const avg = (a: number[]) => a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length * 10) / 10 : 0;
    return [
      ['Headcount', this.metrics.headcount(), 'bg-brand text-white'],
      ['Pending leave requests', this.metrics.pendingLeave(), 'bg-sun text-ink'],
      ['Avg goal progress', avg(this.goals.map(g => g.progress)) + '%', 'bg-mint text-ink'],
      ['Avg review rating', avg(this.reviews.map(r => r.rating)) || '-', 'bg-white text-ink border border-ink/10']
    ];
  }
  private buildGroups(): Group[] {
    return [
      { title: 'People by status', rows: this.tally(this.users.map(this.state)) },
      { title: 'People by department', rows: this.tally(this.users.map(u => u.dept || 'No department')) },
      { title: 'People by role', rows: this.tally(this.users.map(u => this.tenant.role(u.roleId)?.name ?? '')) },
      { title: 'Leave days taken, by type', rows: this.tally(this.leaves.filter(l => l.status === 'Approved').flatMap(l => Array(Math.ceil(l.days)).fill(l.type))) },
      { title: 'Leave requests by outcome', rows: this.tally(this.leaves.map(l => l.status)) },
      { title: 'Hiring pipeline', rows: this.tally(this.cands.filter(c => c.stage >= 0).map(c => ['Applied', 'Screening', 'Interview', 'Offer', 'Hired'][c.stage])) }
    ];
  }
  stats = this.buildStats();
  groups = this.buildGroups();
}
