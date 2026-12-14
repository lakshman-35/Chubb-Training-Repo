import { Service } from '@angular/core';

@Service()
export class ProductService {
    async getProducts() {
        const response = await fetch('https://dummyjson.com/products');
        const data = await response.json();
        return data.products;
    }
}

