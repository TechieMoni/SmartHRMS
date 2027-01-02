import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LayoutComponent } from './layout.component';
import { BrandLogoComponent } from '../core/brand-logo.component';
import { LayoutRoutingModule } from './layout-routing.module';

@NgModule({ declarations: [LayoutComponent], imports: [CommonModule, RouterModule, LayoutRoutingModule, BrandLogoComponent] })
export class LayoutModule {}
