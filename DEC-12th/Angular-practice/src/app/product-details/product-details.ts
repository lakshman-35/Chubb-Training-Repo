
import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../product-service';

@Component({
  selector: 'app-product-details',
  imports: [],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails {

  activatedRoute = inject(ActivatedRoute);
  productService = inject(ProductService);

  productId = Number(
    this.activatedRoute.snapshot.paramMap.get('id')
  );

  product = this.productService.getProductById(this.productId);
  
  goBack(){
    history.back();
  }
}
