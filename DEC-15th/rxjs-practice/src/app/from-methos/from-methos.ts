import { Component, signal, OnDestroy } from '@angular/core';
import { of, from, Subscription } from 'rxjs';

@Component({
  imports: [],
  selector: 'app-from-methos',
  styleUrl: './from-methos.css',
  templateUrl: './from-methos.html',
})
export class FromMethos implements OnDestroy {
  

  counter = signal(0);

  subscription?: Subscription;

  startObservable() {

  let employees = ['Rahul', 'Priya', 'David', 'Sneha'];

  let observable = from(employees);

  this.subscription = observable.subscribe({

    next: value => console.log(value),

    complete: () => console.log('Completed')

  });

}

  stopObservable() {

    this.subscription?.unsubscribe();

  }

  ngOnDestroy() {

    this.stopObservable();

  }

}
