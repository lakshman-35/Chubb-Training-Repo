import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-employee',
  styleUrl: './employee.css',
  templateUrl: './employee.html',
})
export class Employee {
  employee = {
    name: '',
    email: '',
    department: '',
    salary: null
  };

  submitted = false;

  registerEmployee() {
    this.submitted = true;
    
  }
}
