// import { Routes } from '@angular/router';
// import { Home } from './home/home';
// import { Payroll } from './payroll/payroll';
// import { Reports } from './reports/reports';

// export const routes: Routes = [

//   { path: '', component: Home },

//   { path: 'payroll', component: Payroll },

//   { path: 'reports', component: Reports }

// ];


import { Routes } from '@angular/router';
import { Home } from './home/home';
import { authGuard } from './auth-guard';
import {reportsResolver} from './reports-resolver';


export const routes: Routes = [

  { path: '', component: Home },
  {path: 'login', loadComponent: () => import('./login/login').then(m => m.Login)},

  {
    path: 'payroll',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./payroll/payroll').then(m => m.Payroll)
  },

  {
    path: 'reports',
    loadComponent: () =>
      import('./report/report').then(m => m.Report),
    resolve: {
      reportData: reportsResolver
    }
  }
];