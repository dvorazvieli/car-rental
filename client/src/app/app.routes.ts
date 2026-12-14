import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { CarListComponent } from './components/car-list/car-list';
import { AboutComponent } from './components/about/about';
import { CarDetailsComponent } from './components/car-details/car-details';
import { LoginComponent } from './components/login/login';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' }, 
  { path: 'login', component: LoginComponent },   //התחברות
  { path: 'home', component: HomeComponent },         // דף הבית
  { path: 'cars', component: CarListComponent },       // צי הרכבים
  { path: 'about', component: AboutComponent },       // אודות
  { path: 'car-details/:id', component: CarDetailsComponent },
  { path: '**', redirectTo: 'home' },                // "הגנה" מפני שגיאות הקלדה

  { path: 'cars', component: CarListComponent, canActivate: [authGuard] }
];