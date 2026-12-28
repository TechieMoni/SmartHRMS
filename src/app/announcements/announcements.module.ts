import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MentionComponent } from '../core/mention.component';
import { AnnouncementsComponent } from './announcements.component';
import { AnnouncementsRoutingModule } from './announcements-routing.module';
@NgModule({ declarations: [AnnouncementsComponent], imports: [MentionComponent, CommonModule, FormsModule, AnnouncementsRoutingModule] })
export class AnnouncementsModule {}
