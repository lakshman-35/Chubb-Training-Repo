import { Component, signal } from '@angular/core';
import { ProductService } from '../product-service';
import { ActivatedRoute } from '@angular/router';
import { CartService } from '../cart-service';

@Component({
  imports: [],
  selector: 'app-product-details',
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails {

  products = signal<any[]>([]);

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute,
    private cartService: CartService
  ) {
    this.loadProducts();
  }

  get productId() {
    return this.route.snapshot.paramMap.get('id');
  }

  get product() {
    return this.products().find(
      product => product.id === Number(this.productId)
    );
  }

  async loadProducts() {
    const products = await this.productService.getProducts();
    this.products.set(products);
  }

  addToCart(product: any){
     
     this.cartService.addToCart(product);
      alert('Product added to cart!');
  }
}