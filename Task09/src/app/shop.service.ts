import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

const API = 'https://6b15e41e4dc1db2e1e16ff52.mockapi.io/api/v1';

@Injectable({ providedIn: 'root' })
export class ShopService {
  private http = inject(HttpClient);
  cart: any[] = [];
  lastOrder: any;

  getProducts(category = '') {
    return this.http.get<any[]>(`${API}/products` + (category ? `?category=${category}` : ''));
  }

  getProduct(id: string) {
    return this.http.get<any>(`${API}/products/${id}`);
  }

  updateProduct(product: any) {
    return this.http.put<any>(`${API}/products/${product.id}`, product);
  }

  deleteProduct(id: string) {
    return this.http.delete<any>(`${API}/products/${id}`);
  }

  placeOrder(order: any) {
    return this.http.post<any>(`${API}/orders`, order);
  }

  addToCart(product: any) {
    const item = this.cart.find(i => i.id === product.id);
    item ? item.quantity++ : this.cart.push({ ...product, quantity: 1 });
  }

  total() {
    return this.cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
  }
}
