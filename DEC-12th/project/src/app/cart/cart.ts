import { Component } from '@angular/core';
import { CartService } from '../cart-service';

@Component({
  selector: 'app-cart',
  imports: [],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart {

  constructor(private cartService: CartService) {}

  get cartItems() {
    return this.cartService.getCartItems();
  }

  removeFromCart(product: any) {
    this.cartService.removeFromCart(product);
  }
  orderTheItem(product: any) {
    this.cartService.orderItem(product);
  }

}