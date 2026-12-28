import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChartCardComponent } from '../analytics/chart-card.component';
import { PayrollComponent } from './payroll.component';
import { PayrollRoutingModule } from './payroll-routing.module';
@NgModule({ declarations: [PayrollComponent], imports: [ChartCardComponent, CommonModule, FormsModule, PayrollRoutingModule] })
export class PayrollModule {}
