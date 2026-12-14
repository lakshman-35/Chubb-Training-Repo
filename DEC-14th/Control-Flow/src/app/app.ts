import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Students} from './students/students';
import {Products} from './products/products';
import {Days} from './days/days';
import {City} from './city/city';

@Component({
  imports: [RouterOutlet, Students, Products, Days, City],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Control-Flow');
}
