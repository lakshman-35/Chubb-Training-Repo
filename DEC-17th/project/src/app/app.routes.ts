import { Routes } from '@angular/router';
import {Home} from './home/home';
import {About} from './about/about';
import {Policy} from './policy/policy';
import {NotFound} from './not-found/not-found';
import {PolicyDetails} from './policy-details/policy-details';

export const routes: Routes = [
     {
    path: '', redirectTo: 'home', pathMatch: 'full'},
    { path: 'home', component: Home },
    { path: 'about', component: About },
    { path: 'policy', component: Policy },
    { path: 'policy/:id', component: PolicyDetails },
    { path: '**', component: NotFound },
];
