import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DocumentsComponent } from './documents.component';
import { DocumentsRoutingModule } from './documents-routing.module';
@NgModule({ declarations: [DocumentsComponent], imports: [CommonModule, FormsModule, DocumentsRoutingModule] })
export class DocumentsModule {}
