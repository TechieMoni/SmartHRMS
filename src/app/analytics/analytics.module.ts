import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AnalyticsComponent } from './analytics.component';
import { AnalyticsRoutingModule } from './analytics-routing.module';
@NgModule({ declarations: [AnalyticsComponent], imports: [CommonModule, FormsModule, AnalyticsRoutingModule] })
export class AnalyticsModule {}
