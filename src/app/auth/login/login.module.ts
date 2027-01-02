import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LoginComponent } from './login.component';
import { BrandLogoComponent } from '../../core/brand-logo.component';
import { LoginRoutingModule } from './login-routing.module';

@NgModule({ declarations: [LoginComponent], imports: [CommonModule, FormsModule, ReactiveFormsModule, LoginRoutingModule, BrandLogoComponent] })
export class LoginModule {}
