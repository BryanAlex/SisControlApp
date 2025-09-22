import { provideRouter, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { RecordsComponent } from './pages/records/records.component';
import { LoginComponent } from './pages/login/login.component';
import { authGuard } from './guards/auth.guard';
import { RegisterComponent } from './pages/register/register.component';

export const routes: Routes = [
 {
    path: '',
    redirectTo: 'records', pathMatch: 'full' 
 },
 {
    path: 'login',
    component: LoginComponent
 },
 {
    path: 'register',
    component: RegisterComponent, canActivate: [authGuard]
 },
 {
    path: 'records',
    component: RecordsComponent, canActivate: [authGuard]
 },

];

export const appRouter = provideRouter(routes);
