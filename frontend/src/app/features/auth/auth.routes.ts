import { Routes } from '@angular/router';
import { LoginForm } from './components/login-form/login-form';
import { RegisterForm } from './components/register-form/register-form';

export const AUTH_ROUTES: Routes = [
  {
    path: 'login',
    component: LoginForm,
  },
  {
    path: 'register',
    component: RegisterForm,
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
];
