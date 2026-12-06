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
      ...order,
      items: order.items.map(i => ({ id: i.product.id, title: i.product.title, quantity: i.quantity })),
    };
    return this.http.post('https://6b15e41e4dc1db2e1e16ff52.mockapi.io/api/v1/orders', body);
  }
}
