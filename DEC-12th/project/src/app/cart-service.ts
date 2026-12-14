import { Service, signal } from '@angular/core';

@Service()
export class CartService {
    cartItems = signal<any[]>([]);

  addToCart(product: any) {
    this.cartItems.update(items => [...items, product]);
  }

  getCartItems() {
    return this.cartItems();
  }

   removeFromCart(product: any) {
    this.cartItems.update(items =>
      items.filter(item => item.id !== product.id)
    );
}
  orderItem(product: any) {
    this.removeFromCart(product);
  }
}
