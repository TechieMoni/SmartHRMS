import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { Meeting as SharedMeeting, MeetingService } from '../core/meeting.service';

interface Meeting {
  id: number;
  title: string;
  date: string;
  time: string;
  endTime: string;
  when: string;
  record: boolean;
  attendees: number;
  participantNames: string[];
  link?: string;
  status: 'Upcoming' | 'Live' | 'Completed' | 'Cancelled';
  agenda?: string;
  description?: string;
  location: 'Online' | 'Conference room';
  recurring: 'Does not repeat' | 'Daily' | 'Weekly' | 'Monthly';
}

interface Recording {
  id: number;
  title: string;
  when: string;
  duration: string;
  summary: string;
  open: boolean;
  playing: boolean;
  mediaUrl?: string;
}

@Component({ selector: 'app-meetings', templateUrl: './meetings.component.html' })
export class MeetingsComponent implements OnInit, OnDestroy {
  form = {
    title: '', date: '', time: '', endTime: '', record: true,
    attendees: 4, participantNames: ['Vimal Dhanajeyan'], location: 'Online' as 'Online' | 'Conference room',
    recurring: 'Does not repeat' as Meeting['recurring'], agenda: '', description: ''
  };

  error = '';
  success = '';
  today = new Date().toISOString().split('T')[0];
  activeView: 'Schedule' | 'Calendar' = 'Schedule';
  statusFilter: 'All' | 'Upcoming' | 'Live' | 'Completed' = 'All';
  search = '';
  editingId: number | null = null;
  cancelMeeting: Meeting | null = null;
  activeMeeting: Meeting | null = null;
  meetingModal = false;
  selectedDate = new Date().toISOString().split('T')[0];
  calendarDates: { date: string; day: string; number: number }[] = [];

  people = ['Vimal Dhanajeyan', 'Priya Sharma', 'Rahul Menon', 'Sneha Iyer', 'Karthik V', 'Divya R', 'Meera Nair'];

  upcoming: Meeting[] = [
    { id: 1, title: 'Sprint planning', date: this.today, time: '10:30', endTime: '11:30', when: 'Today, 10:30 AM', record: true, attendees: 8, participantNames: ['Vimal Dhanajeyan', 'Rahul Menon', 'Divya R'], status: 'Live', location: 'Online', recurring: 'Weekly', link: 'https://meet.smarthrms.local/sprint-planning', agenda: 'Sprint goals, backlog review, and ownership', description: 'Weekly engineering planning session.' },
    { id: 2, title: 'Payroll review', date: this.today, time: '14:00', endTime: '15:00', when: 'Today, 2:00 PM', record: false, attendees: 5, participantNames: ['Vimal Dhanajeyan', 'Karthik V', 'Meera Nair'], status: 'Upcoming', location: 'Conference room', recurring: 'Monthly', link: 'https://meet.smarthrms.local/payroll-review', agenda: 'Review payroll exceptions and approvals', description: 'Monthly payroll close review.' },
    { id: 3, title: 'Candidate interview', date: this.today, time: '16:30', endTime: '17:15', when: 'Today, 4:30 PM', record: true, attendees: 3, participantNames: ['Vimal Dhanajeyan', 'Meera Nair'], status: 'Upcoming', location: 'Online', recurring: 'Does not repeat', link: 'https://meet.smarthrms.local/candidate-interview', agenda: 'Technical interview and culture discussion', description: 'Interview for QA Engineer position.' }
  ];

  past: Recording[] = [{ id: 1, title: 'Quarterly townhall', when: '8 Dec 2026, 10:00 AM', duration: '48 min', summary: 'Revenue increased 12%. Hiring plan approved for Q1. HR will publish the updated leave policy by 20 December. Action items were assigned across Finance and HR.', open: false, playing: false }];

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
  roomChat = [
    { name: 'Rahul Menon', text: 'Can we review the sprint goals first?', time: '10:32 AM' },
    { name: 'Divya R', text: 'I have added the backlog estimates.', time: '10:33 AM' }
  ];

  @ViewChild('localVideo') localVideo?: ElementRef<HTMLVideoElement>;
  @ViewChild('screenVideo') screenVideo?: ElementRef<HTMLVideoElement>;

  private subscription = new Subscription();

  constructor(private route: ActivatedRoute, private meetingService: MeetingService) {
    this.buildCalendar();
  }

  ngOnInit(): void {
    this.subscription.add(this.meetingService.meetings$.subscribe(meetings => {
      this.upcoming = meetings.filter(meeting => meeting.status !== 'Completed' && meeting.status !== 'Cancelled');
    }));

    this.subscription.add(this.route.queryParams.subscribe(params => {
      const meetingId = params['join'] || params['schedule'];
      const meetingTitle = params['title'];
      let meeting: Meeting | undefined;

      if (meetingId) meeting = this.upcoming.find(item => item.id === +meetingId);
      if (!meeting && meetingTitle) meeting = this.upcoming.find(item => item.title.toLowerCase() === String(meetingTitle).toLowerCase());

      if (meeting) this.join(meeting);
    }));
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
    void this.stopRecording(false);
    this.stopScreenShare();
    this.stopLocalPreview();
    this.stopMicrophoneCapture();
  }

  buildCalendar(): void {
    const start = new Date(this.selectedDate + 'T12:00:00');
    start.setDate(start.getDate() - 3);
    this.calendarDates = Array.from({ length: 7 }, (_, i) => {
      const date = new Date(start);
      date.setDate(start.getDate() + i);
      return { date: date.toISOString().split('T')[0], day: new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(date), number: date.getDate() };
    });
  }

  selectCalendarDate(date: string): void { this.selectedDate = date; this.buildCalendar(); }

  meetingsForDate(date: string): Meeting[] { return this.upcoming.filter(meeting => meeting.date === date); }

  get filteredMeetings(): Meeting[] {
    const term = this.search.trim().toLowerCase();
    return this.upcoming.filter(meeting =>
      (this.statusFilter === 'All' || meeting.status === this.statusFilter) &&
      (!term || meeting.title.toLowerCase().includes(term) || meeting.participantNames.some(name => name.toLowerCase().includes(term)))
    );
  }

  get roomParticipants(): string[] {
    if (!this.activeMeeting) return [];
    return ['Vimal Dhanajeyan', ...this.activeMeeting.participantNames]
      .filter((name, index, all) => all.indexOf(name) === index);
  }

  get roomGridClass(): string {
    const count = this.roomParticipants.length;
    if (this.roomLayout === 'speaker') return 'grid-cols-1 grid-rows-1';
    if (count <= 1) return 'grid-cols-1 grid-rows-1';
    if (count === 2) return 'grid-cols-1 sm:grid-cols-2 grid-rows-2 sm:grid-rows-1';
    if (count <= 4) return 'grid-cols-2 grid-rows-2';
    if (count <= 6) return 'grid-cols-2 sm:grid-cols-3 grid-rows-3 sm:grid-rows-2';
    return 'grid-cols-3 grid-rows-3';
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
    this.success = '';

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

    const meeting: Meeting = {
      id: this.editingId || Date.now(),
      title: this.form.title.trim(),
      date: this.form.date,
      time: this.form.time,
      endTime: this.form.endTime,
      when: `${dateLabel}, ${startLabel} – ${endLabel}`,
      record: this.form.record,
      attendees: this.form.attendees,
      participantNames: [...this.form.participantNames],
      status: 'Upcoming',
      location: this.form.location,
      recurring: this.form.recurring,
      agenda: this.form.agenda.trim(),
      description: this.form.description.trim(),
      link: `https://meet.smarthrms.local/${this.form.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`
    };

    if (this.editingId) {
      const index = this.upcoming.findIndex(item => item.id === this.editingId);
      if (index >= 0) this.upcoming[index] = meeting;
      this.success = 'Meeting details updated.';
    } else {
      this.upcoming.unshift(meeting);
      this.success = 'Meeting scheduled and a join link was created.';
    }

    this.meetingService.setMeetings([...this.upcoming]);

    this.resetForm();
  }

  edit(meeting: Meeting): void {
    this.editingId = meeting.id;
    this.form = {
      title: meeting.title,
      date: meeting.date,
      time: meeting.time,
      endTime: meeting.endTime,
      record: meeting.record,
      attendees: meeting.attendees,
      participantNames: [...meeting.participantNames],
      location: meeting.location,
      recurring: meeting.recurring,
      agenda: meeting.agenda || '',
      description: meeting.description || ''
    };
    this.error = '';
    this.success = 'Editing meeting details.';
  }

  resetForm(): void {
    this.editingId = null;
    this.form = { title: '', date: '', time: '', endTime: '', record: true, attendees: 4, participantNames: ['Vimal Dhanajeyan'], location: 'Online', recurring: 'Does not repeat', agenda: '', description: '' };
  }

  cancelEdit(): void { this.resetForm(); this.success = ''; }

  toggleParticipant(name: string): void {
    this.form.participantNames = this.form.participantNames.includes(name)
      ? this.form.participantNames.filter(person => person !== name)
      : [...this.form.participantNames, name];
  }

  endingMeeting = false;

  join(meeting: Meeting): void {
    this.activeMeeting = meeting;
    this.endingMeeting = false;
    this.recordingOn = false;
    this.recordingSeconds = 0;
    meeting.status = 'Live';
    this.meetingService.setMeetings([...this.upcoming]);
    this.micOn = true;
    this.cameraOn = true;
    this.sharingScreen = false;
    this.captionsOn = false;
    this.handRaised = false;
    this.roomPanel = null;
    this.startLocalPreview();
  }

  leaveMeeting(): void {
    void this.stopRecording(false);
    this.stopScreenShare();
    this.activeMeeting = null;
    this.stopLocalPreview();
    this.stopMicrophoneCapture();
    this.recordingOn = false;
  }

  async completeMeeting(meeting: Meeting): Promise<void> {
    if (this.endingMeeting) return;
    this.endingMeeting = true;

    try {
      if (this.recordingOn) {
        await this.stopRecording(true, meeting);
      }

      meeting.status = 'Completed';
      this.upcoming = this.upcoming.filter(item => item.id !== meeting.id);
      this.meetingService.setMeetings([...this.upcoming]);
    } finally {
      this.stopScreenShare();
      this.stopLocalPreview();
      this.stopMicrophoneCapture();
      this.stopRecordingVideoCapture();
      this.recordingOn = false;
      this.recordingSeconds = 0;
      this.recordingChunks = [];
      this.activeMeeting = null;
      this.roomPanel = null;
      this.endingMeeting = false;
    }
  }

  copyLink(meeting: Meeting): void {
    if (!meeting.link) return;
    void navigator.clipboard?.writeText(meeting.link);
    this.success = 'Meeting link copied.';
  }

  askCancel(meeting: Meeting): void { this.cancelMeeting = meeting; }

  confirmCancel(): void {
    if (!this.cancelMeeting) return;
    this.cancelMeeting.status = 'Cancelled';
    this.upcoming = this.upcoming.filter(meeting => meeting.id !== this.cancelMeeting?.id);
    this.meetingService.setMeetings([...this.upcoming]);
    this.success = `${this.cancelMeeting.title} was cancelled.`;
    this.cancelMeeting = null;
  }

  toggleRecording(recording: Recording): void {
    this.past.forEach(item => { if (item !== recording) item.playing = false; });
    recording.playing = !recording.playing;
    if (recording.playing && recording.mediaUrl) window.open(recording.mediaUrl, '_blank', 'noopener,noreferrer');
  }

  downloadRecording(recording: Recording): void {
    if (recording.mediaUrl) {
      const link = document.createElement('a');
      link.href = recording.mediaUrl;
      link.download = `${recording.title.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}.webm`;
      link.click();
      return;
    }

    const blob = new Blob([`Meeting recording: ${recording.title}\nDuration: ${recording.duration}\n\n${recording.summary}`], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${recording.title.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}.txt`;
    link.click();
    URL.revokeObjectURL(url);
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
    const text = this.chatDraft.trim();
    if (!text) return;
    this.roomChat.push({ name: 'Vimal Dhanajeyan', text, time: new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' }).format(new Date()) });
    this.chatDraft = '';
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
    return ['Vimal Dhanajeyan', ...meeting.participantNames]
      .filter((name, index, all) => all.indexOf(name) === index).length;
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
      this.success = 'Meeting recording started.';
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

  private async stopRecording(saveToLibrary: boolean, meeting?: Meeting): Promise<void> {
    if (!this.recordingOn || !this.mediaRecorder) {
      this.recordingOn = false;
      this.stopRecordingTimer();
      this.stopRecordingVideoCapture();
      return;
    }

    const recorder = this.mediaRecorder;

    await new Promise<void>(resolve => {
      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;

        const recorderMeeting = meeting || this.activeMeeting;
        const blob = new Blob(this.recordingChunks, { type: recorder.mimeType || 'video/webm' });

        if (saveToLibrary && recorderMeeting && blob.size > 0) {
          const mediaUrl = URL.createObjectURL(blob);
          this.past.unshift({
            id: Date.now(),
            title: recorderMeeting.title,
            when: recorderMeeting.when,
            duration: this.formatRecordingDuration(this.recordingSeconds),
            summary: recorderMeeting.agenda || recorderMeeting.description || 'Meeting recording saved. AI summary will be generated when the recording is processed.',
            open: false,
            playing: false,
            mediaUrl
          });
        }
        this.recordingChunks = [];
        resolve();
      };

      recorder.onstop = finish;
      const timeout = setTimeout(finish, 1500);
      recorder.ondataavailable = event => {
        if (event.data.size > 0) this.recordingChunks.push(event.data);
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

    this.mediaRecorder = null;
    this.recordingOn = false;
    this.stopRecordingTimer();
    this.stopRecordingVideoCapture();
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
