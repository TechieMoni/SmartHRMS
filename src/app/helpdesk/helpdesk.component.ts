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
  private refresh() { this.tickets = this.svc.visible().sort((a, b) => b.updated - a.updated).map(t => ({ ...t, sla: this.svc.sla(t), overdue: this.svc.sla(t) === 'Overdue' })); if (!this.sel && this.tickets.length && !this.selId) this.selId = ''; }
  get sel() { return this.tickets.find(t => t.id === this.selId); }
  get list() {
    const q = this.search.trim().toLowerCase();
    return this.tickets.filter(t => (this.status === 'All' || t.status === this.status) && (this.queue === 'All' || (this.queue === 'Unassigned' && !t.assignee && t.status !== 'Closed') || (this.queue === 'Mine' && t.assignee === this.me) || (this.queue === 'Overdue' && t.overdue)) && (!q || (t.title + String(t.displayId ?? t.id) + t.cat).toLowerCase().includes(q)));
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
  dismissTip() { localStorage.setItem('smart_hrms_help_tip', '1'); this.tip = false; }
  pick(t: Ticket) { this.selId = t.id; this.reply = this.replyError = ''; }
  private async run(fn: () => void | Promise<void>, ok: string) { try { await fn(); this.toast.ok(ok); } catch (e: any) { this.toast.err(e.message); } this.refresh(); }
  async raise() {
    this.fe = {}; this.error = ''; const f = this.form;
    if (f.title.trim().length < 5) this.fe['title'] = 'Write a short subject (5+ characters).';
    if (f.desc.trim().length < 10) this.fe['desc'] = 'Tell us what happened, in at least 10 characters, so we can fix it faster.';
    if (Object.keys(this.fe).length) { this.error = 'Please fix the highlighted fields.'; return; }
    try { const id = await this.svc.raise(f.cat, f.title, f.priority, f.desc); this.open = false; this.form = { cat: 'HR', priority: 'Normal', title: '', desc: '' }; this.refresh(); this.selId = id; this.toast.ok(`Ticket ${id} raised. HR has been notified.`); }
    catch (e: any) { this.error = e.message; this.toast.err(e.message); }
  }
  async send() { if (!this.sel) return; this.replyError = ''; try { await this.svc.comment(this.sel.id, this.reply); this.reply = ''; this.refresh(); } catch (e: any) { this.replyError = e.message; } }
  move(t: Ticket, to: TStatus, ok: string) { void this.run(() => this.svc.setStatus(t.id, to), ok); }
  assign(t: Ticket, uid: string) { void this.run(() => this.svc.assign(t.id, uid), 'Assignment updated.'); }
  pickUp(t: Ticket) { void this.run(() => this.svc.assign(t.id, this.me), 'You picked up this ticket.'); }
  tone(s: string) { return s === 'Closed' ? 'bg-ink/10 text-ink' : s === 'Resolved' ? 'bg-mint/30 text-ink' : s === 'In progress' ? 'bg-brand-soft text-brand' : 'bg-sun/45 text-ink'; }
}
