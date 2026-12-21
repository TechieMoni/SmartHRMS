import { Component } from '@angular/core';

@Component({ selector: 'app-analytics', templateUrl: './analytics.component.html' })
export class AnalyticsComponent {
  period = '12 months';
  periods = ['3 months', '6 months', '12 months'];

  kpis = [['Headcount', '248'], ['Attrition (12m)', '9.4%'], ['Absenteeism', '3.1%'], ['Monthly payroll', '₹ 1.8 Cr']];
  dept = [{ n: 'Engineering', v: 96 }, { n: 'Sales', v: 52 }, { n: 'Support', v: 40 }, { n: 'Finance', v: 24 }, { n: 'People', v: 18 }];
  trend = [{ m: 'Jul', v: 3 }, { m: 'Aug', v: 5 }, { m: 'Sep', v: 2 }, { m: 'Oct', v: 6 }, { m: 'Nov', v: 4 }, { m: 'Dec', v: 1 }];
  risk = [{ n: 'Rahul M', s: 72 }, { n: 'Divya R', s: 58 }, { n: 'Karthik V', s: 41 }];
  get max() { return Math.max(...this.dept.map(d => d.v)); }

  setPeriod(period: string): void { this.period = period; }

  exportReport(): void {
    const rows = [
      ['Metric', 'Value'], ...this.kpis, ['', ''],
      ['Department', 'Headcount'], ...this.dept.map(d => [d.n, String(d.v)]), ['', ''],
      ['Month', 'Exits'], ...this.trend.map(t => [t.m, String(t.v)])
    ];
    const csv = rows.map(row => row.map(value => `"${value.replace(/"/g, '""')}"`).join(',')).join('\r\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `hr-analytics-${this.period.replace(/ /g, '-')}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }
}
