import { Component } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  imports: [],
  selector: 'app-set-time-out-demo',
  styleUrl: './set-time-out-demo.css',
  templateUrl: './set-time-out-demo.html',
})
export class SetTimeOutDemo {
  startObservable() {

  let observable = new Observable<number>(subscriber => {

    subscriber.next(10);
    subscriber.next(20);
    subscriber.error('An error occurred');
    subscriber.next(30);

    subscriber.complete();

  });

  observable.subscribe({

    next: value => {
      console.log('Received:', value);
    },

    error: err => {
      console.log('Error:', err);
    },

    complete: () => {
      console.log('Execution completed');
    }

  });
  }
}
