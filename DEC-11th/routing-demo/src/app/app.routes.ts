import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Employees } from './employees/employees';
import { EmploymentDetails } from './employment-details/employment-details';
import { About } from './about/about';
import {NotFound} from './notfound/notfound';
import { Product } from './product/product';
import { ProductDetails } from './product-details/product-details';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'employees', component: Employees},
    {path : 'employees/:id', component : EmploymentDetails},
    { path: 'about', component: About },
    {path : 'product', component : Product},
    {path : 'product-details', component : ProductDetails},
    {path : 'product/:id', component : ProductDetails},
    {path : 'product/:id/:name', component : ProductDetails},
    {path : '**', component : NotFound }
];
