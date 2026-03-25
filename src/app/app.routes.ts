import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'boards',
    pathMatch: 'full',
  },
  {
    path: 'boards',
    loadComponent: () =>
      import('./features/boards/pages/board-page/board-page')
        .then(m => m.BoardPageComponent),
  },
];