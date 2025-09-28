import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ProjectComponent } from './features/project/project.component';
import { UserComponent } from './features/user/user.component';
import { ClientComponent } from './features/client/client.component';
import { SprintComponent } from './features/sprint/sprint.component';
import { IssueComponent } from './features/issue/issue.component';
import { SidebarComponent } from './component/navbar/sidebar.component';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from "@angular/common/http";
import { CommonModule } from '@angular/common';
import { LoginComponent } from './features/auth/login.component';
import { LandingPageComponent } from './landing-page/landing-page.component';

@NgModule({
  declarations: [
    AppComponent,
    ProjectComponent,
    UserComponent,
    ClientComponent,
    SprintComponent,
    IssueComponent,
    SidebarComponent,
    LandingPageComponent,
    
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule, 
    ReactiveFormsModule, 
    HttpClientModule,
    CommonModule,
      FormsModule  ,
       LoginComponent
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
