import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AttendanceComponent } from './attendance.component';
import { AttendanceInsightsComponent } from './attendance-insights.component';
import { AttendanceRoutingModule } from './attendance-routing.module';
@NgModule({ declarations: [AttendanceComponent], imports: [CommonModule, FormsModule, AttendanceInsightsComponent, AttendanceRoutingModule] })
export class AttendanceModule {}
