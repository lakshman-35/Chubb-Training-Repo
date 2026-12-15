import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {ReactiveEmployee} from './reactive-employee/reactive-employee';
import {EmployeeSkills} from './employee-skills/employee-skills';
import {Address} from './address/address';
import { PurchaseOrder } from './purchase-order/purchase-order';
import { WorkExperience } from './work-experience/work-experience';
import {Validation} from './validation/validation';
import { AccountRegistration } from './account-registration/account-registration';
import {Practice} from './practice/practice';
import { RfDemo } from './rf-demo/rf-demo';


@Component({
  imports: [RouterOutlet, ReactiveEmployee, EmployeeSkills, Address, PurchaseOrder, WorkExperience, Validation, AccountRegistration, Practice, RfDemo],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('ReactForm-Demo');
}
