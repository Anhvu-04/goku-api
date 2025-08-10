import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'card',
    loadComponent: () =>import('./pages/card/card.component').then(m => m.CardComponent),
  },
  {
    path: 'detail/:id',
    loadComponent: () =>import('./pages/detail/detail.component').then(m => m.DetailComponent),
  },
];
