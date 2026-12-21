import { Component } from '@angular/core';

interface AttendanceDay {
  d: number;
  s: string;
  cls: string;
  today: boolean;
}

@Component({ selector: 'app-attendance', templateUrl: './attendance.component.html' })
export class AttendanceComponent {
  heads = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  legend = [
    ['Present', 'bg-mint'],
    ['Late', 'bg-sun'],
    ['Leave', 'bg-rose'],
    ['Weekend', 'bg-ink/15'],
    ['Absent', 'bg-rose/70'],
    ['Scheduled', 'bg-brand-soft']
  ];

  monthIndex = 11;
  year = 2026;
  monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  blanks: number[] = [];
  days: AttendanceDay[] = [];
  summary: [string, string, string][] = [];

  regularizationModal = false;
  selectedDay: AttendanceDay | null = null;
  regularizationReason = '';
  regularizationError = '';
  regularizedDays = new Set<string>();
  regularizationCategory = '';
  regularizationPunchIn = '';
  regularizationPunchOut = '';
  regularizationStatus: 'Draft' | 'Pending' = 'Draft';
  regularizationRequests = new Map<string, { reason: string; category: string; punchIn: string; punchOut: string; status: 'Pending' }>();
  selectedDateLabel = '';
  selectedWorkingHours = '8h 12m';
  rhythm = [
    { day: 'Mon', date: 7, status: 'complete', hours: '8h 24m' },
    { day: 'Tue', date: 8, status: 'complete', hours: '8h 08m' },
    { day: 'Wed', date: 9, status: 'leave', hours: '0h 00m' },
    { day: 'Thu', date: 10, status: 'complete', hours: '8h 31m' },
    { day: 'Fri', date: 11, status: 'current', hours: '8h 12m' },
    { day: 'Sat', date: 12, status: 'weekend', hours: '—' },
    { day: 'Sun', date: 13, status: 'weekend', hours: '—' }
  ];

  workingHours = '8h 12m';
  workProgress = 82;
  punchIn = '09:04 AM';
  punchOut = '06:30 PM';
  breakTime = '42 min';
  streak = 12;
  onTimePercentage = 92;
  currentDateLabel = '';

  constructor() {
    const today = new Date();
    this.monthIndex = today.getMonth();
    this.year = today.getFullYear();
    this.buildMonth();
  }

  get monthTitle() { return `${this.monthNames[this.monthIndex]} ${this.year}`; }

  goToday(): void {
    const today = new Date();
    this.monthIndex = today.getMonth();
    this.year = today.getFullYear();
    this.buildMonth();
  }

  shiftMonth(delta: number): void {
    this.monthIndex += delta;
    if (this.monthIndex < 0) { this.monthIndex = 11; this.year--; }
    if (this.monthIndex > 11) { this.monthIndex = 0; this.year++; }
    this.buildMonth();
  }

  private buildMonth(): void {
    const count = new Date(this.year, this.monthIndex + 1, 0).getDate();
    const firstDay = new Date(this.year, this.monthIndex, 1).getDay();
    this.blanks = Array.from({ length: firstDay }, (_, i) => i);

    const today = new Date();
    this.currentDateLabel = new Intl.DateTimeFormat('en-US', {
      weekday: 'long', month: 'long', day: 'numeric', year: 'numeric'
    }).format(today);

    this.days = Array.from({ length: count }, (_, i) => {
      const d = i + 1;
      const dow = new Date(this.year, this.monthIndex, d).getDay();
      let s = '';

      if (dow === 0 || dow === 6) {
        s = 'Weekend';
      } else {
        const date = new Date(this.year, this.monthIndex, d);
        const isFuture = date > new Date(today.getFullYear(), today.getMonth(), today.getDate());
        if (isFuture) {
          s = 'Scheduled';
        } else {
          const seed = (d * 7 + this.monthIndex * 3 + this.year) % 23;
          s = seed === 0 ? 'Leave' : seed === 2 ? 'Late' : seed === 5 ? 'Absent' : 'Present';
        }
      }

      const cls = s === 'Present' ? 'bg-mint/25 border-mint/30 text-ink'
        : s === 'Late' ? 'bg-sun/45 border-sun/50 text-ink'
        : s === 'Leave' ? 'bg-rose/20 border-rose/25 text-ink'
        : s === 'Absent' ? 'bg-rose/60 border-rose/70 text-white'
        : s === 'Scheduled' ? 'bg-brand-soft/70 border-brand/15 text-brand'
        : s === 'Weekend' ? 'bg-ink/5 border-ink/5 text-ink/40'
        : 'bg-white border-ink/10 text-ink/35';

      return {
        d, s, cls,
        today: today.getFullYear() === this.year && today.getMonth() === this.monthIndex && today.getDate() === d
      };
    });

    const present = this.days.filter(d => d.s === 'Present').length;
    const late = this.days.filter(d => d.s === 'Late').length;
    const leave = this.days.filter(d => d.s === 'Leave').length;
    const workedMinutes = present * 492 + late * 463;
    const averageMinutes = present + late ? Math.round(workedMinutes / (present + late)) : 0;

    this.summary = [
      ['Present', `${present} days`, 'bg-mint/20 text-ink'],
      ['Late arrivals', `${late} days`, 'bg-sun/35 text-ink'],
      ['Leave', `${leave} days`, 'bg-rose/20 text-ink'],
      ['Avg. workday', `${Math.floor(averageMinutes / 60)}h ${averageMinutes % 60}m`, 'bg-brand-soft text-brand']
    ];

    const monthSeed = (this.monthIndex + this.year) % 7;
    this.workingHours = present ? `${7 + (monthSeed % 2)}h ${12 + monthSeed * 3}m` : '0h 00m';
    this.workProgress = present ? Math.min(96, 68 + present + monthSeed) : 0;
    this.punchIn = monthSeed % 2 === 0 ? '09:04 AM' : '08:58 AM';
    this.breakTime = `${38 + monthSeed * 2} min`;
    this.streak = 8 + monthSeed;
    this.onTimePercentage = present ? Math.max(80, Math.round((present / (present + late)) * 100)) : 0;

    const rhythmAnchor = today.getFullYear() === this.year && today.getMonth() === this.monthIndex
      ? today
      : new Date(this.year, this.monthIndex, 15);
    this.buildRhythm(rhythmAnchor);

    const selectedDay = this.days.find(day => day.today) || this.days.find(day => day.s !== 'Weekend') || this.days[0];
    if (selectedDay) this.selectDay(selectedDay);
  }

  private buildRhythm(anchor: Date): void {
    const weekStart = new Date(anchor);
    weekStart.setDate(anchor.getDate() - ((anchor.getDay() + 6) % 7));

    this.rhythm = Array.from({ length: 7 }, (_, i) => {
      const date = new Date(weekStart);
      date.setDate(weekStart.getDate() + i);
      const inSelectedMonth = date.getMonth() === this.monthIndex && date.getFullYear() === this.year;
      const isToday = date.toDateString() === new Date().toDateString();
      const dow = date.getDay();
      let status = 'complete';
      const calendarDay = inSelectedMonth ? this.days.find(day => day.d === date.getDate()) : undefined;

      if (!inSelectedMonth || dow === 0 || dow === 6) status = 'weekend';
      else if (calendarDay?.s === 'Leave') status = 'leave';
      else if (calendarDay?.s === 'Late') status = 'late';
      else if (calendarDay?.s === 'Absent') status = 'leave';
      else if (calendarDay?.s === 'Scheduled') status = 'scheduled';
      else if (isToday) status = 'current';

      let hours = '—';
      if (status === 'leave') hours = '0h 00m';
      else if (status === 'weekend') hours = '—';
      else if (status === 'scheduled') hours = 'Scheduled';
      else if (calendarDay) {
        const request = this.regularizationRequests.get(this.regularizationKey(calendarDay.d));
        hours = request
          ? this.durationBetween(request.punchIn, request.punchOut)
          : this.punchRecord(calendarDay).hours;
      }

      return {
        day: new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(date),
        date: date.getDate(), status, hours
      };
    });
  }

  openRegularization(day: AttendanceDay): void {
    if (day.s !== 'Late' && day.s !== 'Absent') return;
    this.selectDay(day);
    this.selectedDay = day;

    const request = this.regularizationRequests.get(this.regularizationKey(day.d));
    if (request) {
      this.regularizationCategory = request.category;
      this.regularizationPunchIn = this.timeForInput(request.punchIn);
      this.regularizationPunchOut = this.timeForInput(request.punchOut);
      this.regularizationReason = request.reason;
      this.regularizationStatus = 'Pending';
    } else {
      this.regularizationCategory = day.s === 'Late' ? 'Late arrival' : 'Absent day';
      this.regularizationPunchIn = day.s === 'Late' ? '10:18' : '09:30';
      this.regularizationPunchOut = '18:30';
      this.regularizationReason = '';
      this.regularizationStatus = 'Draft';
    }
    this.regularizationError = '';
    this.regularizationModal = true;
  }

  closeRegularization(): void { this.regularizationModal = false; }

  submitRegularization(): void {
    if (!this.selectedDay) return;
    if (!this.regularizationCategory) {
      this.regularizationError = 'Select a regularization category.';
      return;
    }
    if (!this.regularizationPunchIn || !this.regularizationPunchOut) {
      this.regularizationError = 'Enter punch-in and punch-out time.';
      return;
    }
    if (!this.regularizationReason.trim()) {
      this.regularizationError = 'Please provide a reason for regularization.';
      return;
    }

    const key = this.regularizationKey(this.selectedDay.d);
    this.regularizationRequests.set(key, {
      reason: this.regularizationReason.trim(),
      category: this.regularizationCategory,
      punchIn: this.regularizationPunchIn,
      punchOut: this.regularizationPunchOut,
      status: 'Pending'
    });
    this.regularizedDays.add(key);
    this.regularizationStatus = 'Pending';
    this.selectDay(this.selectedDay);
    this.closeRegularization();
  }

  exportCsv(): void {
    const escape = (value: string | number) => `"${String(value).replace(/"/g, '""')}"`;
    const rows = this.days.map(day => {
      const date = new Date(this.year, this.monthIndex, day.d);
      const weekday = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(date);
      const request = this.regularizationRequests.get(this.regularizationKey(day.d));
      const punchIn = request?.punchIn || (day.s === 'Present' ? '09:04 AM' : day.s === 'Late' ? '10:18 AM' : day.s === 'Leave' || day.s === 'Absent' || day.s === 'Weekend' ? '-' : '');
      const punchOut = request?.punchOut || (punchIn !== '' && punchIn !== '-' ? '06:30 PM' : '-');
      const workHours = request ? this.durationBetween(request.punchIn, request.punchOut)
        : day.s === 'Present' ? '9h 26m' : day.s === 'Late' ? '8h 12m' : day.s === 'Scheduled' ? '' : '0h 00m';
      const overtime = day.s === 'Present' ? '1h 26m' : '0h 00m';
      return [
        `${day.d} ${this.monthNames[this.monthIndex]} ${this.year}`,
        weekday,
        day.s || 'Not recorded',
        'General shift (09:00-18:00)',
        punchIn,
        punchOut,
        workHours,
        overtime,
        request?.status || (day.s === 'Late' || day.s === 'Absent' ? 'Not requested' : '-'),
        request?.category || '-',
        request?.reason || '-'
      ].map(escape).join(',');
    });

    const header = ['Date','Day','Status','Shift','Punch In','Punch Out','Work Hours','Overtime','Regularization Status','Category','Reason'];
    const csv = [header.map(escape).join(','), ...rows].join('\r\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `attendance-${this.monthNames[this.monthIndex].toLowerCase()}-${this.year}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  exceptionDay(status: 'Late' | 'Absent'): AttendanceDay | null {
    return this.days.find(day => day.s === status) || null;
  }

  get exceptionDays(): AttendanceDay[] {
    return this.days.filter(day => day.s === 'Late' || day.s === 'Absent');
  }

  private regularizationKey(day: number): string {
    return `${this.year}-${this.monthIndex + 1}-${day}`;
  }

  selectDay(day: AttendanceDay): void {
    this.selectedDay = day;
    const date = new Date(this.year, this.monthIndex, day.d);
    this.selectedDateLabel = new Intl.DateTimeFormat('en-US', {
      weekday: 'short', month: 'short', day: 'numeric', year: 'numeric'
    }).format(date);

    const request = this.regularizationRequests.get(this.regularizationKey(day.d));
    if (request) {
      this.regularizationPunchIn = this.timeForInput(request.punchIn);
      this.regularizationPunchOut = this.timeForInput(request.punchOut);
      this.selectedWorkingHours = this.durationBetween(request.punchIn, request.punchOut);
      this.punchIn = this.formatTime(request.punchIn);
      this.punchOut = this.formatTime(request.punchOut);
    } else {
      const record = this.punchRecord(day);
      this.selectedWorkingHours = record.hours;
      this.punchIn = record.punchIn === '-' ? '-' : this.formatTime(record.punchIn);
      this.punchOut = record.punchOut === '-' ? '-' : this.formatTime(record.punchOut);
    }

    this.workingHours = this.selectedWorkingHours;
    this.workProgress = this.selectedWorkingHours === '—' ? 0
      : Math.min(100, Math.round((this.timeToMinutes(this.selectedWorkingHours) / 600) * 100));
  }

  private timeToMinutes(value: string): number {
    const match = value.match(/(\d+)h\s+(\d+)m/);
    return match ? Number(match[1]) * 60 + Number(match[2]) : 0;
  }

  private timeForInput(value: string): string {
    const match = value.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
    if (!match) return value;
    let hours = Number(match[1]);
    const minutes = match[2];
    if (match[3].toUpperCase() === 'PM' && hours < 12) hours += 12;
    if (match[3].toUpperCase() === 'AM' && hours === 12) hours = 0;
    return `${String(hours).padStart(2, '0')}:${minutes}`;
  }

  private formatTime(value: string): string {
    if (!value || value === '-') return '-';
    const match = value.match(/(\d{1,2}):(\d{2})/);
    if (!match) return value;
    let hour = Number(match[1]);
    const suffix = hour >= 12 ? 'PM' : 'AM';
    if (hour === 0) hour = 12;
    else if (hour > 12) hour -= 12;
    return `${String(hour).padStart(2, '0')}:${match[2]} ${suffix}`;
  }

  isRegularized(day: number): boolean {
    return this.regularizationRequests.has(this.regularizationKey(day));
  }

  regularizationRequest(day: number) {
    return this.regularizationRequests.get(this.regularizationKey(day));
  }

  private durationBetween(punchIn: string, punchOut: string): string {
    const minutesFor = (value: string) => {
      const match = value.match(/(\d{1,2}):(\d{2})/);
      if (!match) return 0;
      return Number(match[1]) * 60 + Number(match[2]);
    };
    const difference = Math.max(0, minutesFor(punchOut) - minutesFor(punchIn));
    return `${Math.floor(difference / 60)}h ${difference % 60}m`;
  }

  private hoursForStatus(day: AttendanceDay): string {
    return this.punchRecord(day).hours;
  }

  private punchRecord(day: AttendanceDay): { punchIn: string; punchOut: string; hours: string } {
    if (day.s === 'Leave' || day.s === 'Absent') return { punchIn: '-', punchOut: '-', hours: '0h 00m' };
    if (day.s === 'Scheduled' || day.s === 'Weekend') return { punchIn: '-', punchOut: '-', hours: '—' };

    const seed = (day.d * 5 + this.monthIndex * 7 + this.year) % 9;
    if (day.s === 'Late') {
      const punchIn = `10:${String(8 + seed * 2).padStart(2, '0')}`;
      const punchOut = '18:30';
      return { punchIn, punchOut, hours: this.durationBetween(punchIn, punchOut) };
    }

    const startMinutes = 8 * 60 + 52 + seed * 2;
    const endMinutes = 17 * 60 + 58 + ((seed + day.d) % 5) * 8;
    const punchIn = `${String(Math.floor(startMinutes / 60)).padStart(2, '0')}:${String(startMinutes % 60).padStart(2, '0')}`;
    const punchOut = `${String(Math.floor(endMinutes / 60)).padStart(2, '0')}:${String(endMinutes % 60).padStart(2, '0')}`;
    return { punchIn, punchOut, hours: this.durationBetween(punchIn, punchOut) };
  }
}
