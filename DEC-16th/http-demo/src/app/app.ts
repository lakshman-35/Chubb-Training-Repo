import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserSearch } from './user-search/user-search';
import { MergeMapDemo } from './merge-map-demo/merge-map-demo';
import { Debounce } from './debounce/debounce';

@Component({
  imports: [RouterOutlet, Debounce],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('http-demo');
}
