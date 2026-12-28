import { ActivatedRoute } from '@angular/router';
import { Component, inject } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ActivityService } from '../core/activity.service';
import { AuthService } from '../core/auth.service';
import { CompanyStore } from '../core/company-store';
import { TenantService } from '../core/tenant.service';
import { ToastService } from '../core/toast.service';

interface Meta { id: string; name: string; folder: string; bytes: number; type: string; mime: string; at: number; ownerId: string; starredBy: string[]; }
interface DocumentFile { id: string; name: string; folder: string; size: string; bytes: number; date: string; type: string; starred: boolean; owner: string; }

const db = () => new Promise<IDBDatabase>((ok, no) => { const r = indexedDB.open('smart_hrms_files', 1); r.onupgradeneeded = () => r.result.createObjectStore('f'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const tx = async <T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>) => { const d = await db(); return new Promise<T>((ok, no) => { const r = fn(d.transaction('f', mode).objectStore('f')); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }); };

@Component({ selector: 'app-documents', templateUrl: './documents.component.html' })
export class DocumentsComponent {
  private store = inject(CompanyStore); private auth = inject(AuthService); private tenant = inject(TenantService); private toast = inject(ToastService); private san = inject(DomSanitizer); private feed = inject(ActivityService);
  folder = 'All'; folders = ['All', 'Personal', 'Company policies', 'Contracts']; search = inject(ActivatedRoute).snapshot.queryParamMap.get('q') ?? ''; sort = 'Newest'; view: 'grid' | 'list' = 'grid'; selectedFolder = 'Personal';
  selectedFile: DocumentFile | null = null; previewOpen = false; uploadError = ''; uploadSuccess = '';
  previewKind: 'image' | 'pdf' | 'text' | 'none' = 'none'; previewSrc?: SafeResourceUrl; previewText = ''; previewBusy = false; private url = '';
  files: DocumentFile[] = [];
  constructor() { this.refresh(); }
  private key(id: string) { return this.auth.companyId + ':' + id; }
  private metas() { return this.store.read<Meta[]>('docs', []); }
  private can(m: Meta) { return m.ownerId === this.auth.currentUser?.id || m.folder === 'Company policies' || this.auth.can('employees.manage'); }
  private refresh() {
    const me = this.auth.currentUser?.id ?? '';
    this.files = this.metas().filter(m => this.can(m)).map(m => ({ id: m.id, name: m.name, folder: m.folder, bytes: m.bytes, type: m.type, starred: m.starredBy.includes(me), owner: this.tenant.user(m.ownerId)?.name ?? '',
      size: m.bytes >= 1048576 ? `${(m.bytes / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(m.bytes / 1024))} KB`, date: new Date(m.at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) }));
  }
  get list(): DocumentFile[] {
    const term = this.search.trim().toLowerCase(), at = (f: DocumentFile) => this.metas().find(m => m.id === f.id)?.at ?? 0;
    return this.files.filter(f => (!this.starredOnly || f.starred) && (this.folder === 'All' || f.folder === this.folder) && (!term || (f.name + f.folder + f.type).toLowerCase().includes(term)))
      .sort((a, b) => this.sort === 'Name' ? a.name.localeCompare(b.name) : this.sort === 'Largest' ? b.bytes - a.bytes : this.sort === 'Oldest' ? at(a) - at(b) : at(b) - at(a));
  }
  starredOnly = false;
  get starredCount() { return this.files.filter(f => f.starred).length; }
  get foldersUsed() { return new Set(this.files.map(f => f.folder)).size; }
  get totalSize() { const b = this.files.reduce((n, f) => n + f.bytes, 0); return b >= 1048576 ? `${(b / 1048576).toFixed(1)} MB` : `${Math.round(b / 1024)} KB`; }

  async upload(event: Event) {
    this.uploadError = this.uploadSuccess = '';
    const input = event.target as HTMLInputElement, file = input.files?.[0];
    if (!file) return;
    const folder = this.folder === 'All' ? this.selectedFolder : this.folder;
    const fail = (m: string) => { this.uploadError = m; this.toast.err(m); input.value = ''; };
    if (this.auth.isSuper) return fail('Super Admin has no company documents. Switch to an employee account.');
    if (file.size > 25 * 1048576) return fail('The file exceeds the 25 MB upload limit.');
    if (file.size === 0) return fail('The file is empty.');
    if (folder === 'Company policies' && !this.auth.can('employees.manage')) return fail('Only HR and admins can add company policies.');
    const id = this.store.id();
    try { await tx('readwrite', s => s.put(file, this.key(id))); } catch { return fail('Could not save the file in this browser.'); }
    this.store.write('docs', [{ id, name: file.name, folder, bytes: file.size, type: file.name.split('.').pop()?.toUpperCase() || 'FILE', mime: file.type, at: Date.now(), ownerId: this.auth.currentUser!.id, starredBy: [] }, ...this.metas()]);
    this.feed.log(this.auth.currentUser!.id, 'profile', 'Document uploaded', `${file.name} in ${folder}`); this.uploadSuccess = `${file.name} uploaded successfully.`; this.toast.ok(this.uploadSuccess); input.value = ''; this.refresh();
  }
  async open(file: DocumentFile) {
    this.selectedFile = file; this.previewOpen = true; this.previewBusy = true; this.previewKind = 'none'; this.previewText = '';
    if (this.url) URL.revokeObjectURL(this.url);
    const m = this.metas().find(x => x.id === file.id), blob = (await tx<Blob | undefined>('readonly', s => s.get(this.key(file.id)))) as Blob | undefined;
    if (m && blob) {
      const ext = m.type.toLowerCase();
      if (m.mime.startsWith('image/')) this.previewKind = 'image';
      else if (m.mime === 'application/pdf' || ext === 'pdf') this.previewKind = 'pdf';
      else if (m.mime.startsWith('text/') || ['txt', 'csv', 'json', 'md', 'log'].includes(ext)) { this.previewKind = 'text'; this.previewText = (await blob.slice(0, 200000).text()); }
      if (this.previewKind === 'image' || this.previewKind === 'pdf') { this.url = URL.createObjectURL(blob.type ? blob : new Blob([blob], { type: m.mime })); this.previewSrc = this.san.bypassSecurityTrustResourceUrl(this.url); }
    }
    this.previewBusy = false;
  }
  closePreview() { this.previewOpen = false; this.selectedFile = null; if (this.url) { URL.revokeObjectURL(this.url); this.url = ''; } }
  toggleStar(f: DocumentFile) {
    const me = this.auth.currentUser!.id, l = this.metas(), m = l.find(x => x.id === f.id);
    if (m) { m.starredBy = m.starredBy.includes(me) ? m.starredBy.filter(x => x !== me) : [...m.starredBy, me]; this.store.write('docs', l); this.refresh(); }
  }
  async download(f: DocumentFile) {
    const blob = (await tx<Blob | undefined>('readonly', s => s.get(this.key(f.id)))) as Blob | undefined;
    if (!blob) { this.toast.err('This file is no longer stored in this browser.'); return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = f.name; a.click(); URL.revokeObjectURL(a.href);
  }
  async deleteFile(f: DocumentFile) {
    const m = this.metas().find(x => x.id === f.id);
    if (!m || !(m.ownerId === this.auth.currentUser?.id && m.folder !== 'Company policies' || this.auth.can('employees.manage'))) { this.toast.err('You cannot delete this file.'); return; }
    if (!window.confirm(`Delete ${f.name}?`)) return;
    await tx('readwrite', s => s.delete(this.key(f.id)));
    this.store.write('docs', this.metas().filter(x => x.id !== f.id)); this.toast.ok('File deleted.'); this.closePreview(); this.refresh();
  }
  extensionTone(t: string) { return t === 'PDF' ? 'bg-rose/15 text-rose' : ['JPG', 'JPEG', 'PNG'].includes(t) ? 'bg-mint/20 text-ink' : ['DOC', 'DOCX'].includes(t) ? 'bg-brand-soft text-brand' : 'bg-sun/30 text-ink'; }
}
