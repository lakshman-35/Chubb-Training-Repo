import { Component } from '@angular/core';
import { Subject } from 'rxjs';

@Component({
  imports: [],
  selector: 'app-subject-demo',
  styleUrl: './subject-demo.css',
  templateUrl: './subject-demo.html',
})
export class SubjectDemo {
     startObservable() {

    let subject = new Subject<number>();
    
    subject.subscribe(value => {
      console.log('Subscriber 1:', value);
    });

   

    subject.next(10);
    subject.next(20);
    
    subject.subscribe(value => {
      console.log('Subscriber 2:', value);
    });

    subject.next(30);

    subject.complete();
}
}