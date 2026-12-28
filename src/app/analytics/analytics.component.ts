import { Component, inject } from '@angular/core';
import { AuthService } from '../core/auth.service';
import { LeaveService } from '../core/leave.service';
import { MetricsService } from '../core/metrics.service';
import { PayrollService, monthLabel } from '../core/payroll.service';
import { TenantService } from '../core/tenant.service';
import { TalentApi } from '../core/talent.service';

interface Group { title: string; rows: { label: string; value: number; pct: number }[]; }

@Component({ selector: 'app-analytics', templateUrl: './analytics.component.html' })
export class AnalyticsComponent {
  private auth = inject(AuthService); private tenant = inject(TenantService); private leave = inject(LeaveService); private metrics = inject(MetricsService); private talent = inject(TalentApi);
  stats: (string | number)[][] = [];
  groups: Group[] = [];
  constructor() { void this.load(); }
  private tally(map: Record<string, number> | undefined, items?: string[]): Group['rows'] {
    const m = new Map<string, number>();
    if (map) Object.entries(map).forEach(([k, v]) => m.set(k, Number(v)));
    (items ?? []).forEach(i => m.set(i, (m.get(i) ?? 0) + 1));
    const max = Math.max(1, ...m.values());
    return [...m].map(([label, value]) => ({ label, value, pct: Math.round(value / max * 100) }));
  }
  private async load() {
    await this.talent.loadAnalytics();
    const a = this.talent.analytics;
    if (a) {
      this.stats = [
        ['Headcount', a.headcount, 'bg-brand text-white'],
        ['Pending leave requests', a.pendingLeave, 'bg-sun text-ink'],
        ['Avg goal progress', Math.round(a.avgGoalProgress) + '%', 'bg-mint text-ink'],
        ['Avg review rating', a.avgReviewRating ? Number(a.avgReviewRating).toFixed(1) : '-', 'bg-white text-ink border border-ink/10']
      ];
      this.groups = [
        { title: 'People by status', rows: this.tally(a.byStatus) },
        { title: 'People by department', rows: this.tally(a.byDept) },
        { title: 'People by role', rows: this.tally(a.byRole) },
        { title: 'Leave days taken, by type', rows: this.tally(a.leaveDays) },
        { title: 'Leave requests by outcome', rows: this.tally(a.leaveOutcomes) },
        { title: 'Hiring pipeline', rows: this.tally(a.pipeline) }
      ];
      return;
    }
    const users = this.tenant.users(this.auth.companyId);
    const leaves = this.leave.company();
    this.stats = [
      ['Headcount', this.metrics.headcount(), 'bg-brand text-white'],
      ['Pending leave requests', this.metrics.pendingLeave(), 'bg-sun text-ink'],
      ['Avg goal progress', '0%', 'bg-mint text-ink'],
      ['Avg review rating', '-', 'bg-white text-ink border border-ink/10']
    ];
    this.groups = [
      { title: 'People by status', rows: this.tally(undefined, users.map(u => u.active ? u.status || 'Active' : 'Disabled')) },
      { title: 'People by department', rows: this.tally(undefined, users.map(u => u.dept || 'No department')) },
      { title: 'People by role', rows: this.tally(undefined, users.map(u => this.tenant.role(u.roleId)?.name ?? '')) },
      { title: 'Leave days taken, by type', rows: this.tally(undefined, leaves.filter(l => l.status === 'Approved').map(l => l.type)) },
      { title: 'Leave requests by outcome', rows: this.tally(undefined, leaves.map(l => l.status)) },
      { title: 'Hiring pipeline', rows: [] }
    ];
  }
}
