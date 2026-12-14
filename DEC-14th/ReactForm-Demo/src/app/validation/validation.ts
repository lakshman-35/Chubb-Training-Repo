
import { Component } from '@angular/core';
import {
  FormGroup,
  FormControl,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-validation',
  styleUrl: './validation.css',
  templateUrl: './validation.html',
})
export class Validation {

  orderForm = new FormGroup({

    username: new FormControl('', [
      Validators.required,
      Validators.pattern(/^\S+$/),
      Validators.minLength(3)
    ]),

    password: new FormControl('', [
      Validators.required,
      Validators.minLength(6)
    ]),

    confirmPassword: new FormControl('', Validators.required)

  });

  password = this.orderForm.get('password');
  confirmPassword = this.orderForm.get('confirmPassword');
  username = this.orderForm.get('username');

  isSubmit = false;

  onSubmit() {

    this.isSubmit = false;

    if (this.orderForm.invalid) {
      this.orderForm.markAllAsTouched();
      return;
    }

    if (this.password?.value !== this.confirmPassword?.value) {
      alert('Passwords do not match');
      return;
    }

    this.isSubmit = true;

    console.log(this.orderForm.value);
  }
}
