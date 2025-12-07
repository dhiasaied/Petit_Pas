import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ParentsComponent } from './pages/parents/parents.component';
import { EnfantsComponent } from './pages/enfants/enfants.component';
import { AvsComponent } from './pages/avs/avs.component';
import { RessourcesComponent } from './pages/ressources/ressources.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { ForgetPasswordComponent } from './pages/forget-password/forget-password.component';
import { PlanningComponent } from './pages/planning/planning.component';
import { SuiviComponent } from './pages/suivi/suivi.component';

const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'parents', component: ParentsComponent },
  { path: 'enfants', component: EnfantsComponent },
  { path: 'avs', component: AvsComponent },
  { path: 'ressources', component: RessourcesComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'forget-password', component: ForgetPasswordComponent },
  { path: 'planning', component: PlanningComponent },
  { path: 'suivi', component: SuiviComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
