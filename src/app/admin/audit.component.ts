import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuditService } from '../core/audit.service';

@Component({ standalone: true, imports: [CommonModule, FormsModule], templateUrl: './audit.component.html' })
export class AuditComponent {
  entries = inject(AuditService).list(); q = ''; who = '';
  get people() { return [...new Set(this.entries.map(e => e.name))]; }
  get shown() { const q = this.q.toLowerCase(); return this.entries.filter(e => (!this.who || e.name === this.who) && (e.action + e.detail).toLowerCase().includes(q)); }
  exportCsv() {
    const c = (v: string) => `"${v.replace(/"/g, '""')}"`;
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([['When,Who,Action,Detail', ...this.shown.map(e => [new Date(e.at).toISOString(), e.name, e.action, e.detail].map(c).join(','))].join('\r\n')], { type: 'text/csv' }));
    a.download = 'audit-log.csv'; a.click(); URL.revokeObjectURL(a.href);
  }
}
