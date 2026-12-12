import { Routes } from '@angular/router';
import {Product} from './product/product';
import {ProductDetails} from './product-details/product-details';

export const routes: Routes = [

    { path: 'product', component: Product },
    { path: 'product/:id', component: ProductDetails }
    
];
