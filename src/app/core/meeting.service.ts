import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export type MeetingStatus = 'Upcoming' | 'Live' | 'Completed' | 'Cancelled';
export type MeetingLocation = 'Online' | 'Conference room';
export type MeetingRepeat = 'Does not repeat' | 'Daily' | 'Weekly' | 'Monthly';

/** Full meeting model shared by the Dashboard and the Meetings page. */
export interface Meeting {
  id: number;
  title: string;
  date: string;      // YYYY-MM-DD (local date)
  time: string;      // HH:mm (24h)
  endTime: string;   // HH:mm (24h)
  when: string;
  record: boolean;
  attendees: number;
  participantNames: string[];
  link?: string;
  status: MeetingStatus;
  agenda?: string;
  description?: string;
  location: MeetingLocation;
  recurring: MeetingRepeat;
  who?: string;       // team label shown on the dashboard
  accent?: string;    // colour bar shown on the dashboard
  timeLabel?: string; // set when the dashboard meeting had no usable time (e.g. "TBD")
}

/** Shape the dashboard renders (unchanged). */
export interface DashboardMeeting {
  id: number;
  title: string;
  time: string;
  who: string;
  accent: string;
}

/** Local (not UTC) date as YYYY-MM-DD, so "today" is correct in every time zone. */
export function todayString(): string {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

/** Accepts "10:30 AM", "2 pm", "14:00". Returns HH:mm or null. */
function parseTime(text: string): string | null {
  const m = /^(\d{1,2})(?::(\d{2}))?\s*(am|pm)?$/i.exec((text || '').trim());
  if (!m) return null;
  let hours = +m[1];
  const minutes = +(m[2] || 0);
  const meridiem = m[3]?.toLowerCase();
  if (meridiem === 'pm' && hours < 12) hours += 12;
  if (meridiem === 'am' && hours === 12) hours = 0;
  if (hours > 23 || minutes > 59) return null;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}

function addMinutes(time: string, minutes: number): string {
  const [h, m] = time.split(':').map(Number);
  const total = Math.min(23 * 60 + 59, h * 60 + m + minutes);
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
}

function format12(time: string): string {
  const [h, m] = time.split(':').map(Number);
  return new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' }).format(new Date(2000, 0, 1, h, m));
}

function slug(title: string): string {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function toDashboard(m: Meeting): DashboardMeeting {
  const people = ['Vimal Dhanajeyan', ...m.participantNames].filter((n, i, all) => all.indexOf(n) === i).length;
  return {
    id: m.id,
    title: m.title,
    time: m.timeLabel || format12(m.time),
    who: m.who || `${people} people`,
    accent: m.accent || 'bg-brand'
  };
}

@Injectable({ providedIn: 'root' })
export class MeetingService {
  private readonly storageKey = 'smart_hrms_dashboard_meetings';
  private readonly meetingsSubject = new BehaviorSubject<Meeting[]>(this.readMeetings());

  /** Every active meeting (full model). Used by the Meetings page. */
  readonly meetings$: Observable<Meeting[]> = this.meetingsSubject.asObservable();

  /** Today's active meetings, sorted by time, in the dashboard's shape. */
  readonly todaysMeetings$: Observable<DashboardMeeting[]> = this.meetings$.pipe(
    map(list => list
      .filter(m => m.date === todayString() && m.status !== 'Cancelled' && m.status !== 'Completed')
      .sort((a, b) => a.time.localeCompare(b.time))
      .map(toDashboard))
  );

  get meetings(): Meeting[] { return this.meetingsSubject.value; }

  /** Quick-add used by the dashboard (today, 1 hour). */
  add(meeting: Omit<DashboardMeeting, 'id' | 'accent'>): Meeting {
    const created = this.normalize({
      id: Date.now(),
      title: meeting.title,
      time: meeting.time || 'TBD',
      who: meeting.who || 'Team',
      accent: 'bg-brand'
    });
    this.setMeetings([created, ...this.meetings]);
    return created;
  }

  setMeetings(meetings: Meeting[]): void {
    this.meetingsSubject.next(meetings);
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(meetings));
    } catch { /* storage unavailable – keep in-memory state */ }
  }

  findByTitle(title: string): Meeting | undefined {
    return this.meetings.find(meeting => meeting.title === title);
  }

  findById(id: number): Meeting | undefined {
    return this.meetings.find(meeting => meeting.id === id);
  }

  /** Fills in any missing field, so meetings saved by the old dashboard-only format still load. */
  private normalize(raw: any): Meeting {
    const parsed = parseTime(raw.time ?? '');
    const time = parsed ?? '09:00';
    const date = raw.date || todayString();
    const endTime = raw.endTime || addMinutes(time, 60);
    const timeLabel: string | undefined = raw.timeLabel ?? (parsed ? undefined : (String(raw.time || '').trim() || 'TBD'));
    const participantNames: string[] = Array.isArray(raw.participantNames) ? raw.participantNames : ['Vimal Dhanajeyan'];

    let when = raw.when as string | undefined;
    if (!when) {
      when = timeLabel
        ? `${date === todayString() ? 'Today' : date}, ${timeLabel}`
        : date === todayString()
          ? `Today, ${format12(time)}`
          : `${date}, ${format12(time)} – ${format12(endTime)}`;
    }

    return {
      id: raw.id,
      title: raw.title,
      date,
      time,
      endTime,
      when,
      record: raw.record ?? true,
      attendees: raw.attendees ?? participantNames.length,
      participantNames,
      link: raw.link || `https://meet.smarthrms.local/${slug(raw.title || 'meeting')}`,
      status: raw.status || 'Upcoming',
      agenda: raw.agenda ?? '',
      description: raw.description ?? '',
      location: raw.location || 'Online',
      recurring: raw.recurring || 'Does not repeat',
      who: raw.who,
      accent: raw.accent || 'bg-brand',
      timeLabel
    };
  }

  private readMeetings(): Meeting[] {
    const today = todayString();
    const defaults: Meeting[] = [
      { id: 1, title: 'Sprint planning', date: today, time: '10:30', endTime: '11:30', when: 'Today, 10:30 AM', record: true, attendees: 8, participantNames: ['Vimal Dhanajeyan', 'Rahul Menon', 'Divya R'], status: 'Live', location: 'Online', recurring: 'Weekly', link: 'https://meet.smarthrms.local/sprint-planning', agenda: 'Sprint goals, backlog review, and ownership', description: 'Weekly engineering planning session.', who: 'Engineering', accent: 'bg-brand' },
      { id: 2, title: 'Payroll review', date: today, time: '14:00', endTime: '15:00', when: 'Today, 2:00 PM', record: false, attendees: 5, participantNames: ['Vimal Dhanajeyan', 'Karthik V', 'Meera Nair'], status: 'Upcoming', location: 'Conference room', recurring: 'Monthly', link: 'https://meet.smarthrms.local/payroll-review', agenda: 'Review payroll exceptions and approvals', description: 'Monthly payroll close review.', who: 'Finance + HR', accent: 'bg-sun' },
      { id: 3, title: 'Candidate interview', date: today, time: '16:30', endTime: '17:15', when: 'Today, 4:30 PM', record: true, attendees: 3, participantNames: ['Vimal Dhanajeyan', 'Meera Nair'], status: 'Upcoming', location: 'Online', recurring: 'Does not repeat', link: 'https://meet.smarthrms.local/candidate-interview', agenda: 'Technical interview and culture discussion', description: 'Interview for QA Engineer position.', who: 'Recruitment', accent: 'bg-mint' }
    ];

    try {
      const stored = localStorage.getItem(this.storageKey);
      const parsed = stored ? JSON.parse(stored) : null;
      return Array.isArray(parsed) ? parsed.map(item => this.normalize(item)) : defaults;
    } catch {
      return defaults;
    }
  }
}