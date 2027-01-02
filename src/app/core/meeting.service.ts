import { Injectable, inject } from '@angular/core';
import { AuthService } from './auth.service';
import { tx } from './files-db';
import { TenantService } from './tenant.service';
import { BehaviorSubject, Observable, defer } from 'rxjs';
import { map } from 'rxjs/operators';

export type MeetingStatus = 'Upcoming' | 'Live' | 'Completed' | 'Cancelled';
export type MeetingLocation = 'Online' | 'Conference room';
export type MeetingRepeat = 'Does not repeat' | 'Daily' | 'Weekly' | 'Monthly';

export interface MeetingNote { from: string; name: string; text: string; at: number; }
export interface MeetingRecording { id: string; by: string; at: number; seconds: number; size: number; }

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
  participantNames: string[]; // For display. Access is decided by participantIds.
  participantIds?: string[];
  organizerId?: string;
  here?: string[];            // In the call now
  joined?: string[];          // Joined at any time
  liveSince?: number;
  callMs?: number;            // Call time so far, without the call that is running
  notes?: MeetingNote[];      // Messages sent during the call
  recordings?: MeetingRecording[];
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
  const people = m.participantNames.length;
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
  /** Read each time: another company can sign in without a page reload. */
  private get storageKey() { return 'smart_hrms_meetings_' + (() => { try { return JSON.parse(localStorage.getItem('smart_hrms_session') ?? '{}').companyId; } catch { return ''; } })(); }
  private loadedKey = '';
  private readonly meetingsSubject = new BehaviorSubject<Meeting[]>([]);
  private auth = inject(AuthService); private tenant = inject(TenantService);
  private get me() { return this.auth.currentUser?.id ?? ''; }
  private sync() { const key = this.storageKey; if (key !== this.loadedKey) this.reload(); }
  reload() { this.loadedKey = this.storageKey; this.meetingsSubject.next(this.readMeetings()); }

  constructor() {
    // Another tab changed a meeting
    if (typeof window !== 'undefined') window.addEventListener('storage', e => { if (e.key === this.loadedKey) this.reload(); });
  }

  /** The organiser and the people invited. Nobody else sees the meeting. */
  private invited(m: Meeting) { const me = this.me; return !!me && (m.organizerId === me || !!m.participantIds?.includes(me)); }
  /** Only the organiser. If they have left the company, anyone invited can take over. */
  canManage(m: Meeting) { return this.invited(m) && (m.organizerId === this.me || !this.tenant.user(m.organizerId ?? '')?.active); }
  organizerName(m: Meeting) { return m.organizerId === this.me ? 'You' : this.tenant.user(m.organizerId ?? '')?.name ?? 'Former user'; }

  /** The signed-in person's meetings (full model). Used by the Meetings page. */
  readonly meetings$: Observable<Meeting[]> = defer(() => { this.sync(); return this.meetingsSubject.pipe(map(list => list.filter(m => this.invited(m)))); });

  /** Today's active meetings the signed-in person is part of, sorted by time, in the dashboard's shape. */
  readonly todaysMeetings$: Observable<DashboardMeeting[]> = this.meetings$.pipe(
    map(list => list
      .filter(m => m.date === todayString() && m.status !== 'Cancelled' && m.status !== 'Completed')
      .sort((a, b) => a.time.localeCompare(b.time))
      .map(toDashboard))
  );

  get meetings(): Meeting[] { this.sync(); return this.meetingsSubject.value.filter(m => this.invited(m)); }

  /** Quick-add used by the dashboard (today, 1 hour). */
  add(meeting: Omit<DashboardMeeting, 'id' | 'accent'>, participantIds: string[] = []): Meeting {
    const created = this.normalize({
      id: this.newId(this.readMeetings()), organizerId: this.me, participantIds: this.allowed([this.me, ...participantIds]),
      title: meeting.title,
      time: meeting.time || 'TBD',
      who: meeting.who || 'Team',
      accent: 'bg-brand'
    });
    this.store([created, ...this.readMeetings()]);
    return created;
  }

  /** Replaces the signed-in person's meetings. Meetings they are not invited to are kept as they are. */
  setMeetings(meetings: Meeting[]): void { this.store([...meetings, ...this.readMeetings().filter(m => !this.invited(m) && !meetings.some(x => x.id === m.id))]); }
  private store(meetings: Meeting[]): void {
    this.loadedKey = this.storageKey;
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(meetings));
    } catch { /* storage unavailable – keep in-memory state */ }
    this.meetingsSubject.next(meetings);
  }

  private newId(list: Meeting[]) { return Math.max(Date.now(), ...list.map(m => m.id + 1)); }
  private allowed(ids: string[], also: string[] = []) {
    const company = this.tenant.users(this.auth.companyId).filter(u => u.active).map(u => u.id);
    return [...new Set(ids)].filter(id => id && (id === this.me || also.includes(id) || company.includes(id)));
  }
  private past(m: Meeting) { return new Date(`${m.date}T${m.endTime}`).getTime() <= Date.now(); }
  private stopClock(m: Meeting) { if (m.liveSince) m.callMs = (m.callMs ?? 0) + Date.now() - m.liveSince; m.liveSince = undefined; m.here = []; }

  /** Reads the saved list first, so a change made in another tab is never lost. */
  private change(id: number, organiserOnly: boolean, fn: (m: Meeting) => void): void {
    const list = this.readMeetings(), m = list.find(x => x.id === id);
    if (!m || !this.invited(m)) throw new Error('This meeting is not available to you.');
    if (organiserOnly && !this.canManage(m)) throw new Error('Only the organiser can do that.');
    fn(m); this.store(list);
  }

  /** Schedules a meeting, or changes one when `id` is given. */
  save(v: Pick<Meeting, 'title' | 'date' | 'time' | 'endTime' | 'when' | 'record' | 'location' | 'recurring' | 'agenda' | 'description' | 'link'> & { participantIds: string[] }, id?: number | null): void {
    const names = (ids: string[]) => ids.map(i => this.nameOf(i));
    if (id) return this.change(id, true, m => {
      if (m.status === 'Completed') throw new Error('This meeting has ended.');
      const participantIds = this.allowed([m.organizerId ?? '', ...v.participantIds], m.participantIds);
      Object.assign(m, v, { participantIds, participantNames: names(participantIds), attendees: participantIds.length, timeLabel: undefined });
    });
    if (!this.me) throw new Error('Sign in again.');
    const list = this.readMeetings(), participantIds = this.allowed([this.me, ...v.participantIds]);
    this.store([this.normalize({ ...v, id: this.newId(list), organizerId: this.me, participantIds }), ...list]);
  }
  /** Removes the meeting for everyone, with its recordings. */
  cancel(id: number): void {
    let files: string[] = []; this.change(id, true, m => { files = (m.recordings ?? []).map(r => r.id); });
    this.store(this.readMeetings().filter(m => m.id !== id)); files.forEach(f => this.deleteFile(f));
  }
  join(id: number): void {
    this.change(id, false, m => {
      if (m.status === 'Completed') throw new Error('This meeting has ended.');
      m.status = 'Live'; m.liveSince ??= Date.now(); m.here = [...new Set([...(m.here ?? []), this.me])]; m.joined = [...new Set([...(m.joined ?? []), this.me])];
    });
  }
  /** Only this person leaves. When the last one goes, the meeting can be joined again until its end time. */
  leave(id: number): void {
    if (!this.findById(id)) return;
    this.change(id, false, m => {
      if (m.status !== 'Live') return;
      m.here = (m.here ?? []).filter(p => p !== this.me);
      if (!m.here.length) { this.stopClock(m); m.status = this.past(m) ? 'Completed' : 'Upcoming'; }
    });
  }
  /** Ends the call for everyone. */
  end(id: number): void { this.change(id, true, m => { this.stopClock(m); m.status = 'Completed'; }); }
  note(id: number, text: string): void {
    text = text.trim(); if (!text) return;
    this.change(id, false, m => { m.notes = [...(m.notes ?? []), { from: this.me, name: this.nameOf(this.me), text, at: Date.now() }].slice(-300); });
  }

  // Recordings are kept with uploaded files; the meeting only holds their details.
  private fileKey(id: string) { return `${this.auth.companyId}:rec-${id}`; }
  private deleteFile(id: string) { tx('readwrite', s => s.delete(this.fileKey(id))).catch(() => {}); }
  async addRecording(id: number, blob: Blob, seconds: number): Promise<void> {
    const rec: MeetingRecording = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), by: this.me, at: Date.now(), seconds, size: blob.size };
    if (!this.findById(id)) throw new Error('This meeting is not available to you.');
    await tx('readwrite', s => s.put(blob, this.fileKey(rec.id)));
    try { this.change(id, false, m => { m.recordings = [...(m.recordings ?? []), rec]; }); } catch (e) { this.deleteFile(rec.id); throw e; }
  }
  loadRecording(id: string): Promise<Blob | undefined> { return tx<Blob | undefined>('readonly', s => s.get(this.fileKey(id))); }
  canDeleteRecording(m: Meeting, r: MeetingRecording) { return r.by === this.me || this.canManage(m); }
  deleteRecording(id: number, recordingId: string): void {
    this.change(id, false, m => {
      const r = m.recordings?.find(x => x.id === recordingId); if (!r) return;
      if (!this.canDeleteRecording(m, r)) throw new Error('Only the organiser or the person who recorded it can delete it.');
      m.recordings = m.recordings!.filter(x => x !== r);
    });
    this.deleteFile(recordingId);
  }
  nameOf(id: string) { return this.tenant.user(id)?.name ?? 'Former user'; }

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
    // Older meetings only have names, with the person who made them first
    const rawNames: string[] = Array.isArray(raw.participantNames) ? raw.participantNames : [], team = this.tenant.users(this.auth.companyId);
    const participantIds: string[] = raw.participantIds ?? [...new Set(rawNames.map(n => team.find(u => u.name === n)?.id ?? (n === this.auth.currentUser?.name ? this.me : '')))].filter(Boolean);
    const participantNames: string[] = raw.participantIds ? participantIds.map(i => this.nameOf(i)) : rawNames;
    const callMs = raw.callMs ?? 0, joined: string[] = raw.joined ?? [], over = Date.now() - new Date(`${date}T${endTime}`).getTime();
    // A finished call closes at its end time. A call left open by a closed browser closes 12 hours later.
    const done = (raw.status === 'Live' && over > 12 * 3600000) || (raw.status === 'Upcoming' && joined.length > 0 && over >= 0);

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
      participantNames, participantIds, organizerId: raw.organizerId ?? participantIds[0],
      here: done ? [] : raw.here ?? [], joined, callMs, liveSince: done ? undefined : raw.liveSince, notes: raw.notes ?? [], recordings: raw.recordings ?? [],
      link: raw.link || `https://meet.smarthrms.local/${slug(raw.title || 'meeting')}`,
      status: done ? 'Completed' : raw.status || 'Upcoming',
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
    const defaults: Meeting[] = [];

    try {
      const stored = localStorage.getItem(this.storageKey);
      const parsed = stored ? JSON.parse(stored) : null;
      return Array.isArray(parsed) ? parsed.map(item => this.normalize(item)) : defaults;
    } catch {
      return defaults;
    }
  }
}