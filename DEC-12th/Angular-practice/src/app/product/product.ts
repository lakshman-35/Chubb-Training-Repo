import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService } from '../product-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product',
  imports: [RouterLink],
  templateUrl: './product.html',
  styleUrl: './product.css'
})
export class Product {

  productService = inject(ProductService);
  router = inject(Router);

  products = this.productService.products;
}