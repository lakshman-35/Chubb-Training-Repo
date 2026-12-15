import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-practice',
  styleUrl: './practice.css',
  templateUrl: './practice.html',
})
export class Practice {
  username='';
}
