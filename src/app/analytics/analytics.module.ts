import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AnalyticsComponent } from './analytics.component';
import { ChartCardComponent } from './chart-card.component';
import { AnalyticsRoutingModule } from './analytics-routing.module';
@NgModule({ declarations: [AnalyticsComponent], imports: [ChartCardComponent, CommonModule, FormsModule, AnalyticsRoutingModule] })
export class AnalyticsModule {}
