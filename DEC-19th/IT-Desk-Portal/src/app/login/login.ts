import { Component, inject } from '@angular/core';
import {FormsModule} from '@angular/forms';
import {Auth} from '../auth';
import {Router} from '@angular/router';


@Component({
  imports: [FormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  auth = inject(Auth);
  router = inject(Router);
  username = '';
  password = '';
  errorMessage = '';
  login() {
  this.auth.login(this.username, this.password).subscribe({

    next: (response) => {

      // Store JWT token
      localStorage.setItem('token', response.accessToken);

      // Assign mock role
      const role = response.username === 'emilys'
        ? 'admin'
        : 'user';

      localStorage.setItem('role', role);

      this.router.navigate(['/dashboard']);
    },

    error: (err) => {
      console.log('API Error:', err);
      console.log('Error Details:', err.error);

      this.errorMessage =
        err.error?.message || 'Login failed. Please check credentials.';
    }

  });
 }
}
