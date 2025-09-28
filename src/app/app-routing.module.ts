import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProjectComponent } from './features/project/project.component';
import { UserComponent } from './features/user/user.component';
import { ClientComponent } from './features/client/client.component';
import { SprintComponent } from './features/sprint/sprint.component';
import { IssueComponent } from './features/issue/issue.component';
import { LoginComponent } from './features/auth/login.component';
import { LandingPageComponent } from './landing-page/landing-page.component';

const routes: Routes = [
    { path: '', component: LandingPageComponent },      // Home route
  { path: 'login', component: LoginComponent },
  {path: "user", component: UserComponent},
  {path: "client", component: ClientComponent},
  {path: "sprint", component: SprintComponent},
  {path: "issue", component: IssueComponent},
  {path: "project", component: ProjectComponent},
  {path: "", pathMatch: "full" ,component: ProjectComponent}

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
