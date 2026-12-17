import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home').then((m) => m.Home),
    title: 'Samuel de Lima Capusesera · Desenvolvedor Back-End Java',
  },
  {
    path: 'projetos/:slug',
    loadComponent: () => import('./pages/projeto-pagina').then((m) => m.ProjetoPagina),
  },
  { path: '**', redirectTo: '' },
];
