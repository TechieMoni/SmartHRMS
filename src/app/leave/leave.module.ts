import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LeaveComponent } from './leave.component';
import { LeaveRoutingModule } from './leave-routing.module';
@NgModule({ declarations: [LeaveComponent], imports: [CommonModule, FormsModule, LeaveRoutingModule] })
export class LeaveModule {}
