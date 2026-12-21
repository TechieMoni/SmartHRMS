import { Component } from '@angular/core';

@Component({ selector: 'app-helpdesk', templateUrl: './helpdesk.component.html' })
export class HelpdeskComponent {
  error = '';
  success = '';
  search = '';
  statusFilter = 'All';
  form = { cat: 'HR', title: '', priority: 'Normal' };
  tickets = [
    { id: 'T-101', cat: 'IT', title: 'Laptop battery draining', priority: 'High', status: 'In progress', sla: '4h left' },
    { id: 'T-100', cat: 'HR', title: 'Update bank account', priority: 'Normal', status: 'Resolved', sla: 'Done' }
  ];
  raise(): void {
    this.error = '';
    this.success = '';
    if (!this.form.title.trim()) { this.error = 'Describe the help you need.'; return; }
    if (this.form.title.trim().length < 5) { this.error = 'Ticket description must contain at least 5 characters.'; return; }

    const nextId = 101 + this.tickets.length;
    this.tickets.unshift({
      id: `T-${nextId}`,
      cat: this.form.cat,
      title: this.form.title.trim(),
      priority: this.form.priority,
      status: 'Open',
      sla: '24h left'
    });
    this.success = `Ticket ${nextId ? 'T-' + nextId : ''} submitted successfully.`;
    this.form = { cat: 'HR', title: '', priority: 'Normal' }; // TODO: POST /api/tickets
  }

  get filteredTickets() {
    const term = this.search.trim().toLowerCase();
    return this.tickets.filter(ticket =>
      (this.statusFilter === 'All' || ticket.status === this.statusFilter) &&
      (!term || (ticket.title + ticket.id + ticket.cat).toLowerCase().includes(term))
    );
  }

  closeTicket(ticket: { status: string }): void { ticket.status = 'Resolved'; this.success = 'Ticket marked as resolved.'; }

  tone(s: string) {
    return s === 'Resolved' ? 'bg-mint/25 text-ink' : s === 'Open' ? 'bg-sun/40 text-ink' : 'bg-brand-soft text-brand';
  }
}
