import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-employees',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './employee.html',
  styleUrl: './employee.css'
})
export class Employees {

  route = inject(ActivatedRoute);

  department = signal('');

  constructor() {

    this.route.queryParamMap.subscribe(params => {

      this.department.set(params.get('department') ?? 'All');

    });

  }
}