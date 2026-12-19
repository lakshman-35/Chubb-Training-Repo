import { Component, signal, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Router,RouterLink} from '@angular/router';
import {Auth} from './auth';

@Component({
  imports: [RouterOutlet, RouterLink],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {

  auth = inject(Auth);
  route=inject(Router);
  

  isLoggedIn() {
    return this.auth.isLoggedIn();
  }

  getRole() {
    return this.auth.getRole();
  }

  hasRole(role : string){
    return this.auth.hasRole(role);
  }


  get currentRoute() {
    return this.route.url;
  }

  
}
