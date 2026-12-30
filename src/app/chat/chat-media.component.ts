import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, OnDestroy, Output, inject } from '@angular/core';
import { ChatFile, ChatService } from '../core/chat.service';

export type MediaKind = 'image' | 'video' | 'audio' | 'file';
const EXT: Record<string, string> = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', gif: 'image/gif', webp: 'image/webp', bmp: 'image/bmp', svg: 'image/svg+xml', mp4: 'video/mp4', webm: 'video/webm', mp3: 'audio/mpeg', wav: 'audio/wav', ogg: 'audio/ogg', m4a: 'audio/mp4' };
export const mimeOf = (f: { name: string; type?: string }) => f.type || EXT[f.name.split('.').pop()?.toLowerCase() ?? ''] || '';
export const kindOf = (f: { name: string; type?: string }): MediaKind => { const k = mimeOf(f).split('/')[0]; return k === 'image' || k === 'video' || k === 'audio' ? k : 'file'; };

/** Shows a photo, video or sound saved in this browser. */
@Component({ selector: 'app-chat-media', standalone: true, imports: [CommonModule], template: `
  <span *ngIf="state !== 'ready' && kind !== 'audio'" class="grid place-items-center rounded-lg bg-ink/10 p-4 text-center text-xs text-ink/70" [ngClass]="box">{{ text }}</span>
  <ng-container *ngIf="state === 'ready'">
    <button *ngIf="kind === 'image' && !big" type="button" (click)="view.emit()" class="block" [attr.aria-label]="'Open photo ' + file.name"><img [src]="url" [alt]="file.name" (error)="state = 'bad'" class="rounded-lg object-cover" [ngClass]="box" /></button>
    <img *ngIf="kind === 'image' && big" [src]="url" [alt]="file.name" (error)="state = 'bad'" class="max-h-[78dvh] max-w-full rounded-lg object-contain" />
    <button *ngIf="kind === 'video' && small" type="button" (click)="view.emit()" class="block" [attr.aria-label]="'Open video ' + file.name"><video [src]="url" preload="metadata" class="pointer-events-none rounded-lg bg-black object-cover" [ngClass]="box"></video></button>
    <video *ngIf="kind === 'video' && !small" [src]="url" controls preload="metadata" (error)="state = 'bad'" class="rounded-lg bg-black" [ngClass]="big ? 'max-h-[78dvh] max-w-full' : box"></video>
  </ng-container>
  <audio *ngIf="kind === 'audio' && state === 'ready'" [src]="url" controls preload="metadata" class="h-11 w-60 max-w-full" [attr.aria-label]="file.name"></audio>
  <span *ngIf="kind === 'audio' && state !== 'ready'" class="block w-60 max-w-full py-3 text-xs text-ink/70">{{ text }}</span>` })
export class ChatMediaComponent implements OnChanges, OnDestroy {
  private chat = inject(ChatService);
  @Input() file!: ChatFile; @Input() big = false; @Input() small = false; @Output() view = new EventEmitter<void>();
  url = ''; kind: MediaKind = 'file'; state: 'wait' | 'ready' | 'none' | 'bad' = 'wait'; private shown = ''; private dead = false;
  get box() { return this.small ? 'h-20 w-full' : 'h-60 w-64 max-w-full'; }
  get text() { return { wait: 'Loading...', ready: '', none: 'This file is not stored in this browser.', bad: 'This file cannot be shown here. Use Download.' }[this.state]; }
  async ngOnChanges() {
    if (this.shown === this.file.id) return; // chats refresh often; the same file is not loaded again
    this.free(); const id = this.shown = this.file.id; this.kind = kindOf(this.file); this.state = 'wait';
    const blob = await this.chat.loadFile(id).catch(() => undefined); if (this.dead || this.shown !== id) return;
    if (!blob) { this.state = 'none'; return; }
    this.url = URL.createObjectURL(blob.type ? blob : blob.slice(0, blob.size, mimeOf(this.file))); this.state = 'ready';
  }
  private free() { if (this.url) URL.revokeObjectURL(this.url); this.url = ''; }
  ngOnDestroy() { this.dead = true; this.free(); }
}
