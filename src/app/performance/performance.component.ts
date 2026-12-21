import { Component } from '@angular/core';

@Component({ selector: 'app-performance', templateUrl: './performance.component.html' })
export class PerformanceComponent {
  goals = [{ t: 'Ship the leave module', p: 80 }, { t: 'Reduce API response time by 30%', p: 45 }, { t: 'Mentor two juniors', p: 60 }];
  cycle = { name: 'H2 2026 review', due: '31 Dec', stage: 1, stages: ['Self review', 'Manager review', 'Calibration', 'Final'] };
  feedback = ['Strong ownership on payroll fixes.', 'Could share knowledge in more demos.'];
  get avg() { return Math.round(this.goals.reduce((a, g) => a + g.p, 0) / this.goals.length); }
}
