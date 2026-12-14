import { Routes } from '@angular/router';
import {Home} from './home/home';
import {Products} from './products/products';
import {Contact} from './contact/contact';
import {About} from './about/about';
import {ProductDetails} from './product-details/product-details';
import {Cart} from './cart/cart';

export const routes: Routes = [
    {path : 'home', component : Home},
    {path : 'products', component : Products},
    {path : 'contact', component : Contact},
    {path : 'about', component : About},
    {path : 'products/:id', component : ProductDetails},
    {path : 'cart', component : Cart}
];
