import { ActivatedRoute } from '@angular/router';
import { Component, HostListener, OnDestroy, inject } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ActivityService } from '../core/activity.service';
import { AuthService } from '../core/auth.service';
import { CompanyStore } from '../core/company-store';
import { TenantService } from '../core/tenant.service';
import { ToastService } from '../core/toast.service';
import { tx } from '../core/files-db';

interface Meta { id: string; name: string; folder: string; bytes: number; type: string; mime: string; at: number; ownerId: string; starredBy: string[]; }
interface DocumentFile { id: string; name: string; folder: string; size: string; bytes: number; date: string; type: string; starred: boolean; owner: string; mine: boolean; canDelete: boolean; at: number; }

const RED = 'bg-rose/15 text-[#b3174f] [html.dark_&]:text-[#FF93B2]', GREEN = 'bg-mint/20 text-[#0b6b50] [html.dark_&]:text-[#6fe3c0]', AMBER = 'bg-sun/25 text-[#7a5200] [html.dark_&]:text-[#ffd97a]', PURPLE = 'bg-brand-soft text-brand', GREY = 'bg-ink/5 text-ink/70';
const TONES: Record<string, string> = { PDF: RED, JPG: GREEN, JPEG: GREEN, PNG: GREEN, GIF: GREEN, WEBP: GREEN, SVG: GREEN, DOC: PURPLE, DOCX: PURPLE, XLS: AMBER, XLSX: AMBER, CSV: AMBER };
const VIEW_KEY = 'smart_hrms_docs_view';
const sizeText = (b: number) => b >= 1048576 ? `${(b / 1048576).toFixed(1)} MB` : `${b ? Math.max(1, Math.round(b / 1024)) : 0} KB`;
@Component({ selector: 'app-documents', templateUrl: './documents.component.html' })
export class DocumentsComponent implements OnDestroy {
  private store = inject(CompanyStore); auth = inject(AuthService); private tenant = inject(TenantService); private toast = inject(ToastService); private san = inject(DomSanitizer); private feed = inject(ActivityService);
  folder = 'All'; folders = ['All', 'Personal', 'Company policies', 'Contracts']; search = ''; sort = 'Newest'; view: 'grid' | 'list' = localStorage.getItem(VIEW_KEY) === 'list' ? 'list' : 'grid'; selectedFolder = 'Personal';
  selectedFile: DocumentFile | null = null; previewOpen = false; uploadError = ''; uploadSuccess = '';
  previewKind: 'image' | 'pdf' | 'text' | 'none' | 'missing' = 'none'; previewSrc?: SafeResourceUrl; previewText = ''; previewBusy = false; private url = '';
  files: DocumentFile[] = [];
  uploading = false; dragging = false; deleting: DocumentFile | null = null; counts: Record<string, number> = {};
  private route = inject(ActivatedRoute);
  /** The header search opens this page with ?q=..., also while the page is already open. */
  private sub = this.route.queryParamMap?.subscribe(p => { const q = p.get('q'); if (q) { this.search = q; this.folder = 'All'; this.starredOnly = false; } });
  constructor() { this.search = this.route.snapshot.queryParamMap.get('q') ?? ''; this.refresh(); }
  ngOnDestroy() { this.sub?.unsubscribe(); if (this.url) URL.revokeObjectURL(this.url); }
  @HostListener('window:storage', ['$event']) onStorage(e: StorageEvent) { if (e.key === `smart_hrms_${this.auth.companyId}_docs`) this.refresh(); }
  @HostListener('document:keydown.escape') onEscape() { if (this.deleting) this.deleting = null; else if (this.previewOpen) this.closePreview(); }
  /** Folders this person may add files to. */
  get uploadFolders() { return this.folders.slice(1).filter(f => f !== 'Company policies' || this.auth.can('employees.manage')); }
  pickFolder(f: string) { this.folder = f; if (this.uploadFolders.includes(f)) this.selectedFolder = f; }
  setView(v: 'grid' | 'list') { this.view = v; localStorage.setItem(VIEW_KEY, v); }
  get filtered() { return this.folder !== 'All' || this.starredOnly || !!this.search.trim(); }
  resetFilters() { this.folder = 'All'; this.starredOnly = false; this.search = ''; }
  byId = (_: number, f: DocumentFile) => f.id;
  private key(id: string) { return this.auth.companyId + ':' + id; }
  private metas() { return this.store.read<Meta[]>('docs', []); }
  private can(m: Meta) { return m.ownerId === this.auth.currentUser?.id || m.folder === 'Company policies' || this.auth.can('employees.manage'); }
  private canDelete(m: Meta) { return this.auth.can('employees.manage') || m.ownerId === this.auth.currentUser?.id && m.folder !== 'Company policies'; }
  private refresh() {
    const me = this.auth.currentUser?.id ?? '';
    this.files = this.metas().filter(m => this.can(m)).map(m => ({ id: m.id, name: m.name, folder: m.folder, bytes: m.bytes, type: m.type, starred: m.starredBy.includes(me), owner: this.tenant.user(m.ownerId)?.name ?? '', mine: m.ownerId === me, canDelete: this.canDelete(m), at: m.at,
      size: sizeText(m.bytes), date: new Date(m.at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) }));
    this.counts = Object.fromEntries(this.folders.map(f => [f, this.files.filter(x => f === 'All' || x.folder === f).length]));
  }
  get list(): DocumentFile[] {
    const term = this.search.trim().toLowerCase();
    return this.files.filter(f => (!this.starredOnly || f.starred) && (this.folder === 'All' || f.folder === this.folder) && (!term || (f.name + ' ' + f.folder + ' ' + f.type + ' ' + f.owner).toLowerCase().includes(term)))
      .sort((a, b) => this.sort === 'Name' ? a.name.localeCompare(b.name) : this.sort === 'Largest' ? b.bytes - a.bytes : this.sort === 'Oldest' ? a.at - b.at : b.at - a.at);
  }
  starredOnly = false;
  get starredCount() { return this.files.filter(f => f.starred).length; }
  get foldersUsed() { return new Set(this.files.map(f => f.folder)).size; }
  get totalSize() { return sizeText(this.files.reduce((n, f) => n + f.bytes, 0)); }

  async upload(event: Event) {
    const input = event.target as HTMLInputElement, list = Array.from(input.files ?? []);
    input.value = ''; await this.addFiles(list);
  }
  async drop(e: DragEvent) { e.preventDefault(); this.dragging = false; await this.addFiles(Array.from(e.dataTransfer?.files ?? [])); }
  dragOver(e: DragEvent) { if (this.auth.isSuper || !e.dataTransfer?.types.includes('Files')) return; e.preventDefault(); this.dragging = true; }
  /** Saves the files one by one, so one bad file does not stop the others. */
  async addFiles(list: File[]) {
    if (!list.length || this.uploading) return;
    this.uploadError = this.uploadSuccess = ''; this.uploading = true;
    const folder = this.selectedFolder, saved: string[] = [], errors: string[] = [];
    for (const file of list) { const e = await this.save(file, folder); e ? errors.push(list.length > 1 ? `${file.name}: ${e}` : e) : saved.push(file.name); }
    this.uploading = false;
    if (errors.length) { this.uploadError = errors.join(' '); this.toast.err(errors.length === 1 ? errors[0] : `${errors.length} files were not uploaded.`); }
    if (saved.length) {
      this.uploadSuccess = `${saved.length === 1 ? saved[0] : saved.length + ' files'} uploaded to ${folder}.`; this.toast.ok(this.uploadSuccess);
      this.search = ''; this.starredOnly = false; if (this.folder !== 'All') this.folder = folder; this.refresh();
    }
  }
  /** Returns the reason when the file cannot be saved. */
  private async save(file: File, folder: string): Promise<string | undefined> {
    if (this.auth.isSuper) return 'Super Admin has no company documents. Switch to an employee account.';
    if (file.size > 25 * 1048576) return 'The file exceeds the 25 MB upload limit.';
    if (file.size === 0) return 'The file is empty.';
    if (!this.uploadFolders.includes(folder)) return 'Only HR and admins can add company policies.';
    const id = this.store.id(), ext = file.name.includes('.') ? file.name.split('.').pop()!.toUpperCase() : '';
    try { await tx('readwrite', s => s.put(file, this.key(id))); } catch { return 'Could not save the file in this browser.'; }
    this.store.write('docs', [{ id, name: file.name, folder, bytes: file.size, type: ext || 'FILE', mime: file.type, at: Date.now(), ownerId: this.auth.currentUser!.id, starredBy: [] }, ...this.metas()]);
    this.feed.log(this.auth.currentUser!.id, 'profile', 'Document uploaded', `${file.name} in ${folder}`);
    return undefined;
  }
  private async blob(id: string) { try { return (await tx<Blob | undefined>('readonly', s => s.get(this.key(id)))) as Blob | undefined; } catch { return undefined; } }
  async open(file: DocumentFile) {
    this.selectedFile = file; this.previewOpen = true; this.previewBusy = true; this.previewKind = 'none'; this.previewText = '';
    if (this.url) URL.revokeObjectURL(this.url);
    this.url = '';
    const m = this.metas().find(x => x.id === file.id), blob = await this.blob(file.id);
    if (this.selectedFile !== file) return; // closed, or another file was opened meanwhile
    if (!m || !blob) this.previewKind = 'missing';
    else {
      const ext = m.type.toLowerCase();
      if (m.mime.startsWith('image/')) this.previewKind = 'image';
      else if (m.mime === 'application/pdf' || ext === 'pdf') this.previewKind = 'pdf';
      else if (m.mime.startsWith('text/') || ['txt', 'csv', 'json', 'md', 'log'].includes(ext)) { const text = await blob.slice(0, 200000).text(); if (this.selectedFile !== file) return; this.previewKind = 'text'; this.previewText = text; }
      if (this.previewKind === 'image' || this.previewKind === 'pdf') { this.url = URL.createObjectURL(new Blob([blob], { type: this.previewKind === 'pdf' ? 'application/pdf' : m.mime })); this.previewSrc = this.san.bypassSecurityTrustResourceUrl(this.url); }
    }
    this.previewBusy = false;
  }
  closePreview() { this.previewOpen = false; this.selectedFile = null; if (this.url) { URL.revokeObjectURL(this.url); this.url = ''; } }
  toggleStar(f: DocumentFile) {
    const me = this.auth.currentUser!.id, l = this.metas(), m = l.find(x => x.id === f.id);
    if (m) { m.starredBy = m.starredBy.includes(me) ? m.starredBy.filter(x => x !== me) : [...m.starredBy, me]; this.store.write('docs', l); this.refresh(); }
  }
  async download(f: DocumentFile) {
    const blob = await this.blob(f.id);
    if (!blob) { this.toast.err('This file is no longer stored in this browser.'); return; }
    const a = document.createElement('a'), href = URL.createObjectURL(blob); a.href = href; a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(href), 10000);
  }
  askDelete(f: DocumentFile) { this.closePreview(); this.deleting = f; }
  async deleteFile(f: DocumentFile) {
    this.deleting = null;
    const m = this.metas().find(x => x.id === f.id);
    if (!m || !this.canDelete(m)) { this.toast.err('You cannot delete this file.'); return; }
    try { await tx('readwrite', s => s.delete(this.key(f.id))); } catch { this.toast.err('Could not delete the file in this browser.'); return; }
    this.store.write('docs', this.metas().filter(x => x.id !== f.id)); this.uploadSuccess = ''; this.toast.ok('File deleted.'); this.refresh();
  }
  extensionTone(t: string) { return TONES[t] ?? GREY; }
}
