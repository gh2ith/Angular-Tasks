import { Component, inject } from '@angular/core';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: false,
  styleUrl: './cart.css',
  templateUrl: './cart.html',
})
export class Cart {
  cartService = inject(CartService);

  updateQuantity(productId: number, event: Event) {
    const val = +(event.target as HTMLInputElement).value;
    this.cartService.updateQuantity(productId, val);
  }

  remove(productId: number) {
    this.cartService.removeFromCart(productId);
  }
}
