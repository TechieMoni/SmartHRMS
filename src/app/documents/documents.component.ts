import { ActivatedRoute } from '@angular/router';
import { Component, inject } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ActivityService } from '../core/activity.service';
import { AuthService } from '../core/auth.service';
import { ToastService } from '../core/toast.service';
import { WorkplaceApi, DocFile } from '../core/workplace.service';

@Component({ selector: 'app-documents', templateUrl: './documents.component.html' })
export class DocumentsComponent {
  private api = inject(WorkplaceApi); private auth = inject(AuthService); private toast = inject(ToastService); private san = inject(DomSanitizer);
  folder = 'All'; folders = ['All', 'Personal', 'Company policies', 'Contracts']; search = ''; sort = 'Newest'; view: 'grid' | 'list' = 'grid'; selectedFolder = 'Personal';
  selectedFile: DocFile | null = null; previewOpen = false; uploadError = ''; uploadSuccess = '';
  previewKind: 'image' | 'pdf' | 'text' | 'none' = 'none'; previewSrc?: SafeResourceUrl; previewText = ''; previewBusy = false; private url = '';
  get files() { return this.api.docs; }
  constructor() { void this.api.loadDocs(); }
  get list(): DocFile[] {
    const term = this.search.trim().toLowerCase();
    return this.files.filter(f => (this.folder === 'All' || f.folder === this.folder) && (!term || (f.name + f.folder + f.type).toLowerCase().includes(term)))
      .sort((a, b) => this.sort === 'Name' ? a.name.localeCompare(b.name) : this.sort === 'Largest' ? b.bytes - a.bytes : this.sort === 'Oldest' ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date));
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
    try { await this.api.upload(file, folder); this.uploadSuccess = `${file.name} uploaded successfully.`; this.toast.ok(this.uploadSuccess); }
    catch (e: any) { return fail(e.message); }
    input.value = '';
  }
  async open(file: DocFile) {
    this.selectedFile = file; this.previewOpen = true; this.previewBusy = true; this.previewKind = 'none'; this.previewText = '';
    if (this.url) URL.revokeObjectURL(this.url);
    try {
      const blob = await this.api.blob(file.id, true);
      const ext = file.type.toLowerCase();
      if (file.mime.startsWith('image/')) this.previewKind = 'image';
      else if (file.mime === 'application/pdf' || ext === 'pdf') this.previewKind = 'pdf';
      else if (file.mime.startsWith('text/') || ['txt', 'csv', 'json', 'md', 'log'].includes(ext)) { this.previewKind = 'text'; this.previewText = (await blob.slice(0, 200000).text()); }
      if (this.previewKind === 'image' || this.previewKind === 'pdf') { this.url = URL.createObjectURL(blob.type ? blob : new Blob([blob], { type: file.mime })); this.previewSrc = this.san.bypassSecurityTrustResourceUrl(this.url); }
    } catch { this.previewKind = 'none'; }
    this.previewBusy = false;
  }
  closePreview() { this.previewOpen = false; this.selectedFile = null; if (this.url) { URL.revokeObjectURL(this.url); this.url = ''; } }
  async toggleStar(f: DocFile) { await this.api.star(f.id); }
  async download(f: DocFile) {
    try {
      const blob = await this.api.blob(f.id);
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = f.name; a.click(); URL.revokeObjectURL(a.href);
    } catch { this.toast.err('This file could not be downloaded.'); }
  }
  async deleteFile(f: DocFile) {
    if (!(f.ownerId === this.auth.currentUser?.id && f.folder !== 'Company policies' || this.auth.can('employees.manage'))) { this.toast.err('You cannot delete this file.'); return; }
    if (!window.confirm(`Delete ${f.name}?`)) return;
    await this.api.remove(f.id); this.toast.ok('File deleted.'); this.closePreview();
  }
  extensionTone(t: string) { return t === 'PDF' ? 'bg-rose/15 text-rose' : ['JPG', 'JPEG', 'PNG'].includes(t) ? 'bg-mint/20 text-ink' : ['DOC', 'DOCX'].includes(t) ? 'bg-brand-soft text-brand' : 'bg-sun/30 text-ink'; }
}
