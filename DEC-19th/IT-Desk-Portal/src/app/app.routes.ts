
import { Routes } from '@angular/router';
import { authGuard } from './auth-guard';
import { roleGuard } from './role-guard';

export const routes: Routes = [

  {
    path: 'home',
    loadComponent: () =>
      import('./home/home').then(m => m.Home)
  },

  {
    path: 'dashboard',
    loadComponent: () =>
      import('./dashboard/dashboard').then(m => m.Dashboard),

    canActivate: [authGuard],

    children: [
      {
        path: 'tickets',
        loadComponent: () =>
          import('./tickets/tickets').then(m => m.Tickets)
      },

      {
        path: 'summary',
        loadComponent: () =>
          import('./summary/summary').then(m => m.Summary),

        canActivate: [authGuard, roleGuard],
        data: { role: 'admin' }
      },

      {
        path: '',
        redirectTo: 'tickets',
        pathMatch: 'full'
      }
    ]
  },

  {
    path: 'admin',
    loadComponent: () =>
      import('./admin/admin').then(m => m.Admin),

    canActivate: [authGuard, roleGuard],
    data: { role: 'admin' }
  },

  {
    path: 'login',
    loadComponent: () =>
      import('./login/login').then(m => m.Login)
  },

  {
    path: 'ticket-details/:id',
    loadComponent: () =>
      import('./ticket-details/ticket-details')
        .then(m => m.TicketDetails)
  },

  {
    path: '',
    redirectTo: '/home',
    pathMatch: 'full'
  }
];
