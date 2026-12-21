import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ShiftsComponent } from './shifts.component';
import { ShiftsRoutingModule } from './shifts-routing.module';
@NgModule({ declarations: [ShiftsComponent], imports: [CommonModule, FormsModule, ShiftsRoutingModule] })
export class ShiftsModule {}
