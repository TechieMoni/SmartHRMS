import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MeetingsComponent } from './meetings.component';
import { MeetingsRoutingModule } from './meetings-routing.module';
@NgModule({ declarations: [MeetingsComponent], imports: [CommonModule, FormsModule, MeetingsRoutingModule] })
export class MeetingsModule {}
