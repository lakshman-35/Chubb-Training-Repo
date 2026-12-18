import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-profile',
  styleUrl: './profile.css',
  templateUrl: './profile.html',
})
export class Profile {
   userProfile = {
     id:1,
     name: 'John Doe',
     email: 'john.doe@example.com'
   };
}
