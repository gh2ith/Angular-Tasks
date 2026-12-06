import { Component, inject } from '@angular/core';
import { OrderService } from '../services/order.service';

@Component({
  selector: 'app-confirmation',
  standalone: false,
  styleUrl: './confirmation.css',
  templateUrl: './confirmation.html',
})
export class Confirmation {
  orderService = inject(OrderService);

  get order() { return this.orderService.lastOrder; }
}
