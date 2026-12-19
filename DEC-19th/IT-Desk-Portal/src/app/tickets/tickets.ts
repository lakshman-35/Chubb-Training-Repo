import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Ticket } from '../ticket';

@Component({
  selector: 'app-ticket',
  imports: [FormsModule,RouterLink],
  templateUrl: './tickets.html',
  styleUrl: './tickets.css'
})
export class Tickets {

  service = inject(Ticket);
  router = inject(Router);

  priority = 'All';

  tickets = this.service.getTickets();
  
}