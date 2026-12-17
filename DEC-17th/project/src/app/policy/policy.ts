import { Component, inject } from '@angular/core';
import {RouterLink} from '@angular/router';
import {Policy as PolicyService} from '../policy';

@Component({
  imports: [RouterLink],
  selector: 'app-policy',
  styleUrl: './policy.css',
  templateUrl: './policy.html',
})
export class Policy {
   
   policies = inject(PolicyService);

   policiesList = this.policies.policies;
  
}
