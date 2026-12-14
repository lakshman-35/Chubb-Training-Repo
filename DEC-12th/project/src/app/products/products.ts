import { Component, OnInit, signal } from '@angular/core';
import {RouterLink} from '@angular/router';
import { ProductService } from '../product-service';
import {FormsModule} from '@angular/forms';

@Component({
  imports: [RouterLink, FormsModule],
  selector: 'app-products',
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {
  



    products = signal<any[]>([]);
    searchText='';
     
    constructor(private productService: ProductService) {
        this.loadProducts();
    }

    async loadProducts() {
        const products = await this.productService.getProducts();
        this.products.set(products);
    }

    get filteredProducts() {
      return this.products().filter(product =>
       product.title.toLowerCase().includes(this.searchText.toLowerCase())
      );
  }
}