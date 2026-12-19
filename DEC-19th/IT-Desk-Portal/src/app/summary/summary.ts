import { Component, inject} from '@angular/core';
import {Ticket} from '../ticket';

@Component({
  imports: [],
  selector: 'app-summary',
  styleUrl: './summary.css',
  templateUrl: './summary.html',
})
export class Summary {
  service = inject(Ticket);
  tickets = this.service.getTickets();
  totalTickets = this.tickets.length;
  openTickets = this.tickets.filter(ticket => ticket.status === 'Open').length;
  closedTickets = this.tickets.filter(ticket => ticket.status === 'Resolved').length;
  
}
