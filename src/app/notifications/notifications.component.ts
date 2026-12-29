import { Component, HostListener, OnDestroy, inject } from '@angular/core';
import { Router } from '@angular/router';
import { NotificationService, Note } from '../core/notification.service';

type Kind = 'approvals' | 'time' | 'pay' | 'help' | 'team';
interface Row { note: Note; kind: Kind; text: string; reason: string; tag: string; tagTone: string; }
interface Group { label: string; rows: Row[]; }

const GREEN = 'bg-mint/20 text-[#0b6b50] [html.dark_&]:text-[#6fe3c0]';
const AMBER = 'bg-sun/25 text-[#7a5200] [html.dark_&]:text-[#ffd97a]';
const RED = 'bg-rose/15 text-[#b3174f] [html.dark_&]:text-[#FF93B2]';
const BLUE = 'bg-[#dbeafe] text-[#1d4ed8] [html.dark_&]:bg-[#1e3a6b] [html.dark_&]:text-[#a9c8ff]';
const PURPLE = 'bg-brand-soft text-brand';
const KIND_OF: Record<string, Kind> = { approvals: 'approvals', leave: 'time', attendance: 'time', shifts: 'time', timesheets: 'time', payroll: 'pay', expenses: 'pay', declarations: 'pay', helpdesk: 'help' };
const PAGE = 30;

@Component({ selector: 'app-notifications', templateUrl: './notifications.component.html' })
export class NotificationsComponent implements OnDestroy {
  svc = inject(NotificationService); private router = inject(Router);
  readonly kinds: { key: Kind; label: string; tone: string; icon: string }[] = [
    { key: 'approvals', label: 'Approval requests', tone: AMBER, icon: 'M9 12l2 2 4-4M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6z' },
    { key: 'time', label: 'Leave and time', tone: BLUE, icon: 'M7 3v3m10-3v3M4 9h16M5 5h14a1 1 0 011 1v13a1 1 0 01-1 1H5a1 1 0 01-1-1V6a1 1 0 011-1z' },
    { key: 'pay', label: 'Pay and claims', tone: GREEN, icon: 'M4 6h16v12H4zM4 10h16M8 15h3' },
    { key: 'help', label: 'Helpdesk', tone: RED, icon: 'M4 5h16v11H9l-5 4zM8 9h8M8 12h5' },
    { key: 'team', label: 'Team updates', tone: PURPLE, icon: 'M9 11a3 3 0 100-6 3 3 0 000 6zM3 19a6 6 0 0112 0M16 5.5a3 3 0 010 5.5M18 14a5 5 0 013 5' }
  ];
  tab: 'All' | 'Unread' = 'All'; kind: Kind | '' = ''; q = ''; limit = PAGE;
  all: Note[] = []; groups: Group[] = []; found = 0; unread = 0; today = 0; newApprovals = 0;
  counts: Record<string, number> = {};
  confirmClear = false; removed: Note | null = null;
  private undoTimer?: ReturnType<typeof setTimeout>;
  private sub = this.svc.changed.subscribe(() => this.refresh());
  constructor() { this.refresh(); }
  ngOnDestroy() { this.sub.unsubscribe(); clearTimeout(this.undoTimer); }

  refresh() {
    this.all = this.svc.mine();
    this.unread = this.all.filter(n => !n.read).length;
    this.today = this.all.filter(n => this.dayLabel(n.at) === 'Today').length;
    this.newApprovals = this.all.filter(n => !n.read && this.kindOf(n) === 'approvals').length;
    const q = this.q.trim().toLowerCase();
    const base = this.all.filter(n => (this.tab === 'All' || !n.read) && n.text.toLowerCase().includes(q));
    this.counts = { '': base.length }; this.kinds.forEach(k => this.counts[k.key] = base.filter(n => this.kindOf(n) === k.key).length);
    const list = base.filter(n => !this.kind || this.kindOf(n) === this.kind);
    this.found = list.length; this.groups = [];
    for (const n of list.slice(0, this.limit)) {
      const label = this.dayLabel(n.at); let g = this.groups.find(x => x.label === label);
      if (!g) this.groups.push(g = { label, rows: [] });
      g.rows.push(this.row(n));
    }
  }
  private kindOf(n: Note): Kind { return KIND_OF[n.link.replace(/^\//, '').split(/[/?#]/)[0]] ?? 'team'; }
  private dayLabel(at: number) {
    const from = (back: number) => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - back); return d.getTime(); };
    return at >= from(0) ? 'Today' : at >= from(1) ? 'Yesterday' : at >= from(6) ? 'Last 7 days' : 'Older';
  }
  /** Splits "Your claim was rejected. Reason: ..." into the message, the reason and a small result tag. */
  private row(note: Note): Row {
    const mine = note.text.startsWith('Your '), at = mine ? note.text.search(/ (Reason|Note): /) : -1;
    const text = at < 0 ? note.text : note.text.slice(0, at), result = mine ? /was (approved|rejected)\b/.exec(text)?.[1] : undefined;
    const tag = result === 'approved' ? 'Approved' : result === 'rejected' ? 'Rejected' : note.text.startsWith('Reminder:') ? 'Reminder' : '';
    return { note, kind: this.kindOf(note), text, reason: at < 0 ? '' : note.text.slice(at + 1), tag, tagTone: tag === 'Approved' ? GREEN : tag === 'Rejected' ? RED : AMBER };
  }
  look(k: Kind) { return this.kinds.find(x => x.key === k)!; }

  show(t: 'All' | 'Unread') { this.tab = t; this.limit = PAGE; this.refresh(); }
  pick(k: Kind | '') { this.kind = k; this.limit = PAGE; this.refresh(); }
  search(v: string) { this.q = v; this.limit = PAGE; this.refresh(); }
  resetFilters() { this.tab = 'All'; this.kind = ''; this.search(''); }
  more() { this.limit += PAGE; this.refresh(); }
  get filtered() { return this.tab !== 'All' || !!this.kind || !!this.q.trim(); }

  readAll() { this.svc.markRead(); }
  toggleRead(n: Note) { n.read ? this.svc.markUnread(n.id) : this.svc.markRead(n.id); }
  remove(n: Note) { this.svc.remove(n.id); this.removed = n; clearTimeout(this.undoTimer); this.undoTimer = setTimeout(() => this.removed = null, 8000); }
  undo() { if (this.removed) this.svc.restore(this.removed); this.removed = null; clearTimeout(this.undoTimer); }
  clearAll() { this.confirmClear = false; this.removed = null; this.svc.clear(); this.resetFilters(); }
  @HostListener('document:keydown.escape') closeConfirm() { this.confirmClear = false; }
  open(n: Note) { this.svc.markRead(n.id); void this.router.navigateByUrl(n.link); }
  byLabel = (_: number, g: Group) => g.label;
  byId = (_: number, r: Row) => r.note.id;
  ago(t: number) {
    const m = Math.max(0, Math.floor((Date.now() - t) / 60000)), d = new Date(t), time = d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
    if (this.dayLabel(t) === 'Today') return m < 1 ? 'Just now' : m < 60 ? m + ' min ago' : Math.floor(m / 60) + ' h ago';
    return this.dayLabel(t) === 'Yesterday' ? time : d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: d.getFullYear() === new Date().getFullYear() ? undefined : 'numeric' }) + ', ' + time;
  }
}
