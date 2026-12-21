import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../core/auth.service';

interface Candidate { name: string; job: string; stage: number; }
@Component({ standalone: true, imports: [CommonModule, FormsModule], templateUrl: './recruitment.component.html' })
export class RecruitmentComponent {
  private key = 'smart_hrms_candidates_' + inject(AuthService).companyId;
  stages = ['Applied', 'Interview', 'Offer', 'Hired'];
  list: Candidate[] = JSON.parse(localStorage.getItem(this.key) ?? '[]');
  name = ''; job = '';
  at(stage: number) { return this.list.filter(c => c.stage === stage); }
  add() {
    if (!this.name.trim() || !this.job.trim()) return;
    this.list.push({ name: this.name.trim(), job: this.job.trim(), stage: 0 });
    this.name = this.job = ''; this.save();
  }
  move(c: Candidate) { c.stage++; this.save(); }
  save() { localStorage.setItem(this.key, JSON.stringify(this.list)); }
}
