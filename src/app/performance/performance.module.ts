import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PerformanceComponent } from './performance.component';
import { PerformanceRoutingModule } from './performance-routing.module';
@NgModule({ declarations: [PerformanceComponent], imports: [CommonModule, FormsModule, PerformanceRoutingModule] })
export class PerformanceModule {}
