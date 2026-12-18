import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-reports',
  imports: [],
  templateUrl: './report.html',
  styleUrl: './report.css'
})
export class Report {

  route = inject(ActivatedRoute);

  repo = this.route.snapshot.data['reportData'];
  
  constructor() {

    console.log('Reports component created');

    console.log(this.repo);

  }

}