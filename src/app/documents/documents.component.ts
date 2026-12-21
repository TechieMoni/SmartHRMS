import { Component } from '@angular/core';

interface DocumentFile {
  id: number;
  name: string;
  folder: string;
  size: string;
  bytes: number;
  date: string;
  type: string;
  starred: boolean;
  previewUrl?: string;
}

@Component({ selector: 'app-documents', templateUrl: './documents.component.html' })
export class DocumentsComponent {
  folder = 'All';
  folders = ['All', 'Personal', 'Company policies', 'Payslips', 'Contracts'];
  search = '';
  sort = 'Newest';
  view: 'grid' | 'list' = 'grid';
  selectedFolder = 'Personal';
  selectedFile: DocumentFile | null = null;
  previewOpen = false;
  uploadError = '';
  uploadSuccess = '';

  files: DocumentFile[] = [
    { id: 1, name: 'Offer letter.pdf', folder: 'Contracts', size: '180 KB', bytes: 180000, date: '3 Jan 2026', type: 'PDF', starred: true },
    { id: 2, name: 'Leave policy 2026.pdf', folder: 'Company policies', size: '95 KB', bytes: 95000, date: '1 Jan 2026', type: 'PDF', starred: false },
    { id: 3, name: 'Aadhaar.jpg', folder: 'Personal', size: '420 KB', bytes: 420000, date: '4 Jan 2026', type: 'JPG', starred: false },
    { id: 4, name: 'Payslip Nov 2026.pdf', folder: 'Payslips', size: '60 KB', bytes: 60000, date: '1 Dec 2026', type: 'PDF', starred: true }
  ];

  get list(): DocumentFile[] {
    const term = this.search.trim().toLowerCase();
    const filtered = this.files.filter(file =>
      (this.folder === 'All' || file.folder === this.folder) &&
      (!term || file.name.toLowerCase().includes(term) || file.folder.toLowerCase().includes(term) || file.type.toLowerCase().includes(term))
    );

    return [...filtered].sort((a, b) => {
      if (this.sort === 'Name') return a.name.localeCompare(b.name);
      if (this.sort === 'Largest') return b.bytes - a.bytes;
      if (this.sort === 'Oldest') return a.id - b.id;
      return b.id - a.id;
    });
  }

  get totalSize(): string {
    const mb = this.files.reduce((total, file) => total + file.bytes, 0) / 1024 / 1024;
    return mb >= 1 ? `${mb.toFixed(1)} MB` : `${Math.round(this.files.reduce((total, file) => total + file.bytes, 0) / 1024)} KB`;
  }

  upload(event: Event): void {
    this.uploadError = '';
    this.uploadSuccess = '';
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    if (file.size > 25 * 1024 * 1024) {
      this.uploadError = 'The file exceeds the 25 MB upload limit.';
      input.value = '';
      return;
    }

    const extension = file.name.split('.').pop()?.toUpperCase() || 'FILE';
    const folder = this.folder === 'All' ? this.selectedFolder : this.folder;
    const documentFile: DocumentFile = {
      id: Date.now(),
      name: file.name,
      folder,
      size: file.size >= 1024 * 1024
        ? `${(file.size / 1024 / 1024).toFixed(1)} MB`
        : `${Math.max(1, Math.round(file.size / 1024))} KB`,
      bytes: file.size,
      date: 'Today',
      type: extension,
      starred: false,
      previewUrl: URL.createObjectURL(file)
    };

    this.files.unshift(documentFile);
    this.uploadSuccess = `${file.name} uploaded successfully.`;
    input.value = '';
  }

  open(file: DocumentFile): void {
    this.selectedFile = file;
    this.previewOpen = true;
  }

  closePreview(): void {
    this.previewOpen = false;
    this.selectedFile = null;
  }

  toggleStar(file: DocumentFile): void { file.starred = !file.starred; }

  download(file: DocumentFile): void {
    if (file.previewUrl) {
      const link = document.createElement('a');
      link.href = file.previewUrl;
      link.download = file.name;
      link.click();
      return;
    }

    const blob = new Blob([`Smart HRMS document preview\n${file.name}`], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${file.name}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  }

  deleteFile(file: DocumentFile): void {
    if (!window.confirm(`Delete ${file.name}?`)) return;
    this.files = this.files.filter(item => item.id !== file.id);
    if (this.selectedFile?.id === file.id) this.closePreview();
  }

  extensionTone(type: string): string {
    if (type === 'PDF') return 'bg-rose/15 text-rose';
    if (type === 'JPG' || type === 'JPEG' || type === 'PNG') return 'bg-mint/20 text-ink';
    if (type === 'DOC' || type === 'DOCX') return 'bg-brand-soft text-brand';
    return 'bg-sun/30 text-ink';
  }
}
