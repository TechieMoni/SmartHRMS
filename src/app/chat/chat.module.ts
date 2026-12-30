import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChatComponent } from './chat.component';
import { MentionComponent } from '../core/mention.component';
import { ChatMediaComponent } from './chat-media.component';
import { ChatRoutingModule } from './chat-routing.module';

@NgModule({ declarations: [ChatComponent], imports: [CommonModule, FormsModule, ChatRoutingModule, MentionComponent, ChatMediaComponent] })
export class ChatModule {}
