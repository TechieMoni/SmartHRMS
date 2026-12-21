import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmployeesComponent } from './employees.component';
import { EmployeesRoutingModule } from './employees-routing.module';
@NgModule({ declarations: [EmployeesComponent], imports: [CommonModule, FormsModule, EmployeesRoutingModule] })
export class EmployeesModule {}
