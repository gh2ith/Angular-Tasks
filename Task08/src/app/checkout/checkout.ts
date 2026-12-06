import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../services/cart.service';
import { OrderService, OrderData } from '../services/order.service';

@Component({
  selector: 'app-checkout',
  standalone: false,
  styleUrl: './checkout.css',
  templateUrl: './checkout.html',
})
export class Checkout {
  private cartService = inject(CartService);
  private orderService = inject(OrderService);
  private router = inject(Router);

  name = '';
  email = '';
  phone = '';
  address = '';

  get items() { return this.cartService.items; }
  get total() { return this.cartService.getTotal(); }

  placeOrder() {
    const order: OrderData = {
      name: this.name,
      email: this.email,
      phone: this.phone,
      address: this.address,
      items: this.cartService.items,
      total: this.total,
    };

    this.orderService.placeOrder(order).subscribe(response => {
      this.orderService.lastOrder = { ...order, id: response.id };
      this.cartService.clearCart();
      this.router.navigate(['/confirmation']);
    });
  }
}
