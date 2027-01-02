import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * The Menbo360 HRMS logo. Set its width with a class on the element.
 * It follows the theme. Use `onDark` on surfaces that are dark in both themes, such as the sidebar.
 */
@Component({
  selector: 'app-brand-logo', standalone: true, imports: [CommonModule], host: { class: 'block' },
  template: `
    <img *ngIf="!onDark" src="assets/brand/logo-light.png" alt="Menbo360 HRMS" width="654" height="198" class="h-auto w-full [html.dark_&]:hidden" />
    <img src="assets/brand/logo-dark.png" alt="Menbo360 HRMS" width="654" height="198" class="h-auto w-full" [ngClass]="onDark ? '' : 'hidden [html.dark_&]:block'" />
    <p *ngIf="tagline" class="mt-3 text-sm font-medium" [ngClass]="onDark ? 'text-[#c4b5fd]' : 'text-ink/60'">Complete People Management Platform</p>`
})
export class BrandLogoComponent {
  @Input() onDark = false;
  @Input() tagline = false;
}
