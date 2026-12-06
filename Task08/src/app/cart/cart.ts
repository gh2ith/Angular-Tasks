import { Component, inject } from '@angular/core';
import { ShopService } from '../shop.service';

@Component({ selector: 'app-cart', standalone: false, templateUrl: './cart.html' })
export class Cart {
  shop = inject(ShopService);
}
