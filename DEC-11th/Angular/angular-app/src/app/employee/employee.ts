import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-employee',
  imports: [FormsModule],
  templateUrl: './employee.html',
  styleUrl: './employee.css',
})
export class Employee {
  employeeId = 101;
  employeeName = 'Rahul Sharma';
  designation = 'Software engineer';
  experience = 18;
  salary = 35000;
  Department = "IT";
  isDisabled = true;
  website = 'https://angular/dev';
  
  increaseSalary(){
    this.salary=this.salary+5000;
  }
  decreaseSalary(){
    this.salary=this.salary-5000;
  }
  resetSalary(){
    this.salary=35000;
  }
}
