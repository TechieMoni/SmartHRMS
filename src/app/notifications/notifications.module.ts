import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NotificationsComponent } from './notifications.component';
import { NotificationsRoutingModule } from './notifications-routing.module';
@NgModule({ declarations: [NotificationsComponent], imports: [CommonModule, FormsModule, NotificationsRoutingModule] })
export class NotificationsModule {}
