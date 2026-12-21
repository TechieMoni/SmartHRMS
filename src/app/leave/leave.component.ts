import { Component, OnInit, inject } from '@angular/core';
import { Leave, LeaveService, QUOTA } from '../core/leave.service';

const STYLE: Record<string, [string, string]> = {
  Casual: ['bg-brand text-white', 'calendar'], Sick: ['bg-mint text-ink', 'heart'],
  Earned: ['bg-sun text-ink', 'spark'], 'Comp-off': ['bg-white text-ink border border-ink/10', 'clock']
};

@Component({ selector: 'app-leave', templateUrl: './leave.component.html' })
export class LeaveComponent implements OnInit {
  private leave = inject(LeaveService);
  balances: { type: string; left: number; total: number; color: string; icon: string }[] = [];
  form = { type: 'Casual', from: '', to: '', reason: '', halfDay: false, halfPeriod: 'First half' as 'First half' | 'Second half' };
  history: (Leave & { dates: string })[] = [];
  error = '';
  success = '';
  filter: 'All' | 'Pending' | 'Approved' | 'Rejected' = 'All';
  today = new Date().toLocaleDateString('en-CA');
  now = new Date();

  ngOnInit() { this.refresh(); }
  get filteredHistory() { return this.history.filter(h => this.filter === 'All' || h.status === this.filter); }
  get leaveDays() {
    if (!this.form.from) return 0;
    const to = this.form.to || this.form.from;
    if (to < this.form.from) return 0;
    let n = 0;
    for (let d = new Date(this.form.from + 'T00:00Z'); d <= new Date(to + 'T00:00Z'); d.setUTCDate(d.getUTCDate() + 1)) if (d.getUTCDay() % 6) n++;
    return this.form.halfDay && n ? 0.5 : n;
  }
  tone(s: string) { return s === 'Approved' ? 'bg-mint/25 text-ink' : s === 'Pending' ? 'bg-sun/40 text-ink' : 'bg-rose/25 text-rose'; }

  apply() {
    this.error = this.success = '';
    const f = this.form;
    try {
      this.leave.apply(f.type, f.from, f.to || f.from, f.reason, f.halfDay ? f.halfPeriod : undefined);
      this.form = { type: 'Casual', from: '', to: '', reason: '', halfDay: false, halfPeriod: 'First half' };
      this.success = 'Leave request submitted successfully.';
      this.refresh();
    } catch (e: any) { this.error = e.message; }
  }
  cancel(item: Leave) {
    this.leave.cancel(item.id);
    this.success = 'Pending leave request cancelled. Balance restored.';
    this.refresh();
  }
  private refresh() {
    this.balances = Object.entries(QUOTA).map(([type, total]) => ({ type, total, left: this.leave.balance(type), color: STYLE[type][0], icon: STYLE[type][1] }));
    const day = (s: string) => new Date(s + 'T00:00').toLocaleDateString('en-US', { day: 'numeric', month: 'short' });
    this.history = this.leave.mine().reverse().map(l => ({ ...l, dates: (l.from === l.to ? day(l.from) : `${day(l.from)} – ${day(l.to)}`) + (l.halfDay ? ` · ${l.halfDay}` : '') }));
  }
}
