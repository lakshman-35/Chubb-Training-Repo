
import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { Auth } from './auth';

@Component({
  imports: [RouterOutlet, RouterLink],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {

  private auth = inject(Auth);
  private route=inject(Router); 

  isLoggedIn = this.auth.isLoggedIn;
  
  logout() {
    this.auth.logout();
    this.isLoggedIn = this.auth.isLoggedIn;
    this.route.navigate(['/login']);
  }

  get currentRoute() {
    return this.route.url;
  }

}
