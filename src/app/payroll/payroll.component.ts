import { Component } from '@angular/core';

@Component({ selector: 'app-payroll', templateUrl: './payroll.component.html' })
export class PayrollComponent {
  month = 'December 2026';
  rows = [
    { name: 'Priya Sharma', basic: 40000, hra: 16000, other: 8000 }, { name: 'Rahul Menon', basic: 52000, hra: 20800, other: 10000 },
    { name: 'Karthik V', basic: 35000, hra: 14000, other: 6000 }, { name: 'Divya R', basic: 38000, hra: 15200, other: 7000 }
  ].map(r => { const gross = r.basic + r.hra + r.other, pf = Math.round(r.basic * 0.12), tax = Math.round(gross * 0.05); return { ...r, gross, pf, tax, net: gross - pf - tax }; });
  get total() { return this.rows.reduce((a, r) => a + r.net, 0); }
  exportCsv() {
    const csv = ['Name,Gross,PF,Tax,Net', ...this.rows.map(r => [r.name, r.gross, r.pf, r.tax, r.net].join(','))].join('\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = 'payroll-' + this.month + '.csv'; a.click();
  }
}
