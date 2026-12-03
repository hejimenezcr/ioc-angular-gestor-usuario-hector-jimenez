import { Routes } from '@angular/router';

/**
 * [EAC4 - Exercici 4] Rutes filles de la secció d'administració.
 * Es carreguen sota demanda mitjançant loadChildren a app.routes.ts
 * per reduir el bundle inicial de l'aplicació.
 */
export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    redirectTo: 'gestio',
    pathMatch: 'full'
  },
  {
    path: 'gestio',
    loadComponent: () =>
      import('./admin-gestio/admin-gestio.component').then(m => m.AdminGestioComponent),
    data: { breadcrumb: 'Panell de gestió' }
  },
  {
    path: 'nou',
    loadComponent: () =>
      import('./admin-nou-usuari/admin-nou-usuari.component').then(m => m.AdminNouUsuariComponent),
    data: { breadcrumb: 'Nou usuari' }
  }
];