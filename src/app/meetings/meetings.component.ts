import { Component, ElementRef, HostListener, OnDestroy, OnInit, ViewChild, inject } from '@angular/core';
import { AuthService } from '../core/auth.service';
import { TenantService } from '../core/tenant.service';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { ToastService } from '../core/toast.service';
import { Meeting, MeetingRecording, MeetingService, todayString } from '../core/meeting.service';

@Component({ selector: 'app-meetings', templateUrl: './meetings.component.html' })
export class MeetingsComponent implements OnInit, OnDestroy {
  private auth = inject(AuthService); private tenant = inject(TenantService);
  me = this.auth.currentUser?.id ?? '';
  form = {
    title: '', date: '', time: '', endTime: '', record: true,
    participantIds: [this.me], location: 'Online' as 'Online' | 'Conference room',
    recurring: 'Does not repeat' as Meeting['recurring'], agenda: '', description: ''
  };

  error = '';
  private toast = inject(ToastService);
  today = todayString();
  /** Kept current for "In 20 min" and the call clock. */
  now = new Date();
  peopleSearch = '';
  @ViewChild('formBox') formBox?: ElementRef<HTMLElement>;
  activeView: 'Schedule' | 'Calendar' = 'Schedule';
  statusFilter: 'All' | 'Upcoming' | 'Live' | 'Completed' = 'All';
  search = '';
  editingId: number | null = null;
  /** The organiser is always invited. */
  organiser = this.me;
  cancelMeeting: Meeting | null = null;
  activeMeeting: Meeting | null = null;
  meetingModal = false;
  selectedDate = todayString();
  calendarDates: { date: string; day: string; number: number }[] = [];

  people = this.tenant.users(this.auth.companyId).filter(u => u.active).map(u => ({ id: u.id, name: u.name }));

  upcoming: Meeting[] = [];
  completed: Meeting[] = [];

  /** Finished meetings, and any meeting that already has a recording. Newest first. */
  library: Meeting[] = [];
  playing: { id: string; url: string } | null = null;
  openSummaries: number[] = [];
  deletingRecording: { meeting: Meeting; recording: MeetingRecording } | null = null;

  micOn = true;
  cameraOn = true;
  sharingScreen = false;
  captionsOn = false;
  handRaised = false;
  roomPanel: 'chat' | 'people' | null = null;
  roomLayout: 'grid' | 'speaker' = 'grid';
  localStream: MediaStream | null = null;
  microphoneStream: MediaStream | null = null;
  screenStream: MediaStream | null = null;
  mediaRecorder: MediaRecorder | null = null;
  recordingCanvas: HTMLCanvasElement | null = null;
  recordingCanvasStream: MediaStream | null = null;
  recordingVideo: HTMLVideoElement | null = null;
  recordingAnimationFrame: number | null = null;
  recordingOn = false;
  recordingSeconds = 0;
  recordingTimer: ReturnType<typeof setInterval> | null = null;
  recordingChunks: Blob[] = [];
  screenError = '';
  cameraError = '';
  micError = '';
  chatDraft = '';

  @ViewChild('localVideo') localVideo?: ElementRef<HTMLVideoElement>;
  @ViewChild('screenVideo') screenVideo?: ElementRef<HTMLVideoElement>;

  private subscription = new Subscription();

  private route = inject(ActivatedRoute); meetingService = inject(MeetingService);
  private clock?: ReturnType<typeof setInterval>;

  constructor() {
    this.buildCalendar();
  }

  ngOnInit(): void {
    this.clock = setInterval(() => { this.now = new Date(); this.today = todayString(); this.meetingService.reload(); }, 15000);
    this.subscription.add(this.meetingService.meetings$.subscribe(meetings => {
      this.upcoming = meetings.filter(meeting => meeting.status !== 'Completed' && meeting.status !== 'Cancelled');
      this.completed = meetings.filter(meeting => meeting.status === 'Completed');
      this.library = meetings.filter(m => m.status === 'Completed' || m.recordings?.length).sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time));
      if (!this.activeMeeting || this.endingMeeting) return;
      const current = meetings.find(m => m.id === this.activeMeeting!.id);
      if (current && current.status !== 'Completed') this.activeMeeting = current;
      else { this.toast.ok('The organiser ended this meeting.'); void this.closeRoom(); }
    }));

    this.subscription.add(this.route.queryParams.subscribe(params => {
      const meetingId = params['join'] || params['schedule'];
      const meetingTitle = params['title'];
      let meeting: Meeting | undefined;

      if (meetingId) meeting = this.upcoming.find(item => item.id === +meetingId);
      if (!meeting && meetingTitle) meeting = this.upcoming.find(item => item.title.toLowerCase() === String(meetingTitle).toLowerCase());

      if (meeting) this.join(meeting);
      else if (+meetingId) this.toast.err('That meeting has ended or you are not invited.');
    }));
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe(); clearInterval(this.clock);
    if (this.activeMeeting) void this.leaveCall();
    if (this.playing) URL.revokeObjectURL(this.playing.url);
  }
  /** Closing the browser also leaves the call. */
  @HostListener('window:pagehide') onPageHide(): void { if (this.activeMeeting) this.meetingService.leave(this.activeMeeting.id); }

  buildCalendar(): void {
    const start = new Date(this.selectedDate + 'T12:00:00');
    start.setDate(start.getDate() - 3);
    this.calendarDates = Array.from({ length: 7 }, (_, i) => {
      const date = new Date(start);
      date.setDate(start.getDate() + i);
      return { date: date.toLocaleDateString('en-CA'), day: new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(date), number: date.getDate() };
    });
  }

  selectCalendarDate(date: string): void { this.selectedDate = date; this.buildCalendar(); }

  moveWeek(by: number): void { const d = new Date(this.selectedDate + 'T12:00:00'); d.setDate(d.getDate() + by * 7); this.selectCalendarDate(d.toLocaleDateString('en-CA')); }
  meetingsForDate(date: string): Meeting[] { return this.upcoming.filter(meeting => meeting.date === date).sort((a, b) => a.time.localeCompare(b.time)); }

  private dayAfter(n: number): string { const d = new Date(this.today + 'T12:00:00'); d.setDate(d.getDate() + n); return d.toLocaleDateString('en-CA'); }
  /** Meetings from today up to `days` days ahead. */
  countWithin(days: number): number { const end = this.dayAfter(days); return this.upcoming.filter(m => m.date >= this.today && m.date <= end).length; }
  private ended(m: Meeting): boolean { return m.status !== 'Live' && (m.date < this.today || (m.date === this.today && m.endTime <= this.now.toTimeString().slice(0, 5))); }
  get next(): Meeting | undefined { return this.upcoming.filter(m => !this.ended(m)).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))[0]; }
  private dayName(date: string): string {
    if (date === this.today) return 'Today'; if (date === this.dayAfter(1)) return 'Tomorrow';
    return new Date(date + 'T12:00:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', ...(date.slice(0, 4) === this.today.slice(0, 4) ? {} : { year: 'numeric' }) });
  }
  whenText(m: Meeting): string {
    const t = (v: string) => new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' }).format(new Date(`2000-01-01T${v}`));
    return `${this.dayName(m.date)}, ${m.timeLabel || `${t(m.time)} – ${t(m.endTime)}`}`;
  }
  groupOf(m: Meeting): string { return m.status === 'Completed' ? 'Completed' : m.status === 'Live' ? 'Live now' : this.ended(m) ? 'Time passed' : this.dayName(m.date); }
  /** A short note for a meeting later today or already due. */
  startsIn(m: Meeting): string {
    if (m.status !== 'Upcoming' || m.date !== this.today || m.timeLabel || this.ended(m)) return '';
    const min = Math.ceil((new Date(`${m.date}T${m.time}`).getTime() - this.now.getTime()) / 60000);
    return min <= 0 ? 'Due now' : min < 60 ? `In ${min} min` : `In ${Math.floor(min / 60)} hr`;
  }

  get filteredMeetings(): Meeting[] {
    const term = this.search.trim().toLowerCase();
    const rank = (m: Meeting) => m.status === 'Live' ? 0 : m.status === 'Completed' ? 3 : this.ended(m) ? 2 : 1;
    return [...this.upcoming, ...this.completed].filter(meeting =>
      (this.statusFilter === 'All' || meeting.status === this.statusFilter) &&
      (!term || meeting.title.toLowerCase().includes(term) || meeting.participantNames.some(name => name.toLowerCase().includes(term)))
    ).sort((a, b) => rank(a) - rank(b) || (a.date + a.time).localeCompare(b.date + b.time) * (rank(a) > 1 ? -1 : 1));
  }

  /** Me first, then everyone else invited. */
  get roomParticipants(): { id: string; name: string; here: boolean }[] {
    const m = this.activeMeeting; if (!m) return [];
    return [...new Set([this.me, ...(m.participantIds ?? [])])].map(id => ({ id, name: this.meetingService.nameOf(id), here: id === this.me || !!m.here?.includes(id) }));
  }
  get hereCount(): number { return this.roomParticipants.filter(p => p.here).length; }
  byId(_: number, x: { id: string | number }) { return x.id; }

  get roomGridClass(): string {
    const count = this.roomParticipants.length;
    if (this.roomLayout === 'speaker') return 'grid-cols-1 grid-rows-1';
    if (count <= 1) return 'grid-cols-1 grid-rows-1';
    if (count === 2) return 'grid-cols-1 sm:grid-cols-2 grid-rows-2 sm:grid-rows-1';
    if (count <= 4) return 'grid-cols-2 grid-rows-2';
    if (count <= 6) return 'grid-cols-2 sm:grid-cols-3 grid-rows-3 sm:grid-rows-2';
    return 'grid-cols-2 sm:grid-cols-3 auto-rows-[minmax(8rem,1fr)]'; // Scrolls instead of overlapping
  }

  initials(name: string): string {
    return name.split(/\s+/).map(part => part[0]).join('').slice(0, 2).toUpperCase();
  }

  participantTone(index: number): string {
    const tones = ['bg-brand text-white', 'bg-mint text-ink', 'bg-rose text-white', 'bg-sun text-ink', 'bg-[#4e5d79] text-white', 'bg-[#2d5f58] text-white'];
    return tones[index % tones.length];
  }

  get selectedDuration(): number {
    if (!this.form.time || !this.form.endTime) return 0;
    const [startHour, startMinute] = this.form.time.split(':').map(Number);
    const [endHour, endMinute] = this.form.endTime.split(':').map(Number);
    return Math.max(0, (endHour * 60 + endMinute) - (startHour * 60 + startMinute));
  }

  create(): void {
    this.error = '';

    if (!this.form.title.trim()) { this.error = 'Enter a meeting title.'; return; }
    if (!this.form.date) { this.error = 'Select a meeting date.'; return; }
    if (!this.form.time) { this.error = 'Select a start time.'; return; }
    if (!this.form.endTime) { this.error = 'Select an end time.'; return; }
    if (this.form.date < this.today) { this.error = 'Meeting date cannot be in the past.'; return; }
    if (this.selectedDuration <= 0) { this.error = 'End time must be after the start time.'; return; }

    const conflict = this.upcoming.find(meeting => meeting.id !== this.editingId && meeting.date === this.form.date && meeting.time < this.form.endTime && meeting.endTime > this.form.time);
    if (conflict) { this.error = `Time conflicts with “${conflict.title}”. Choose another slot.`; return; }

    const date = new Date(`${this.form.date}T${this.form.time}`);
    const end = new Date(`${this.form.date}T${this.form.endTime}`);
    const dateLabel = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(date);
    const startLabel = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' }).format(date);
    const endLabel = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' }).format(end);

    try {
      this.meetingService.save({
        title: this.form.title.trim(), date: this.form.date, time: this.form.time, endTime: this.form.endTime,
        when: `${dateLabel}, ${startLabel} – ${endLabel}`,
        record: this.form.record, participantIds: this.form.participantIds, location: this.form.location, recurring: this.form.recurring,
        agenda: this.form.agenda.trim(), description: this.form.description.trim(),
        link: `https://meet.smarthrms.local/${this.form.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`
      }, this.editingId);
    } catch (e: any) { this.error = e.message; return; }
    this.toast.ok(this.editingId ? 'Meeting details updated.' : 'Meeting scheduled and a join link was created.');
    this.resetForm();
  }

  edit(meeting: Meeting): void {
    if (!this.meetingService.canManage(meeting)) return;
    this.editingId = meeting.id; this.organiser = meeting.organizerId ?? this.me;
    this.form = {
      title: meeting.title,
      date: meeting.date,
      time: meeting.time,
      endTime: meeting.endTime,
      record: meeting.record,
      participantIds: [...(meeting.participantIds ?? [])],
      location: meeting.location,
      recurring: meeting.recurring,
      agenda: meeting.agenda || '',
      description: meeting.description || ''
    };
    this.error = '';
    this.formBox?.nativeElement.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }

  resetForm(): void {
    this.editingId = null; this.organiser = this.me; this.peopleSearch = ''; this.error = '';
    this.form = { title: '', date: '', time: '', endTime: '', record: true, participantIds: [this.me], location: 'Online', recurring: 'Does not repeat', agenda: '', description: '' };
  }

  cancelEdit(): void { this.resetForm(); }

  toggleParticipant(id: string): void {
    if (id === this.organiser) return;
    this.form.participantIds = this.form.participantIds.includes(id) ? this.form.participantIds.filter(p => p !== id) : [...this.form.participantIds, id];
  }

  get shownPeople() { const t = this.peopleSearch.trim().toLowerCase(); return this.people.filter(p => p.name.toLowerCase().includes(t)); }
  get allShownSelected(): boolean { return this.shownPeople.length > 0 && this.shownPeople.every(p => this.form.participantIds.includes(p.id)); }
  /** Selects or clears the people shown by the search. The organiser stays selected. */
  toggleAll(): void {
    const shown = this.shownPeople.map(p => p.id), rest = this.form.participantIds.filter(p => !shown.includes(p) || p === this.organiser);
    this.form.participantIds = this.allShownSelected ? rest : [...new Set([...this.form.participantIds, ...shown])];
  }
  setLength(minutes: number): void {
    if (!this.form.time) return;
    const [h, m] = this.form.time.split(':').map(Number), end = h * 60 + m + minutes;
    this.error = end >= 1440 ? 'The meeting must end before midnight.' : '';
    if (!this.error) this.form.endTime = `${String(Math.floor(end / 60)).padStart(2, '0')}:${String(end % 60).padStart(2, '0')}`;
  }
  startChanged(): void { if (this.form.time && this.form.endTime <= this.form.time) this.setLength(30); }
  @HostListener('document:keydown.escape') closeCancel(): void { this.cancelMeeting = null; this.deletingRecording = null; }

  endingMeeting = false;

  join(meeting: Meeting): void {
    try { this.meetingService.join(meeting.id); } catch (e: any) { this.toast.err(e.message); return; }
    this.activeMeeting = this.meetingService.findById(meeting.id) ?? null;
    this.endingMeeting = false;
    this.recordingOn = false;
    this.recordingSeconds = 0;
    this.micOn = true;
    this.cameraOn = true;
    this.sharingScreen = false;
    this.captionsOn = false;
    this.handRaised = false;
    this.roomPanel = null; this.chatDraft = '';
    this.startLocalPreview();
  }

  /** Only the signed-in person leaves. Others stay in the call. */
  leaveCall(): Promise<void> { const id = this.activeMeeting?.id; return this.closeRoom(() => { if (id) this.meetingService.leave(id); }); }
  /** Organiser only: ends the call for everyone. */
  endForAll(): Promise<void> { const id = this.activeMeeting?.id; return this.closeRoom(() => { if (id) this.meetingService.end(id); }); }

  /** Saves a running recording, then closes the call screen. */
  private async closeRoom(then: () => void = () => {}): Promise<void> {
    if (this.endingMeeting) return;
    this.endingMeeting = true;
    try {
      if (this.recordingOn) await this.stopRecording(true);
      then();
    } catch (e: any) { this.toast.err(e.message); } finally {
      this.stopScreenShare();
      this.stopLocalPreview();
      this.stopMicrophoneCapture();
      this.stopRecordingVideoCapture();
      this.recordingOn = false;
      this.recordingSeconds = 0;
      this.activeMeeting = null;
      this.roomPanel = null;
      this.endingMeeting = false;
    }
  }

  async copyLink(meeting: Meeting): Promise<void> {
    if (!meeting.link) return;
    try { await navigator.clipboard.writeText(meeting.link); this.toast.ok('Meeting link copied.'); }
    catch { this.toast.err('Could not copy the link.'); }
  }

  askCancel(meeting: Meeting): void { this.cancelMeeting = meeting; }

  confirmCancel(): void {
    const m = this.cancelMeeting; if (!m) return;
    this.cancelMeeting = null;
    try { this.meetingService.cancel(m.id); if (this.editingId === m.id) this.resetForm(); this.toast.ok(`${m.title} was cancelled.`); } catch (e: any) { this.toast.err(e.message); }
  }

  private async recordingBlob(r: MeetingRecording): Promise<Blob | undefined> {
    const blob = await this.meetingService.loadRecording(r.id).catch(() => undefined);
    if (!blob) this.toast.err('This recording is not in this browser.');
    return blob;
  }
  async toggleRecording(r: MeetingRecording): Promise<void> {
    const was = this.playing?.id; if (this.playing) URL.revokeObjectURL(this.playing.url);
    this.playing = null; if (was === r.id) return;
    const blob = await this.recordingBlob(r); if (blob) this.playing = { id: r.id, url: URL.createObjectURL(blob) };
  }
  async downloadRecording(m: Meeting, r: MeetingRecording): Promise<void> { const blob = await this.recordingBlob(r); if (blob) this.saveAs(m, blob); }
  private saveAs(m: Meeting, blob: Blob): void {
    const link = document.createElement('a'); link.href = URL.createObjectURL(blob);
    link.download = `${m.title.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}-${m.date}.webm`; link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }
  confirmDeleteRecording(): void {
    const d = this.deletingRecording; if (!d) return;
    this.deletingRecording = null; if (this.playing?.id === d.recording.id) void this.toggleRecording(d.recording);
    try { this.meetingService.deleteRecording(d.meeting.id, d.recording.id); this.toast.ok('Recording deleted.'); } catch (e: any) { this.toast.err(e.message); }
  }
  recordingText(r: MeetingRecording): string { return `${this.formatRecordingDuration(r.seconds)} · ${r.size < 1048576 ? Math.ceil(r.size / 1024) + ' KB' : (r.size / 1048576).toFixed(1) + ' MB'} · by ${r.by === this.me ? 'you' : this.meetingService.nameOf(r.by)}`; }

  toggleSummary(id: number): void { this.openSummaries = this.openSummaries.includes(id) ? this.openSummaries.filter(x => x !== id) : [...this.openSummaries, id]; }
  /** Built only from what the app knows. Nothing here is guessed from the recording. */
  summary(m: Meeting): { label: string; lines: string[] }[] {
    const names = (ids: string[]) => ids.map(id => this.meetingService.nameOf(id)).join(', '), joined = m.joined ?? [], invited = m.participantIds ?? [], missed = invited.filter(id => !joined.includes(id));
    const seconds = Math.round((m.callMs ?? 0) / 1000), split = (t?: string) => (t ?? '').split('\n').map(x => x.trim()).filter(Boolean);
    return [
      { label: 'Overview', lines: [joined.length ? `${joined.length} of ${Math.max(invited.length, joined.length)} people joined${seconds ? `. The call lasted ${this.formatRecordingDuration(seconds)}` : ''}.` : 'No call details were saved for this meeting.'] },
      { label: 'Agenda', lines: split(m.agenda) }, { label: 'Details', lines: split(m.description) },
      { label: 'Joined', lines: joined.length ? [names(joined)] : [] }, { label: 'Did not join', lines: joined.length && missed.length ? [names(missed)] : [] },
      { label: 'Messages in the call', lines: (m.notes ?? []).map(n => `${n.name}: ${n.text}`) },
    ].filter(s => s.lines.length);
  }

  toggleMic(): void {
    this.micOn = !this.micOn;
    this.microphoneStream?.getAudioTracks().forEach(track => { track.enabled = this.micOn; });
  }
  toggleCamera(): void {
    this.cameraOn = !this.cameraOn;
    if (this.cameraOn) void this.startLocalPreview();
    else this.stopLocalPreview();
  }
  async toggleSharing(): Promise<void> {
    if (this.sharingScreen) { this.stopScreenShare(); return; }

    const mediaDevices = navigator.mediaDevices as any;
    if (!mediaDevices?.getDisplayMedia) {
      this.screenError = 'Screen sharing is not supported in this browser.';
      return;
    }

    try {
      this.screenStream = await mediaDevices.getDisplayMedia({ video: true, audio: true });
      this.sharingScreen = true;
      this.screenError = '';
      const track = this.screenStream?.getVideoTracks()[0];
      track?.addEventListener('ended', () => this.stopScreenShare(), { once: true });
      setTimeout(() => {
        if (this.screenVideo) {
          this.screenVideo.nativeElement.srcObject = this.screenStream;
          this.screenVideo.nativeElement.play().catch(() => {});
        }
      });
    } catch {
      this.sharingScreen = false;
      this.screenError = 'Screen sharing was cancelled or permission was denied.';
    }
  }
  toggleCaptions(): void { this.captionsOn = !this.captionsOn; }
  toggleHand(): void { this.handRaised = !this.handRaised; }
  togglePanel(panel: 'chat' | 'people'): void { this.roomPanel = this.roomPanel === panel ? null : panel; }

  sendRoomChat(): void {
    if (!this.activeMeeting) return;
    try { this.meetingService.note(this.activeMeeting.id, this.chatDraft); this.chatDraft = ''; } catch (e: any) { this.toast.err(e.message); }
  }

  private async startLocalPreview(): Promise<void> {
    if (!this.cameraOn) return;
    if (!navigator.mediaDevices?.getUserMedia) {
      this.cameraError = 'Camera preview is not supported in this browser.';
      return;
    }

    try {
      this.localStream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: 'user' },
        audio: false
      });
      if (!this.activeMeeting || !this.cameraOn) { this.stopLocalPreview(); return; } // Left before the camera was ready
      this.cameraError = '';
      setTimeout(() => {
        if (!this.localVideo) return;
        const video = this.localVideo.nativeElement;
        video.srcObject = this.localStream;
        video.play().catch(() => {});
      });
    } catch {
      this.cameraError = 'Camera permission was not granted or no camera is available.';
    }
  }

  private stopLocalPreview(): void {
    this.localStream?.getTracks().forEach(track => track.stop());
    this.localStream = null;
    if (this.localVideo) this.localVideo.nativeElement.srcObject = null;
  }

  private stopMicrophoneCapture(): void {
    this.microphoneStream?.getTracks().forEach(track => track.stop());
    this.microphoneStream = null;
  }

  private minutesLabel(start: string, end: string): number {
    const [startHour, startMinute] = start.split(':').map(Number);
    const [endHour, endMinute] = end.split(':').map(Number);
    return Math.max(0, endHour * 60 + endMinute - (startHour * 60 + startMinute));
  }

  meetingParticipantCount(meeting: Meeting): number {
    return meeting.participantNames.length;
  }

  async toggleRecordingControl(): Promise<void> {
    if (this.recordingOn) {
      await this.stopRecording(true);
    } else {
      await this.startRecording();
    }
  }

  private async startRecording(): Promise<void> {
    if (!this.activeMeeting) return;
    if (!('MediaRecorder' in window)) {
      this.micError = 'Recording is not supported in this browser.';
      return;
    }

    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        this.micError = 'Microphone access is not supported in this browser.';
        return;
      }

      if (!this.microphoneStream || !this.microphoneStream.getAudioTracks().some(track => track.readyState === 'live')) {
        this.microphoneStream = await navigator.mediaDevices.getUserMedia({
          audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
          video: false
        });
      }
      this.microphoneStream.getAudioTracks().forEach(track => { track.enabled = this.micOn; });
      this.micError = '';

      const audioTracks = this.microphoneStream.getAudioTracks().filter(track => track.readyState === 'live');
      if (!audioTracks.length) {
        this.micError = 'No live microphone track is available. Check microphone permission and try again.';
        return;
      }

      const videoSource = this.startRecordingVideoCapture();
      const videoTracks = videoSource?.getVideoTracks().filter(track => track.readyState === 'live') || [];
      if (!videoTracks.length) {
        this.stopRecordingVideoCapture();
        this.micError = 'Video recording is not supported in this browser.';
        return;
      }

      // The canvas track remains live while screen sharing starts or stops.
      const recordingStream = new MediaStream([...videoTracks, ...audioTracks]);
      this.recordingChunks = [];
      const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9,opus')
        ? 'video/webm;codecs=vp9,opus'
        : MediaRecorder.isTypeSupported('video/webm;codecs=vp8,opus')
          ? 'video/webm;codecs=vp8,opus'
          : 'video/webm';
      this.mediaRecorder = new MediaRecorder(recordingStream, { mimeType });
      this.mediaRecorder.ondataavailable = event => {
        if (event.data.size > 0) this.recordingChunks.push(event.data);
      };
      this.mediaRecorder.start(1000);
      this.recordingOn = true;
      this.recordingSeconds = 0;
      this.recordingTimer = setInterval(() => this.recordingSeconds++, 1000);
      this.error = '';
    } catch (error) {
      this.stopRecordingVideoCapture();
      this.micError = error instanceof DOMException && error.name === 'NotAllowedError'
        ? 'Microphone permission was denied. Allow microphone access and try recording again.'
        : 'Unable to access the microphone or start recording.';
    }
  }

  private startRecordingVideoCapture(): MediaStream | null {
    const canvas = document.createElement('canvas');
    canvas.width = 1280;
    canvas.height = 720;
    const stream = canvas.captureStream?.(15) || null;
    if (!stream) return null;

    const video = document.createElement('video');
    video.muted = true;
    video.playsInline = true;
    this.recordingCanvas = canvas;
    this.recordingCanvasStream = stream;
    this.recordingVideo = video;
    this.drawRecordingFrame();
    return stream;
  }

  private drawRecordingFrame(): void {
    const canvas = this.recordingCanvas;
    const video = this.recordingVideo;
    const context = canvas?.getContext('2d');
    if (!canvas || !video || !context || !this.activeMeeting) return;

    context.fillStyle = '#202124';
    context.fillRect(0, 0, canvas.width, canvas.height);

    const screenStream = this.screenStream?.getVideoTracks().some(track => track.readyState === 'live')
      ? this.screenStream
      : null;
    const cameraStream = this.localStream?.getVideoTracks().some(track => track.readyState === 'live')
      ? this.localStream
      : null;
    const source = screenStream || cameraStream;

    if (video.srcObject !== source) {
      video.srcObject = source;
      if (source) video.play().catch(() => {});
    }

    if (source && video.readyState >= 2 && video.videoWidth && video.videoHeight) {
      const isScreenShare = source === screenStream;
      const scale = isScreenShare
        ? Math.min(canvas.width / video.videoWidth, canvas.height / video.videoHeight)
        : Math.max(canvas.width / video.videoWidth, canvas.height / video.videoHeight);
      const width = video.videoWidth * scale;
      const height = video.videoHeight * scale;
      context.drawImage(video, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height);
    } else {
      context.fillStyle = '#ffffff';
      context.font = 'bold 42px sans-serif';
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.fillText(this.activeMeeting.title, canvas.width / 2, canvas.height / 2, canvas.width - 80);
    }

    this.recordingAnimationFrame = requestAnimationFrame(() => this.drawRecordingFrame());
  }

  private stopRecordingVideoCapture(): void {
    if (this.recordingAnimationFrame !== null) cancelAnimationFrame(this.recordingAnimationFrame);
    this.recordingAnimationFrame = null;
    this.recordingCanvasStream?.getTracks().forEach(track => track.stop());
    this.recordingCanvasStream = null;
    if (this.recordingVideo) {
      this.recordingVideo.pause();
      this.recordingVideo.srcObject = null;
    }
    this.recordingVideo = null;
    this.recordingCanvas = null;
  }

  private async stopRecording(saveToLibrary: boolean): Promise<void> {
    if (!this.recordingOn || !this.mediaRecorder) {
      this.recordingOn = false;
      this.stopRecordingTimer();
      this.stopRecordingVideoCapture();
      return;
    }

    const recorder = this.mediaRecorder, chunks = this.recordingChunks, seconds = this.recordingSeconds, meeting = this.activeMeeting;
    this.mediaRecorder = null; this.recordingOn = false; // A second press cannot stop it twice
    let blob = new Blob();

    await new Promise<void>(resolve => {
      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;

        blob = new Blob(chunks, { type: recorder.mimeType || 'video/webm' });
        resolve();
      };

      recorder.onstop = finish;
      const timeout = setTimeout(finish, 1500);
      recorder.ondataavailable = event => {
        if (event.data.size > 0) chunks.push(event.data);
      };

      try {
        if (recorder.state !== 'inactive') recorder.stop();
        else finish();
      } catch {
        finish();
      } finally {
        setTimeout(() => clearTimeout(timeout), 1600);
      }
    });

    this.stopRecordingTimer();
    this.stopRecordingVideoCapture();
    if (!saveToLibrary || !meeting || !blob.size) return;
    try { await this.meetingService.addRecording(meeting.id, blob, seconds); this.toast.ok('Recording saved.'); }
    catch { this.saveAs(meeting, blob); this.toast.err('The recording could not be saved here, so it was downloaded instead.'); }
  }

  private stopRecordingTimer(): void {
    if (this.recordingTimer) clearInterval(this.recordingTimer);
    this.recordingTimer = null;
  }

  private formatRecordingDuration(seconds: number): string {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return minutes > 0 ? `${minutes}m ${remainingSeconds}s` : `${remainingSeconds}s`;
  }

  recordingTimeLabel(): string {
    const minutes = Math.floor(this.recordingSeconds / 60);
    const seconds = this.recordingSeconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }

  private stopScreenShare(): void {
    this.screenStream?.getTracks().forEach(track => track.stop());
    this.screenStream = null;
    this.sharingScreen = false;
    if (this.screenVideo) this.screenVideo.nativeElement.srcObject = null;
  }
}
