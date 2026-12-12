
import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-employment-details',
  imports: [],
  templateUrl: './employment-details.html',
  styleUrl: './employment-details.css'
})
export class EmploymentDetails {

  activatedRoute = inject(ActivatedRoute);

  router = inject(Router);

  employeeId = this.activatedRoute.snapshot.paramMap.get('id');
   
  goBack() {
    this.router.navigate(['/employees']);
  }

}
