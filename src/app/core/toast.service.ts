import { Injectable } from '@angular/core';

export interface Toast { id: number; text: string; kind: 'ok' | 'err'; }

@Injectable({ providedIn: 'root' })
export class ToastService {
  items: Toast[] = []; private n = 0;
  ok(text: string) { this.push(text, 'ok'); }
  err(text: string) { this.push(text, 'err'); }
  dismiss(id: number) { this.items = this.items.filter(t => t.id !== id); }
  private push(text: string, kind: Toast['kind']) {
    const id = ++this.n; this.items = [...this.items, { id, text, kind }];
    setTimeout(() => this.dismiss(id), kind === 'err' ? 6000 : 4000);
  }
}
