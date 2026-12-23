import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OrganizationComponent } from './organization.component';
import { OrganizationRoutingModule } from './organization-routing.module';

@NgModule({ declarations: [OrganizationComponent], imports: [CommonModule, FormsModule, OrganizationRoutingModule] })
export class OrganizationModule {}
