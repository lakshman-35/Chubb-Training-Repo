import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RxjsDemo } from './rxjs-demo/rxjs-demo';
import { SetTimeOutDemo } from './set-time-out-demo/set-time-out-demo';
import { UnsubscribeDemo } from './unsubscribe-demo/unsubscribe-demo';
import { Counter } from './counter/counter';
import { Timer } from './timer/timer';
import { FromMethos } from './from-methos/from-methos';
import {MapDemo} from './map-demo/map-demo';
import { Exercise } from './exercise/exercise';
import { SubjectDemo } from './subject-demo/subject-demo';
import { SubsribeUnsubscibe } from './subsribe-unsubscibe/subsribe-unsubscibe';
import {BehaviorSubjectDemo} from './behavior-subject/behavior-subject';

@Component({
  imports: [SubsribeUnsubscibe, BehaviorSubjectDemo],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('rxjs-practice');
}
