import { Component, inject } from '@angular/core';
import { ThemeService } from './core/theme.service';
@Component({ selector: 'app-root', templateUrl: './app.component.html' })
export class AppComponent { private theme = inject(ThemeService); }
