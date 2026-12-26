import { Injectable, Injector, inject } from '@angular/core';
import { ApiService } from './api.service';
import { AuthService } from './auth.service';
import { TenantService } from './tenant.service';

export interface AnnouncementPost { id: string; by: string; kind: string; text: string; likes: number; liked: boolean; pinned: boolean; time: string; }
export interface DocFile { id: string; name: string; folder: string; size: string; bytes: number; date: string; type: string; starred: boolean; owner: string; mime: string; ownerId: string; }

@Injectable({ providedIn: 'root' })
export class WorkplaceApi {
  private api = inject(ApiService);
  private injector = inject(Injector);
  private tenant = inject(TenantService);
  private get auth() { return this.injector.get(AuthService); }
  posts: AnnouncementPost[] = [];
  docs: DocFile[] = [];

  async hydrate() {
    await Promise.all([this.loadPosts(), this.loadDocs()]);
  }

  async loadPosts() {
    const rows = await this.api.get<any[]>('/announcements').catch(() => []);
    this.posts = (rows ?? []).map(p => ({
      id: p.id, by: this.tenant.user(p.authorId)?.name ?? '', kind: p.kind || 'Announcement',
      text: p.body || p.title, likes: p.likes ?? 0, liked: !!p.liked, pinned: !!p.pinned,
      time: p.at ? new Date(p.at).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }) : ''
    }));
  }

  async publish(kind: string, text: string) {
    await this.api.post('/announcements', { kind, body: text, title: text.slice(0, 80) });
    await this.loadPosts();
  }
  async like(id: string) { await this.api.post(`/announcements/${id}/like`); await this.loadPosts(); }
  async pin(id: string) { await this.api.post(`/announcements/${id}/pin`); await this.loadPosts(); }

  async loadDocs() {
    const rows = await this.api.get<any[]>('/documents').catch(() => []);
    this.docs = (rows ?? []).map(d => this.mapDoc(d));
  }

  async upload(file: File, folder: string) {
    await this.api.upload('/documents', file, folder);
    await this.loadDocs();
  }
  async star(id: string) { await this.api.post(`/documents/${id}/star`); await this.loadDocs(); }
  async remove(id: string) { await this.api.delete(`/documents/${id}`); await this.loadDocs(); }
  blob(id: string, preview = false) { return this.api.blob(`/documents/${id}/${preview ? 'preview' : 'download'}`); }

  private mapDoc(d: any): DocFile {
    const bytes = d.sizeBytes ?? 0;
    const ext = (d.name?.split('.').pop() || 'FILE').toUpperCase();
    return {
      id: d.id, name: d.name, folder: d.folder, bytes, type: ext, starred: !!d.starred, mime: d.contentType || '',
      owner: this.tenant.user(d.ownerId)?.name ?? '', ownerId: d.ownerId,
      size: bytes >= 1048576 ? `${(bytes / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`,
      date: d.at ? new Date(d.at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : ''
    };
  }
}
