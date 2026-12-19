import { Service } from '@angular/core';

@Service()
export class Ticket {


  tickets = [
    { id: 101, issue: 'Laptop not working', department: 'IT', priority: 'High', status: 'Resolved' },
    { id: 102, issue: 'VPN connection failed', department: 'Finance', priority: 'High', status: 'Resolved' },
    { id: 103, issue: 'Password reset', department: 'HR', priority: 'Low', status: 'Resolved' },
    { id: 104, issue: 'Printer not responding', department: 'HR', priority: 'Medium', status: 'Open' },
    { id: 105, issue: 'Software installation', department: 'IT', priority: 'Low', status: 'Resolved' },
    { id: 106, issue: 'Email access issue', department: 'Finance', priority: 'Medium', status: 'Open' }
  ];

  getTickets() {
    return this.tickets;
  }

  getTicketById(id: number) {
    return this.tickets.find(ticket => ticket.id === id);
  }

  updateTicket(updatedTicket: any) {
    const index = this.tickets.findIndex(ticket => ticket.id === updatedTicket.id);
    if (index !== -1) {
      this.tickets[index] = updatedTicket;
    }
  }
  
}
