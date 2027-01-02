import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MONTHS, daysIn, validBirthday } from './birthday';

/** Day and month only. Emits "MM-DD", or "" until both are chosen. */
@Component({ selector: 'app-birthday-input', standalone: true, imports: [CommonModule], template: `
  <div class="mt-1 flex gap-2" role="group" aria-label="Birthday">
    <select class="input !w-24" aria-label="Birthday day" (change)="set($any($event.target).value, month)"><option value="" [selected]="!day">Day</option><option *ngFor="let d of days" [value]="d" [selected]="d === day">{{ d }}</option></select>
    <select class="input" aria-label="Birthday month" (change)="set(day, $any($event.target).value)"><option value="" [selected]="!month">Month</option><option *ngFor="let m of months; let i = index" [value]="i + 1" [selected]="i + 1 === month">{{ m }}</option></select>
  </div>` })
export class BirthdayInputComponent {
  months = MONTHS; day = 0; month = 0; private sent = '';
  @Input() set value(v: string | undefined | null) { v = v ?? ''; if (v === this.sent && (v || this.day || this.month)) return; this.sent = v; [this.month, this.day] = validBirthday(v) ? [+v.slice(0, 2), +v.slice(3)] : [0, 0]; }
  @Output() valueChange = new EventEmitter<string>();
  get days() { return Array.from({ length: this.month ? daysIn(this.month) : 31 }, (_, i) => i + 1); }
  set(d: number | string, m: number | string) {
    this.month = +m; this.day = this.month ? Math.min(+d, daysIn(this.month)) : +d;
    this.sent = this.day && this.month ? `${String(this.month).padStart(2, '0')}-${String(this.day).padStart(2, '0')}` : ''; this.valueChange.emit(this.sent);
  }
}
