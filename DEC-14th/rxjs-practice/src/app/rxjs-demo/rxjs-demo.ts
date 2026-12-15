import { Component } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo',
  imports: [],
  templateUrl: './rxjs-demo.html',
  styleUrl: './rxjs-demo.css'
})
export class RxjsDemo {

  startObservable() {

  let observable = new Observable<number>(subscriber => {

    // SetTimeout has TWO parameters, 
    // first is the callback function and 
    // second is the time in milliseconds 

    setTimeout(() => {
      subscriber.next(10);
    }, 1000); 
    setTimeout(() => {
      subscriber.next(20);
    }, 2000);

    setTimeout(() => {
      subscriber.next(30);
    }, 3000);

    setTimeout(() => {
      subscriber.next(40);
      subscriber.complete();
    }, 4000);

  });

  observable.subscribe(value => {
    console.log('Received:', value);
  });

  console.log('Subscription started');

}

  }