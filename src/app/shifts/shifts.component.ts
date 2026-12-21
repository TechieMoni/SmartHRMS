import { Component } from '@angular/core';

@Component({ selector: 'app-shifts', templateUrl: './shifts.component.html' })
export class ShiftsComponent {
  days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  order = ['Morning', 'Evening', 'Night', 'Off'];
  tone: Record<string, string> = { Morning: 'bg-sun/50', Evening: 'bg-brand-soft text-brand', Night: 'bg-ink text-white', Off: 'bg-ink/5 text-ink/40' };
  rows = [
    { name: 'Priya S', s: ['Morning', 'Morning', 'Morning', 'Morning', 'Morning', 'Off', 'Off'] },
    { name: 'Rahul M', s: ['Evening', 'Evening', 'Evening', 'Evening', 'Evening', 'Off', 'Off'] },
    { name: 'Divya R', s: ['Night', 'Night', 'Night', 'Off', 'Off', 'Night', 'Night'] },
    { name: 'Karthik V', s: ['Morning', 'Morning', 'Off', 'Morning', 'Morning', 'Morning', 'Off'] }
  ];
  cycle(r: { s: string[] }, i: number) { r.s[i] = this.order[(this.order.indexOf(r.s[i]) + 1) % this.order.length]; /* TODO: PUT /api/shifts */ }
}
