import { Component } from '@angular/core';
import {from} from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  imports: [],
  selector: 'app-map-demo',
  styleUrl: './map-demo.css',
  templateUrl: './map-demo.html',
})
export class MapDemo {
  
  startObservable(){
     let observable=from([1,2,3,4,5]);
      observable.pipe(map(value => value * 2)).subscribe(value => {
      console.log(value);
     })
  }
}
