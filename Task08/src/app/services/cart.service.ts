import { Injectable } from '@angular/core';
import { Product } from './product.service';

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  items: CartItem[] = [];

  addToCart(product: Product) {
    const existing = this.items.find(i => i.product.id === product.id);
    if (existing) {
      existing.quantity++;
    } else {
      this.items.push({ product, quantity: 1 });
    }
  }

  removeFromCart(productId: number) {
    this.items = this.items.filter(i => i.product.id !== productId);
  }

  updateQuantity(productId: number, quantity: number) {
    const item = this.items.find(i => i.product.id === productId);
    if (item) item.quantity = Math.max(1, quantity);
  }

  getTotal(): number {
    return +this.items.reduce((sum, i) => sum + i.product.price * i.quantity, 0).toFixed(2);
  }

  clearCart() {
    this.items = [];
  }

  getItemCount(): number {
    return this.items.reduce((sum, i) => sum + i.quantity, 0);
  }
}
