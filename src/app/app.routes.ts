import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () =>
      import('./features/home-component/home-component').then((comp) => comp.HomeComponent),
  },
  {
    path: '**',
    redirectTo: 'home'
  }
];
