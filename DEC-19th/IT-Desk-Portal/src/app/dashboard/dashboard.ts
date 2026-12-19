import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import {Auth} from '../auth';
import {Router} from '@angular/router';

@Component({
  imports: [RouterOutlet, RouterLink],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  auth = inject(Auth);
  router = inject(Router);
  role = this.auth.getRole();
}
