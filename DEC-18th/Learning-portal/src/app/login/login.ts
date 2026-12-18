import { Component } from '@angular/core';
import {Auth} from '../auth';
import { inject } from '@angular/core';
import {Router} from '@angular/router';
import {FormsModule} from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private auth = inject(Auth);
  private router = inject(Router);

  username = '';
  password = '';
  message='';
  login() {
  const success = this.auth.login(this.username, this.password);

  if (success) {
    this.router.navigate(['/dashboard']);
  }
  else {
    this.message = "Invalid username or password";
  }
}
}

