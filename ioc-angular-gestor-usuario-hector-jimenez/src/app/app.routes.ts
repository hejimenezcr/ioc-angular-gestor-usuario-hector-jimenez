import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

/**
 * [EAC4 - Exercicis 1, 2, 3 i 4] Mapa principal de rutes standalone.
 * - Rutes públiques: /usuaris, /usuaris/:id, /login
 * - Secció protegida amb guard i càrrega diferida (lazy loading): /admin
 * - Ruta comodí (**): captura URLs inexistents i redirigeix a /usuaris
 */
export const routes: Routes = [
  {
    path: '',
    redirectTo: 'usuaris',
    pathMatch: 'full'
  },
  {
    path: 'usuaris',
    loadComponent: () =>
      import('./pages/cataleg-usuaris/cataleg-usuaris.component').then(m => m.CatalegUsuarisComponent),
    data: { breadcrumb: 'Catàleg d’usuaris' }
  },
  {
    path: 'usuaris/:id',
    loadComponent: () =>
      import('./pages/detall-usuari-page/detall-usuari-page.component').then(m => m.DetallUsuariPageComponent),
    data: { breadcrumb: 'Detall de l’usuari' }
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.component').then(m => m.LoginComponent),
    data: { breadcrumb: 'Iniciar sessió' }
  },
  {
    path: 'admin',
    canActivate: [authGuard],
    loadChildren: () => import('./pages/admin.routes').then(m => m.ADMIN_ROUTES),
    data: { breadcrumb: 'Administració' }
  },
  {
    path: '**',
    redirectTo: 'usuaris'
  }
];