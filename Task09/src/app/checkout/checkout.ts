import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ShopService } from '../shop.service';

@Component({ selector: 'app-checkout', standalone: false, templateUrl: './checkout.html' })
export class Checkout {
  shop = inject(ShopService);
  router = inject(Router);
  form = { name: '', email: '', phone: '', address: '' };

  submit() {
    const order = { ...this.form, items: this.shop.cart, total: this.shop.total() };
    this.shop.placeOrder(order).subscribe(res => {
      this.shop.lastOrder = res;
      this.shop.cart = [];
      this.router.navigate(['/confirmation']);
    });
  }
}
