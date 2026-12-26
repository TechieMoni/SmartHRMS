import { Component, inject } from '@angular/core';
import { HelpdeskService, Ticket } from '../core/helpdesk.service';
import { ToastService } from '../core/toast.service';

@Component({ selector: 'app-helpdesk', templateUrl: './helpdesk.component.html' })
export class HelpdeskComponent {
  private svc = inject(HelpdeskService); private toast = inject(ToastService);
  error = ''; success = ''; search = ''; statusFilter = 'All'; errors: Record<string, string> = {};
  form = { cat: 'HR', title: '', priority: 'Normal' };
  tickets: (Ticket & { sla: string })[] = [];
  constructor() { this.refresh(); }
  private refresh() { this.tickets = this.svc.visible().map(t => ({ ...t, sla: this.svc.sla(t) })); }
  async raise(): Promise<void> {
    this.error = this.success = ''; this.errors = {};
    const t = this.form.title.trim();
    if (!t) this.errors['title'] = 'Describe the help you need.';
    else if (t.length < 5) this.errors['title'] = 'Use at least 5 characters so we can understand the request.';
    if (this.errors['title']) { this.error = 'Please fix the highlighted field.'; this.toast.err(this.error); return; }
    try {
      const id = await this.svc.raise(this.form.cat, t, this.form.priority);
      this.success = `Ticket ${id} submitted successfully.`; this.toast.ok(this.success);
      this.form = { cat: 'HR', title: '', priority: 'Normal' }; this.refresh();
    } catch (e: any) { this.error = e.message; this.toast.err(e.message); }
  }
  get filteredTickets() {
    const term = this.search.trim().toLowerCase();
    return this.tickets.filter(t => (this.statusFilter === 'All' || t.status === this.statusFilter) && (!term || (t.title + t.id + t.cat).toLowerCase().includes(term)));
  }
  async closeTicket(t: { id: string }): Promise<void> { await this.svc.resolve(t.id); this.toast.ok('Ticket marked as resolved.'); this.refresh(); }
  tone(s: string) { return s === 'Resolved' ? 'bg-mint/25 text-ink' : s === 'Open' ? 'bg-sun/40 text-ink' : 'bg-brand-soft text-brand'; }
}
