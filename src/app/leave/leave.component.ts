import { Component, OnInit, inject } from '@angular/core';
import { Leave, LeaveService } from '../core/leave.service';
import { ToastService } from '../core/toast.service';

const STYLE: Record<string, [string, string]> = {
  Casual: ['bg-brand text-white', 'calendar'], Sick: ['bg-mint text-ink', 'heart'],
  Earned: ['bg-sun text-ink', 'spark'], 'Comp-off': ['bg-white text-ink border border-ink/10', 'clock']
};

@Component({ selector: 'app-leave', templateUrl: './leave.component.html' })
export class LeaveComponent implements OnInit {
  private leave = inject(LeaveService); private toast = inject(ToastService);
  errors: Record<string, string> = {};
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

  async apply() {
    this.error = this.success = ''; this.errors = {};
    const f = this.form;
    if (!f.from) this.errors['from'] = 'Choose a start date.';
    else if (f.from < this.today) this.errors['from'] = 'Leave cannot start in the past.';
    if (f.to && f.from && f.to < f.from) this.errors['to'] = 'The end date is before the start date.';
    if (!f.reason.trim()) this.errors['reason'] = 'Tell your manager why you need leave.';
    if (Object.keys(this.errors).length) { this.error = 'Please fix the highlighted fields.'; this.toast.err(this.error); return; }
    try {
      await this.leave.apply(f.type, f.from, f.to || f.from, f.reason, f.halfDay ? f.halfPeriod : undefined);
      this.form = { type: 'Casual', from: '', to: '', reason: '', halfDay: false, halfPeriod: 'First half' };
      this.success = 'Leave request submitted successfully.'; this.toast.ok(this.success);
      this.refresh();
    } catch (e: any) { this.error = e.message; this.toast.err(e.message); }
  }
  async cancel(item: Leave) {
    await this.leave.cancel(item.id);
    this.success = 'Pending leave request cancelled. Balance restored.';
    this.refresh();
  }
  private refresh() {
    this.balances = Object.entries(this.leave.quotas()).map(([type, total]) => ({ type, total, left: this.leave.balance(type), color: (STYLE[type] ?? STYLE['Casual'])[0], icon: (STYLE[type] ?? STYLE['Casual'])[1] }));
    const day = (s: string) => new Date(s + 'T00:00').toLocaleDateString('en-US', { day: 'numeric', month: 'short' });
    this.history = this.leave.mine().reverse().map(l => ({ ...l, dates: (l.from === l.to ? day(l.from) : `${day(l.from)} – ${day(l.to)}`) + (l.halfDay ? ` · ${l.halfDay}` : '') }));
  }
}
