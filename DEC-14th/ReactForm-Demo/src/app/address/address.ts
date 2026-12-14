import { Component } from '@angular/core';
import { JsonPipe } from '@angular/common';

import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  FormArray,
  Validators
} from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule, JsonPipe],
  selector: 'app-address',
  styleUrl: './address.css',
  templateUrl: './address.html',
})
export class Address {
  customerForm = new FormGroup({
    
    name: new FormControl('', Validators.required),

    MobileNumber : new FormControl(10, [Validators.required,Validators.maxLength(10), Validators.minLength(10)]),

    addresses: new FormArray([
      new FormControl('', [Validators.required, Validators.maxLength(200), Validators.minLength(10)])
    ])

  });

  get addresses() {
    return this.customerForm.controls.addresses;
  }

addAddress() {
    
    const hasEmptyAddress = (this.addresses as FormArray).controls.some(
        address => address.value.trim() === ''
    );

    if (hasEmptyAddress) {
        alert('Please fill all existing addresses first');
        return;
    }

    
      this.addresses.push(new FormControl('', Validators.required));
    
}

  removeAddress(index: number) {
    this.addresses.removeAt(index);
  }

  clearAll(){
    this.addresses.clear();
  }

  submitForm() {
    if (this.customerForm.valid) {
      console.log(this.customerForm.value);
    }
  }
}
