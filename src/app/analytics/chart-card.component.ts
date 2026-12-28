import { CommonModule } from '@angular/common';
import { Component, ElementRef, Input, inject } from '@angular/core';

export type Tone = 'good' | 'warn' | 'bad' | 'away' | 'none';
export interface Row { label: string; value: number; pct: number; text?: string; note?: string; tone?: Tone; }
export interface Daily { d: number; present: number; late: number; absent: number; leave: number; total: number; }
/** bars: compare named things. columns: change over months. split: parts of one whole. days: one stacked column per day. */
export interface Group { title: string; hint?: string; kind: 'bars' | 'columns' | 'split' | 'days'; rows: Row[]; unit?: [string, string]; takeaway?: string; days?: Daily[]; lastDay?: number; }
interface TipRow { label: string; value: string; tone?: Tone; }

/** One chart with its title, a plain-language summary, hover details and a table version. */
@Component({ selector: 'app-chart-card', standalone: true, imports: [CommonModule], templateUrl: './chart-card.component.html', host: { class: 'relative block min-w-0' } })
export class ChartCardComponent {
  private host = inject<ElementRef<HTMLElement>>(ElementRef);
  @Input() table = false;
  @Input({ required: true }) set group(g: Group) { this.g = g; this.tip = null; this.prepare(); }
  g!: Group; empty = true; total = 0; summary = ''; ticks: number[] = []; top = 1; slots: (Daily | null)[] = [];
  tip: { x: number; y: number; title: string; rows: TipRow[] } | null = null;
  series: { key: 'present' | 'late' | 'absent' | 'leave'; label: string; tone: Tone }[] = [{ key: 'present', label: 'Present', tone: 'good' }, { key: 'late', label: 'Late', tone: 'warn' }, { key: 'absent', label: 'Absent', tone: 'bad' }, { key: 'leave', label: 'On leave', tone: 'away' }];

  private prepare() {
    const g = this.g, days = g.days ?? [];
    this.total = g.rows.reduce((n, r) => n + r.value, 0);
    this.empty = g.kind === 'days' ? !days.length : !this.total;
    this.setTicks(Math.max(1, ...(g.kind === 'days' ? days.map(d => d.total) : g.rows.map(r => r.value))));
    this.slots = Array.from({ length: g.lastDay ?? 0 }, (_, i) => days.find(d => d.d === i + 1) ?? null);
    this.summary = this.empty ? '' : g.takeaway ?? this.describe();
  }
  /** Round axis steps (1, 2, 5, 10, 20...), never fractions of a person. */
  private setTicks(max: number) {
    const raw = max / 4, p = 10 ** Math.floor(Math.log10(raw)), step = Math.max(1, [1, 2, 5, 10].map(n => n * p).find(s => s >= raw)!);
    this.top = Math.ceil(max / step) * step; this.ticks = Array.from({ length: Math.round(this.top / step) + 1 }, (_, i) => i * step);
  }
  amount(r: Row) { return r.text ?? (this.g.unit ? `${r.value} ${this.g.unit[r.value === 1 ? 0 : 1]}` : String(r.value)); }
  /** Short rupee labels for column tops: ₹45,000, ₹2.5L, ₹1.2Cr. The full amount is in the hover box and table. */
  compact(v: number) { const s = (n: number) => String(Math.round(n * 10) / 10); return '₹' + (v >= 1e7 ? s(v / 1e7) + 'Cr' : v >= 1e5 ? s(v / 1e5) + 'L' : v.toLocaleString('en-IN')); }
  share(r: Row) { return this.total ? Math.round(r.value / this.total * 100) : 0; }
  private describe() {
    const { kind, rows, unit } = this.g, max = Math.max(...rows.map(r => r.value)), best = rows.filter(r => r.value === max), last = rows[rows.length - 1];
    if (kind === 'columns') return `Highest: ${best.map(r => r.label).join(', ')} (${this.amount(best[0])}).` + (best.includes(last) ? '' : ` Latest: ${last.label} (${this.amount(last)}).`);
    if (rows.length === 1) return kind === 'split' ? `All of it is ${rows[0].label.toLowerCase()}: ${this.amount(rows[0])}.` : `Only ${rows[0].label}: ${this.amount(rows[0])}.`;
    if (best.length > 1) return best.length > 3 ? `${best.length} are equal highest, with ${this.amount(best[0])} each.` : `Highest: ${best.map(r => r.label).join(' and ')}, with ${this.amount(best[0])} each.`;
    return kind === 'split' ? `${max * 2 > this.total ? 'Mostly' : 'Largest part is'} ${best[0].label.toLowerCase()}: ${max} of ${this.total} ${unit?.[1] ?? ''} (${this.share(best[0])}%).` : `Highest: ${best[0].label}, with ${this.amount(best[0])}.`;
  }

  hoverRow(e: Event, r: Row) {
    const rows: TipRow[] = [{ label: this.g.kind === 'split' ? `${this.share(r)}% of the total` : r.note ?? '', value: this.amount(r), tone: r.tone }];
    this.show(e, r.label, rows);
  }
  hoverDay(e: Event, d: Daily) { this.show(e, `Day ${d.d}, ${d.total} expected`, this.series.map(s => ({ label: s.label, value: String(d[s.key]), tone: s.tone }))); }
  dayText(d: Daily) { return `Day ${d.d}: ` + this.series.map(s => `${d[s.key]} ${s.label.toLowerCase()}`).join(', '); }
  /** Keeps the box inside the card, above the mark that is hovered or focused. */
  private show(e: Event, title: string, rows: TipRow[]) {
    const card = this.host.nativeElement.getBoundingClientRect(), m = (e.currentTarget as HTMLElement).getBoundingClientRect(), half = 88;
    this.tip = { x: Math.min(Math.max(m.left + m.width / 2 - card.left, half), Math.max(half, card.width - half)), y: m.top - card.top - 6, title, rows };
  }
}
