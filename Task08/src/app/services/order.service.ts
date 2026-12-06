import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CartItem } from './cart.service';

export interface OrderData {
  name: string;
  email: string;
  phone: string;
  address: string;
  items: CartItem[];
  total: number;
}

@Injectable({ providedIn: 'root' })
export class OrderService {
  private http = inject(HttpClient);
  lastOrder: any = null;

  placeOrder(order: OrderData): Observable<any> {
    const body = {
      userId: 1,
      products: order.items.map(i => ({ id: i.product.id, quantity: i.quantity })),
    };
    return this.http.post('https://dummyjson.com/carts/add', body);
  }
}
