import { Component, inject } from '@angular/core';
import { CartService } from './services/cart.service';

@Component({
  selector: 'app-root',
  standalone: false,
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  cartService = inject(CartService);
}
