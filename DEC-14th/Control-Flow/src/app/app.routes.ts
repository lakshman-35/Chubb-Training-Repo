import { Routes } from '@angular/router';
import { Students} from './students/students';
import { Products} from './products/products';
import { Days} from './days/days';
import {City} from './city/city';

export const routes: Routes = [
    { path: 'students', component: Students},
    { path: 'products', component: Products },
    { path: 'days', component: Days},
    { path: 'city', component: City }
];
