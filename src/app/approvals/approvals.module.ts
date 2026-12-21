import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApprovalsComponent } from './approvals.component';
import { ApprovalsRoutingModule } from './approvals-routing.module';
@NgModule({ declarations: [ApprovalsComponent], imports: [CommonModule, FormsModule, ApprovalsRoutingModule] })
export class ApprovalsModule {}
