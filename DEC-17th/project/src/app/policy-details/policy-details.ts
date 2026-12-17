import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import {Policy} from '../policy';

@Component({
  imports: [],
  selector: 'app-policy-details',
  styleUrl: './policy-details.css',
  templateUrl: './policy-details.html',
})
export class PolicyDetails {
   policies=inject(Policy);
   policyId = inject(ActivatedRoute).snapshot.paramMap.get('id');
   policy = this.policies.policies.find(policy => policy.id === Number(this.policyId));
}
