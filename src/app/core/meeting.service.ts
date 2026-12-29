import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { myName } from './me';
import { ApiService } from './api.service';
import { TenantService } from './tenant.service';
import { AuthService } from './auth.service';

export type MeetingStatus = 'Upcoming' | 'Live' | 'Completed' | 'Cancelled';
export type MeetingLocation = 'Online' | 'Conference room';
export type MeetingRepeat = 'Does not repeat' | 'Daily' | 'Weekly' | 'Monthly';

export interface Meeting {
  id: string;
  title: string;
  date: string;
  time: string;
  endTime: string;
  when: string;
  record: boolean;
  attendees: number;
  participantNames: string[];
  participantIds?: string[];
  link?: string;
  status: MeetingStatus;
  agenda?: string;
  description?: string;
  location: MeetingLocation;
  recurring: MeetingRepeat;
  who?: string;
  accent?: string;
  timeLabel?: string;
}

export interface DashboardMeeting {
  id: string;
  title: string;
  time: string;
  who: string;
  accent: string;
}

export function todayString(): string {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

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
  const people = [myName(), ...m.participantNames].filter((n, i, all) => all.indexOf(n) === i).length;
  return {
    id: m.id,
    title: m.title,
    time: m.timeLabel || format12(m.time),
    who: m.who || `${people} people`,
    accent: m.accent || 'bg-brand'
  };
}

function statusOf(raw: string): MeetingStatus {
  if (raw === 'In progress' || raw === 'Live') return 'Live';
  if (raw === 'Completed') return 'Completed';
  if (raw === 'Cancelled') return 'Cancelled';
  return 'Upcoming';
}

function localParts(iso: string | undefined, fallbackTime: string) {
  if (!iso) return { date: todayString(), time: fallbackTime };
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return { date: todayString(), time: fallbackTime };
  const p = (n: number) => String(n).padStart(2, '0');
  return { date: `${d.getUTCFullYear()}-${p(d.getUTCMonth() + 1)}-${p(d.getUTCDate())}`, time: `${p(d.getUTCHours())}:${p(d.getUTCMinutes())}` };
}

@Injectable({ providedIn: 'root' })
export class MeetingService {
  private api = inject(ApiService);
  private tenant = inject(TenantService);
  private auth = inject(AuthService);
  private readonly meetingsSubject = new BehaviorSubject<Meeting[]>([]);

  readonly meetings$: Observable<Meeting[]> = this.meetingsSubject.asObservable();
  readonly todaysMeetings$: Observable<DashboardMeeting[]> = this.meetings$.pipe(
    map(list => list
      .filter(m => m.date === todayString() && m.status !== 'Cancelled' && m.status !== 'Completed' && m.participantNames.includes(myName()))
      .sort((a, b) => a.time.localeCompare(b.time))
      .map(toDashboard))
  );

  private get storageKey() { return 'smart_hrms_meetings_' + (() => { try { return JSON.parse(localStorage.getItem('smart_hrms_session') ?? '{}').companyId; } catch { return ''; } })(); }
  private loadedKey = '';
  private sync() { this.loadedKey = this.storageKey; }

  get meetings(): Meeting[] { this.sync(); return this.meetingsSubject.value; }

  async hydrate() {
    const rows = await this.api.get<any[]>('/meetings').catch(() => []);
    this.meetingsSubject.next((rows ?? []).map(r => this.fromApi(r)));
  }

  add(meeting: Omit<DashboardMeeting, 'id' | 'accent'>): Meeting {
    const created = this.normalize({
      id: '',
      title: meeting.title,
      time: meeting.time || 'TBD',
      who: meeting.who || 'Team',
      accent: 'bg-brand'
    });
    void this.save(created);
    return created;
  }

  setMeetings(meetings: Meeting[]): void {
    this.loadedKey = this.storageKey;
    this.meetingsSubject.next(meetings);
    for (const m of meetings) void this.save(m);
  }

  async save(meeting: Meeting) {
    const ids = (meeting.participantIds?.length ? meeting.participantIds : meeting.participantNames
      .map(name => this.tenant.users(this.tenant.companies[0]?.id ?? '').find(u => u.name === name)?.id
        ?? this.tenant.user('')?.id)
      .filter(Boolean)) as string[];
    const people = this.tenant.users(this.auth.companyId);
    const participantIds = meeting.participantNames.map(n => people.find(u => u.name === n)?.id).filter(Boolean);
    const body = {
      title: meeting.title,
      date: meeting.date,
      time: meeting.time,
      endTime: meeting.endTime,
      startsAt: `${meeting.date}T${meeting.time}:00Z`,
      endsAt: `${meeting.date}T${meeting.endTime}:00Z`,
      location: meeting.location,
      agenda: meeting.agenda ?? '',
      participantIds: participantIds.length ? participantIds : ids
    };
    if (meeting.id) await this.api.put(`/meetings/${meeting.id}`, body);
    else await this.api.post('/meetings', body);
    await this.hydrate();
  }

  async join(id: string) { await this.api.post(`/meetings/${id}/join`); await this.hydrate(); }
  async complete(id: string) { await this.api.post(`/meetings/${id}/complete`); await this.hydrate(); }
  async cancel(id: string) { await this.api.post(`/meetings/${id}/cancel`); await this.hydrate(); }

  findByTitle(title: string): Meeting | undefined {
    return this.meetings.find(meeting => meeting.title === title);
  }

  findById(id: string | number): Meeting | undefined {
    return this.meetings.find(meeting => String(meeting.id) === String(id));
  }

  private fromApi(raw: any): Meeting {
    const start = localParts(raw.startsAt, '09:00');
    const end = localParts(raw.endsAt, addMinutes(start.time, 60));
    const names = (raw.participantIds ?? []).map((id: string) => this.tenant.user(id)?.name).filter(Boolean);
    return this.normalize({
      id: raw.id,
      title: raw.title,
      date: start.date,
      time: start.time,
      endTime: end.time,
      status: statusOf(raw.status),
      agenda: raw.agenda,
      location: raw.location === 'Conference room' ? 'Conference room' : 'Online',
      participantIds: raw.participantIds ?? [],
      participantNames: names.length ? names : [myName()]
    });
  }

  private normalize(raw: any): Meeting {
    const parsed = parseTime(raw.time ?? '');
    const time = parsed ?? '09:00';
    const date = raw.date || todayString();
    const endTime = raw.endTime || addMinutes(time, 60);
    const timeLabel: string | undefined = raw.timeLabel ?? (parsed ? undefined : (String(raw.time || '').trim() || 'TBD'));
    const participantNames: string[] = Array.isArray(raw.participantNames) ? raw.participantNames : [myName()];

    let when = raw.when as string | undefined;
    if (!when) {
      when = timeLabel
        ? `${date === todayString() ? 'Today' : date}, ${timeLabel}`
        : date === todayString()
          ? `Today, ${format12(time)}`
          : `${date}, ${format12(time)} – ${format12(endTime)}`;
    }

    return {
      id: String(raw.id ?? ''),
      title: raw.title,
      date,
      time,
      endTime,
      when,
      record: raw.record ?? true,
      attendees: raw.attendees ?? participantNames.length,
      participantNames,
      participantIds: raw.participantIds,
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
}
