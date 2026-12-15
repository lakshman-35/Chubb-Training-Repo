import { Component } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  imports: [],
  selector: 'app-stock',
  styleUrl: './stock.css',
  templateUrl: './stock.html',
})
export class Stock {
  startObservable() {

  let observable = new Observable<number>(subscriber => {

    subscriber.next(1500);
    subscriber.next(1550);
    subscriber.next(1480);

    subscriber.error('Connection to server lost');

  });

  observable.subscribe({

    next: price => {
      console.log('Current stock price:', price);
    },

    error: err => {
      console.log('Connection failed:', err);
    },

    complete: () => {
      console.log('Market closed');
    }

  });
}
}
