import { Component } from '@angular/core';
import {ReactiveFormsModule, FormControl, FormGroup, Validators} from '@angular/forms';


@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-rf-demo',
  styleUrl: './rf-demo.css',
  templateUrl: './rf-demo.html',
})
export class RfDemo {
   studentDemo = new FormGroup({
      name : new FormControl('', [Validators.required]),
      Email : new FormControl('', [Validators.required, Validators.email]),
      Password : new FormControl('', [Validators.required, Validators.minLength(6)]),
      ConfirmPassword : new FormControl('', Validators.required)

   });

  isSuccess = false;

   onSubmit(){
      if(this.studentDemo.valid){
         console.log(this.studentDemo.value);
         this.isSuccess=true;
      }
      
   }
}
