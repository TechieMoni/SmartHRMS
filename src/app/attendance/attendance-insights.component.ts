import { AfterViewInit, Component, ElementRef, EventEmitter, Input, OnChanges, Output, SimpleChanges, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AttendanceService, clock, isoDate } from '../core/attendance.service';
import { PieComponent, Slice } from './pie.component';

interface Card { label: string; value: string; note: string; }
const DATE = /^\d{4}-\d\d-\d\d$/;

/** Attendance figures for a period. Starts as the month in the calendar, up to yesterday. Opens as a popup: nothing behind it can be used until it is closed. */
@Component({ selector: 'app-attendance-insights', standalone: true, imports: [CommonModule, PieComponent], templateUrl: './attendance-insights.component.html' })
export class AttendanceInsightsComponent implements OnChanges, AfterViewInit {
  private att = inject(AttendanceService);
  @Input() uid = ''; @Input() year = 0; @Input() month = 0;
  /** Changes when a punch or correction is recorded, so the figures are worked out again. */
  @Input() stamp = '';
  @Output() closed = new EventEmitter<void>(); @ViewChild('box') box!: ElementRef<HTMLDialogElement>;
  from = ''; to = ''; today = isoDate(new Date()); error = ''; working = 0; averages: Card[] = []; counts: Card[] = []; slices: Slice[] = []; avgIn = '-'; avgOut = '-';

  ngAfterViewInit() { this.box.nativeElement.showModal(); }
  ngOnChanges(c: SimpleChanges) { if (c['uid'] || c['year'] || c['month'] || !this.from) this.reset(); else this.load(); }
  /** Back to the month shown in the calendar. */
  reset() {
    const y = new Date(); y.setDate(y.getDate() - 1); const first = isoDate(new Date(this.year, this.month, 1)), last = isoDate(new Date(this.year, this.month + 1, 0)), yesterday = isoDate(y);
    this.from = first; this.to = last < yesterday ? last : yesterday < first ? first : yesterday; this.load();
  }
  setFrom(v: string) { if (DATE.test(v)) { this.from = v; this.load(); } }
  setTo(v: string) { if (DATE.test(v)) { this.to = v; this.load(); } }
  short(iso: string, year = false) { return new Date(iso + 'T00:00').toLocaleDateString('en-GB', { day: '2-digit', month: 'short', ...(year ? { year: 'numeric' } : {}) } as Intl.DateTimeFormatOptions); }

  private load() {
    this.error = this.from > this.to ? 'The start date must be before the end date.' : ''; if (this.error) return;
    const p = this.att.period(this.uid, this.from, this.to), [y, m] = this.from.split('-').map(Number), before = new Date(y, m - 2, 1);
    const q = this.att.period(this.uid, isoDate(before), isoDate(new Date(y, m - 1, 0))), name = before.toLocaleDateString('en-US', { month: 'long' });
    const change = (now: number, then: number) => { if (!now || !then) return `No hours to compare in ${now ? name : 'this period'}`; const c = Math.round((now - then) / then * 100); return `${c > 0 ? '+' : c < 0 ? '−' : ''}${Math.abs(c)}% from ${name}`; };
    const seconds = (v: number) => { const s = Math.round(v * 60), two = (n: number) => String(n).padStart(2, '0'); return v ? `${two(Math.floor(s / 3600))}:${two(Math.floor(s / 60) % 60)}:${two(s % 60)}` : '-'; };
    this.working = p.working; this.avgIn = seconds(p.avgIn); this.avgOut = seconds(p.avgOut);
    this.averages = [{ label: 'Avg. Work Hrs', value: clock(p.avgWork), note: change(p.avgWork, q.avgWork) }, { label: 'Avg. Actual Work Hrs', value: clock(p.avgActual), note: change(p.avgActual, q.avgActual) }];
    this.counts = [
      { label: 'Penalty Days', value: '0', note: 'No penalty rule is set' }, { label: 'Late In', value: `${p.late}`, note: 'Days in after the grace time' }, { label: 'Early Out', value: `${p.early}`, note: 'Days out before shift end' },
      { label: 'Leave Taken', value: `${p.leave}`, note: 'Approved leave days' }, { label: 'Absent Days', value: `${p.absent}`, note: 'No punches and no leave' }, { label: 'Exception Days', value: `${p.exceptions}`, note: 'Punch-out is missing' }
    ];
    const s = (label: string, value: number, color: string): Slice => ({ label, value, color, text: `${value} ${value === 1 ? 'day' : 'days'}` });
    this.slices = [s('Holidays', p.holidays, 'var(--viz-main)'), s('Present', p.present, 'var(--viz-good)'), s('Leave', p.leave, 'var(--viz-warn)')];
  }
}
