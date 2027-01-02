import { CommonModule } from '@angular/common';
import { Component, ElementRef, HostListener, Input, inject } from '@angular/core';

export interface Person { id: string; name: string; info: string; }
export interface TextPart { text: string; ids?: string[]; }

/** Splits text into plain parts and "@Full Name" parts. Longer names win, so "@Ravi Kumar" is never read as "@Ravi". */
export function splitMentions(text: string, people: Person[]): TextPart[] {
  const names = [...new Set(people.map(p => p.name))].filter(Boolean).sort((a, b) => b.length - a.length).map(n => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  if (!names.length || !text.includes('@')) return [{ text }];
  return text.split(new RegExp(`(?<![\\p{L}\\p{N}])(@(?:${names.join('|')}))(?![\\p{L}\\p{N}])`, 'u')).filter(Boolean)
    .map(t => { const ids = t[0] === '@' ? people.filter(p => p.name === t.slice(1)).map(p => p.id) : []; return ids.length ? { text: t, ids } : { text: t }; });
}
export const mentionedIds = (text: string, people: Person[]) => [...new Set(splitMentions(text, people).flatMap(p => p.ids ?? []))];

/** Wrap a text box in this to choose a colleague by typing @. Works with the mouse, or arrow keys and Enter. */
@Component({ selector: 'app-mention', standalone: true, imports: [CommonModule], host: { class: 'relative block min-w-0' }, template: `
  <ng-content></ng-content>
  <ul *ngIf="matches.length" role="listbox" aria-label="Choose an employee" [ngClass]="up ? 'bottom-full mb-3' : 'top-full mt-1'" class="absolute left-0 z-30 max-h-64 w-full max-w-sm overflow-y-auto rounded-2xl border border-ink/15 bg-white p-1.5 shadow-2xl">
    <li *ngFor="let p of matches; let i = index" role="option" [attr.aria-selected]="i === active" (mousedown)="$event.preventDefault()" (click)="choose(p)" (mousemove)="active = i" class="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2" [ngClass]="i === active ? 'bg-brand-soft' : ''">
      <span class="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-brand text-xs font-extrabold text-white">{{ p.name[0] }}</span><span class="min-w-0"><b class="block truncate text-sm">{{ p.name }}</b><span class="block truncate text-xs text-ink/70">{{ p.info }}</span></span></li>
  </ul>` })
export class MentionComponent {
  private host = inject<ElementRef<HTMLElement>>(ElementRef);
  @Input() people: Person[] = []; /** Opens the list above the box. */ @Input() up = false;
  matches: Person[] = []; active = 0; private from = 0;
  private get box() { return this.host.nativeElement.querySelector<HTMLInputElement | HTMLTextAreaElement>('input, textarea')!; }

  @HostListener('input') @HostListener('click') update() {
    const el = this.box, before = el.value.slice(0, el.selectionStart ?? 0), m = /(?:^|[\s(])@([^@\n]{0,60})$/.exec(before);
    const q = m?.[1].toLowerCase() ?? ''; this.active = 0; this.from = before.length - q.length - 1;
    this.matches = m ? this.people.filter(p => p.name.toLowerCase().includes(q)).sort((a, b) => +b.name.toLowerCase().startsWith(q) - +a.name.toLowerCase().startsWith(q)) : [];
  }
  @HostListener('focusout') close() { this.matches = []; }
  @HostListener('keydown', ['$event']) key(e: KeyboardEvent) {
    if (!this.matches.length || e.isComposing) return;
    const n = this.matches.length;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { this.active = (this.active + (e.key === 'ArrowDown' ? 1 : n - 1)) % n; setTimeout(() => this.host.nativeElement.querySelector('[aria-selected=true]')?.scrollIntoView({ block: 'nearest' })); }
    else if (e.key === 'Enter' || e.key === 'Tab') this.choose(this.matches[this.active]);
    else if (e.key === 'Escape') this.close(); else return;
    e.preventDefault(); e.stopPropagation();
  }
  choose(p: Person) {
    const el = this.box, end = el.selectionStart ?? el.value.length, start = el.value.slice(0, this.from) + `@${p.name} `, next = start + el.value.slice(end).replace(/^ /, '');
    this.close(); if (el.maxLength > 0 && next.length > el.maxLength) return;
    el.value = next; el.setSelectionRange(start.length, start.length); el.dispatchEvent(new Event('input', { bubbles: true })); this.close(); el.focus();
  }
}
