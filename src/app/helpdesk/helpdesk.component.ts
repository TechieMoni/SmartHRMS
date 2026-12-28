import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AuthService } from '../core/auth.service';
import { HelpdeskService, TStatus, Ticket } from '../core/helpdesk.service';
import { TenantService } from '../core/tenant.service';
import { ToastService } from '../core/toast.service';

type View = Ticket & { sla: string; overdue: boolean };

@Component({ selector: 'app-helpdesk', templateUrl: './helpdesk.component.html' })
export class HelpdeskComponent {
  private svc = inject(HelpdeskService); private toast = inject(ToastService); private tenant = inject(TenantService); private auth = inject(AuthService); private route = inject(ActivatedRoute);
  me = this.auth.currentUser!.id; agent = this.svc.agent; agents = this.svc.agents();
  cats = ['HR', 'Payroll', 'IT', 'Facilities', 'Other']; steps: TStatus[] = ['Open', 'In progress', 'Resolved', 'Closed'];
  tip = !localStorage.getItem('smart_hrms_help_tip');
  tickets: View[] = []; selId = this.route.snapshot.queryParamMap.get('ticket') ?? ''; status = 'All'; queue = 'All'; search = '';
  open = false; error = ''; fe: Record<string, string> = {}; form = { cat: 'HR', priority: 'Normal', title: '', desc: '' }; reply = ''; replyError = '';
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
  /** Summary cards: list exactly the tickets the card counts, clearing any other filter. */
  show(status: string, queue = 'All') { this.status = status; this.queue = queue; this.search = ''; }
  n(s: string) { return this.tickets.filter(t => t.status === s).length; }
  get overdue() { return this.tickets.filter(t => t.overdue).length; }
  who(id?: string) { return this.tenant.user(id ?? '')?.name ?? 'Nobody yet'; }
  step(t: Ticket) { return this.steps.indexOf(t.status); }
  owner(t: Ticket) { return t.userId === this.me; }
  hint(t: Ticket) {
    if (t.status === 'Closed') return 'This ticket is closed.';
    if (this.owner(t)) return t.status === 'Resolved' ? 'HR says this is fixed. Please confirm, or reopen it if it is not.' : t.assignee ? `${this.who(t.assignee)} is working on it.` : 'Waiting for HR to pick this up.';
    return t.status === 'Open' ? 'Pick it up, or assign it to someone.' : t.status === 'In progress' ? 'Reply to the requester, then mark it resolved.' : 'Waiting for the requester to confirm.';
  }
  async closeTicket(t: { id: string }): Promise<void> { await this.svc.resolve(t.id); this.toast.ok('Ticket marked as resolved.'); this.refresh(); }
  tone(s: string) { return s === 'Resolved' ? 'bg-mint/25 text-ink' : s === 'Open' ? 'bg-sun/40 text-ink' : 'bg-brand-soft text-brand'; }
}
