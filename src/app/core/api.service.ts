import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';

export interface ApiEnvelope<T> { success: boolean; message: string; data: T; errors?: Record<string, string>; }

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  readonly base = environment.apiUrl;

  token(): string {
    try { return JSON.parse(localStorage.getItem('smart_hrms_session') ?? '{}').token ?? ''; } catch { return ''; }
  }

  private headers(extra?: Record<string, string>) {
    const token = this.token();
    return new HttpHeaders({ ...(token ? { Authorization: `Bearer ${token}` } : {}), ...(extra ?? {}) });
  }

  async get<T>(path: string): Promise<T> {
    return this.unwrap(await firstValueFrom(this.http.get<ApiEnvelope<T>>(this.base + path, { headers: this.headers() })));
  }
  async post<T>(path: string, body: unknown = {}): Promise<T> {
    return this.unwrap(await firstValueFrom(this.http.post<ApiEnvelope<T>>(this.base + path, body, { headers: this.headers() })));
  }
  async put<T>(path: string, body: unknown = {}): Promise<T> {
    return this.unwrap(await firstValueFrom(this.http.put<ApiEnvelope<T>>(this.base + path, body, { headers: this.headers() })));
  }
  async patch<T>(path: string, body: unknown = {}): Promise<T> {
    return this.unwrap(await firstValueFrom(this.http.patch<ApiEnvelope<T>>(this.base + path, body, { headers: this.headers() })));
  }
  async delete<T>(path: string): Promise<T> {
    return this.unwrap(await firstValueFrom(this.http.delete<ApiEnvelope<T>>(this.base + path, { headers: this.headers() })));
  }
  async upload<T>(path: string, file: File, folder?: string): Promise<T> {
    const data = new FormData();
    data.append('file', file);
    if (folder) data.append('folder', folder);
    return this.unwrap(await firstValueFrom(this.http.post<ApiEnvelope<T>>(this.base + path, data, { headers: this.headers() })));
  }
  async blob(path: string): Promise<Blob> {
    return firstValueFrom(this.http.get(this.base + path, { headers: this.headers(), responseType: 'blob' }));
  }
  fileUrl(path: string) { return this.base + path; }

  message(err: unknown): string {
    if (err instanceof HttpErrorResponse) return err.error?.message || err.message || 'Request failed.';
    if (err instanceof Error) return err.message;
    return 'Request failed.';
  }

  private unwrap<T>(res: ApiEnvelope<T>): T {
    if (!res?.success) throw new Error(res?.message || 'Request failed.');
    return res.data;
  }
}
