import { Service } from '@angular/core';


@Service()
export class ProductService {
    products = [
    { id: 101, name: 'Laptop', price: '₹55,000' },
    { id: 102, name: 'Smartphone', price: '₹25,000' },
    { id: 103, name: 'Monitor', price: '₹12,000' },
    { id: 104, name: 'Keyboard', price: '₹1,500' },
    { id: 105, name: 'Mouse', price: '₹800' }
    ]

    getProductById(id: number){
        return this.products.find(product => product.id === id);
    }
    

}
