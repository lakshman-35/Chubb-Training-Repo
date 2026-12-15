import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { Cart } from '../cart';

@Component({
  selector: 'app-cart',
  imports: [AsyncPipe],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class CartItem {

  cartService = inject(Cart);

  cartCount$ = this.cartService.cartCount$;
 
}