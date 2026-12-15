import { Component } from '@angular/core';
import { BehaviorSubject, Subscription} from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  imports: [AsyncPipe],
  selector: 'app-cricket-score',
  styleUrl: './cricket-score.css',
  templateUrl: './cricket-score.html',
})
export class CricketScore {
  score = new BehaviorSubject<number>(0);
  user1?: Subscription;
  user2?: Subscription;

  subs1='Not Subscribed';
  subs2='Not Subscribed';
  addUser1(){
    this.user1?.unsubscribe();
    this.user1=this.score.subscribe(value => {
      console.log('First User Score : ' + (value));
      this.subs1="Subscribed";
      
      
    })
  }
  addUser2(){
    this.user2?.unsubscribe();
    this.user2=this.score.subscribe(value => {
      console.log('Second User Score : ' + (value));
      this.subs2="Subscribed";
    })
  }

  addOneRun(){
    this.score.next(this.score.value+1);
  }

  addFourRuns(){
    this.score.next(this.score.value+4);
  }

  addSixRuns(){
    this.score.next(this.score.value+6);
  }

  resetScore(){
    this.score.next(0);
  }

  unsubscribeUser1(){
    this.user1?.unsubscribe();
    this.subs1="Not Subscribed"
  }
  unsubscribeUser2(){
    this.user2?.unsubscribe();
    this.subs2="Not Subscribed"
  }


}