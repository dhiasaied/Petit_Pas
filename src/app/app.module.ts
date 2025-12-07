import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';
import { ModalComponent } from './components/modal/modal.component';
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

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    FooterComponent,
    ModalComponent,
    HomeComponent,
    ParentsComponent,
    EnfantsComponent,
    AvsComponent,
    RessourcesComponent,
    LoginComponent,
    RegisterComponent,
    ForgetPasswordComponent,
    PlanningComponent,
    SuiviComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [
    provideClientHydration()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
