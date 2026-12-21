import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AnnouncementsComponent } from './announcements.component';
import { AnnouncementsRoutingModule } from './announcements-routing.module';
@NgModule({ declarations: [AnnouncementsComponent], imports: [CommonModule, FormsModule, AnnouncementsRoutingModule] })
export class AnnouncementsModule {}
