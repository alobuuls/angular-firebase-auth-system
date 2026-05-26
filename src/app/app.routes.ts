import { Routes } from '@angular/router';

// Guards
import { GuestGuard } from './guards/guest.guard';
import { AuthGuard } from './guards/auth.guard';

// Components
import { DashboardComponent } from './dashboard/dashboard.component';
import { RegisterComponent } from './auth/register/register.component';
import { LoginComponent } from './auth/login/login.component';

export const routes: Routes = [
  {
    path: 'dashboard',
    canActivate:[AuthGuard],
    component: DashboardComponent
  },
  {
    path: 'register',
    canActivate:[GuestGuard],
    component: RegisterComponent
  },
  {
    path: 'login',
    canActivate:[GuestGuard],
    component: LoginComponent
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: 'login'
  }
]
