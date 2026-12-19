import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Ticket } from '../ticket';
import {RouterLink} from '@angular/router';
import {Auth} from '../auth';

@Component({
  selector: 'app-ticket-details',
  imports: [RouterLink],
  templateUrl: './ticket-details.html'
})
export class TicketDetails {

  route = inject(ActivatedRoute);
  service = inject(Ticket);
  auth = inject(Auth);

  id = Number(this.route.snapshot.paramMap.get('id'));
  
  ticket = this.service.getTicketById(this.id);

  role= this.auth.getRole();

  changeStatus() {
    if (this.ticket) {
      this.ticket.status = this.ticket.status === 'Open' ? 'Resolved' : 'Open';
      this.service.updateTicket(this.ticket);
    }
  }
  
}