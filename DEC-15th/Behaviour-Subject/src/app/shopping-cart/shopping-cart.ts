import { Component } from '@angular/core';
import { BehaviorSubject, Subscription } from 'rxjs';

@Component({
  imports: [],
  selector: 'app-shopping-cart',
  styleUrl: './shopping-cart.css',
  templateUrl: './shopping-cart.html',
})
export class ShoppingCart {
   cartItem = new BehaviorSubject<number>(0);

   products = 0;
   

   user1?: Subscription;
   user2?: Subscription;

   subs1='';
   subs2='';
   subscribeUser1() {
      this.user1?.unsubscribe();
      this.user1 = this.cartItem.subscribe(item=> {
        console.log('User 1:', item);
        this.subs1="Subscribed"
      })
   }
   subscribeUser2() {
      this.user2?.unsubscribe();
      this.user2 = this.cartItem.subscribe(item=> {
        console.log('User 2:', item);
        this.subs2="Subscribed";
      })
   }
   unsubscribeUser1() {
      this.user1?.unsubscribe();
      this.subs1="Unsubscribed";
   }
   unsubscribeUser2() {
      this.user2?.unsubscribe();
      this.subs2="Unsubscribed";
   }

   addProduct() {
     this.products++;
     this.cartItem.next(this.cartItem.value + 1);
    
     
   }

   removeProduct() {
    if (this.products <= 0) {
      this.products = 0;
      return;
    }
     this.products--;
     this.cartItem.next(this.cartItem.value - 1);
   }

}
  
