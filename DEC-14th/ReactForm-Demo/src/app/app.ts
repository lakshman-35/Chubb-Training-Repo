import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {ReactiveEmployee} from './reactive-employee/reactive-employee';
import {EmployeeSkills} from './employee-skills/employee-skills';
import {Address} from './address/address';


@Component({
  imports: [RouterOutlet, ReactiveEmployee, EmployeeSkills, Address],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('ReactForm-Demo');
}
