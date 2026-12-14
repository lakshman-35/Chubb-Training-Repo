import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-days',
  styleUrl: './days.css',
  templateUrl: './days.html',
})
export class Days {
  days=1;
  updateDayOne() {
    this.days = 1;
  }
  updateDayTwo() {
    this.days = 2;
  }
  updateDayThree() {
    this.days = 3;
  }
  updateDayFour() {
    this.days = 4;
  }
  updateDayFive() {
    this.days = 5;
  }
  updateDaySix() {
    this.days = 6;
  }
  updateDaySeven() {
    this.days = 7;
  }
  
}
