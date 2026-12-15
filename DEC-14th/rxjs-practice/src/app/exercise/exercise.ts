import { Component } from '@angular/core';
import {from, interval} from 'rxjs';
import { map, filter, take } from 'rxjs/operators';

@Component({
  imports: [],
  selector: 'app-exercise',
  styleUrl: './exercise.css',
  templateUrl: './exercise.html',
})
export class Exercise {

  startObservable(){

    // First Answer

    // let observe = from([1,2,3,4,5]);
    // observe.pipe(map(value => value * value)).subscribe(value => {
    //   console.log(value);
    // });

    // Second Answer

    // let observe=from([100000, 30000, 400000, 500000, 5000, 30000]);
    // observe.pipe(
    //   filter(value => value > 50000)
    // ).subscribe(value => {
    //   console.log(value);
    // })

    // Third Answer
    
    // interval(1000).pipe(take(5)).subscribe(value => {
    //   console.log(value);
    // });
    
  //  Fourth Answer

  //   interval(1000).pipe(map(value => value * 5), take(10)).subscribe(value => {
  //     console.log(value)
  //   })
     

    interval(1000).pipe(filter(value => value%2!==0), map(value => value * value), take(5)).subscribe(value => {
      console.log(value);
    });

  }

}
