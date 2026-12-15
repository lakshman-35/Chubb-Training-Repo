import { Component, inject } from '@angular/core';
import { Cart} from '../cart';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './product.html',
  styleUrl: './product.css'
})
export class Products {

  cart = inject(Cart);

  add() {
    this.cart.addProduct();
  }

  remove() {
    this.cart.removeProduct();
  }

}