import { Component } from '@angular/core';
// import { MaskPipe } from './mask-pipe';
import { PipesDemoPipe } from './pipes-demo-pipe';
import { FileSizePipe } from './file-size-pipe';
import { DiscountPipe } from './discount-pipe';
import { CurrencyPipe } from '@angular/common';
import {Card} from './card/card';
// import {
//   AsyncPipe,
//   UpperCasePipe,
//   LowerCasePipe,
//   TitleCasePipe,
//   CurrencyPipe,
//   DatePipe,
//   PercentPipe,
//   DecimalPipe,
//   SlicePipe,
//   JsonPipe
// } from '@angular/common';

// import { Highlight } from './highlight';

@Component({
  selector: 'app-root',
  imports: [PipesDemoPipe, FileSizePipe, DiscountPipe, CurrencyPipe, Card
    //MaskPipe,
    // AsyncPipe,
    // UpperCasePipe,
    // LowerCasePipe,
    // TitleCasePipe,
    // CurrencyPipe,
    // DatePipe,
    // PercentPipe,
    // DecimalPipe,
    // SlicePipe,
    // JsonPipe
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  // name = 'John Doe';
  // salary = 50000;
  // joiningDate = new Date();
  // performance = 0.85;
  // rating = 4.5;

  // employee = {
  //   name: this.name,
  //   salary: this.salary,
  //   joiningDate: this.joiningDate,
  //   performance: this.performance,
  //   rating: this.rating
  // };

// policyNumber = '1234567890';
// accountNUmber = '987654321098';
// mobileNumber = '9876543210';

  marks = 60;

  size=1024;

}