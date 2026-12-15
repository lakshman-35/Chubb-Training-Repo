
import { Component, signal } from '@angular/core';
import { interval, Subscription } from 'rxjs';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-timer',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './timer.html'
})
export class Timer {

  minutes = 1;
  seconds = 0;
  hours = 0;
  displayTime = signal('00:01:00');

  remainingTime = 0;

  timerSubscription?: Subscription;

  startTimer() {

    if (this.timerSubscription && !this.timerSubscription.closed) {
      return;
    }

    if (this.remainingTime === 0) {
      this.remainingTime = this.minutes * 60 + this.seconds;
    }

    if (this.remainingTime <= 0) return;

    this.timerSubscription = interval(1000).subscribe(() => {

      this.remainingTime--;

      let m = Math.floor(this.remainingTime / 60);
      let s = this.remainingTime % 60;

      this.displayTime.set(
        `00:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
      );

      if (this.remainingTime === 0) {
        this.stopTimer();
      }

    });

  }

  stopTimer() {
    this.timerSubscription?.unsubscribe();
    this.timerSubscription = undefined;
  }

  resetTimer() {

    this.stopTimer();

    this.remainingTime = this.minutes * 60 + this.seconds;

    this.displayTime.set(
      `00:${String(this.minutes).padStart(2, '0')}:${String(this.seconds).padStart(2, '0')}`
    );

  }

}
