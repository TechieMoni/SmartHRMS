import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HelpdeskComponent } from './helpdesk.component';
import { HelpdeskRoutingModule } from './helpdesk-routing.module';
@NgModule({ declarations: [HelpdeskComponent], imports: [CommonModule, FormsModule, HelpdeskRoutingModule] })
export class HelpdeskModule {}
