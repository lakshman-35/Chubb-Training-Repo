import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EmployeeList } from './employee-list/employee-list';
import {Employee} from './employee/employee';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, EmployeeList, Employee],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('employee-list');
}


