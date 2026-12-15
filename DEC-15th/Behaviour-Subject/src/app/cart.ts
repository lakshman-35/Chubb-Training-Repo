import { Service } from '@angular/core';
import { BehaviorSubject } from 'rxjs'; 

@Service()
export class Cart {
   private cartItem = new BehaviorSubject<number>(0);
   
    cartCount$ = this.cartItem.asObservable();

   addProduct() {
      this.cartItem.next(this.cartItem.value+1);
   }

   removeProduct() {
      let count=this.cartItem.value;
      if(count>1){
         this.cartItem.next(count-1);
      }
      
   }
   
}
