import { BirthdayInputComponent } from '../core/birthday-input.component';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmployeesComponent } from './employees.component';
import { EmployeesRoutingModule } from './employees-routing.module';
@NgModule({ declarations: [EmployeesComponent], imports: [BirthdayInputComponent, CommonModule, FormsModule, EmployeesRoutingModule] })
export class EmployeesModule {}
