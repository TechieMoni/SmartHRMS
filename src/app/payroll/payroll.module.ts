import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PayrollComponent } from './payroll.component';
import { PayrollRoutingModule } from './payroll-routing.module';
@NgModule({ declarations: [PayrollComponent], imports: [CommonModule, FormsModule, PayrollRoutingModule] })
export class PayrollModule {}
