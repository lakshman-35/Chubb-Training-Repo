import { Component } from '@angular/core';

@Component({
  selector: 'app-employee-list',
  imports: [],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css'
})
export class EmployeeList {
  
  showProducts=true;

  selectedProduct='Electronics'

   
  products = [
    { id: 101, Product: 'Laptop', Price : 55000, Stock : 10 },
    { id: 102, Product: 'SmartPhone', Price : 25000, Stock : 2 },
    { id: 103, Product: 'Keyboard', Price : 1500 , Stock : 0 },
    { id: 104, Product: 'Monitor', Price : 1200 , Stock : 15 },
    { id: 105, Product: 'Mouse', Price : 800, Stock : 3}
  ];
 
  toggleProducts() {
    this.showProducts = !this.showProducts;
  }

  changeProduct(product : string){
     this.selectedProduct=product;
  }

  deleteProduct(id: number) { 
    this.products = this.products.filter(e => e.id !== id);
  }

  clearProducts() {
    this.products = [];
  }

}