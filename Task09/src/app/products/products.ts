import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ShopService } from '../shop.service';

@Component({ selector: 'app-products', standalone: false, templateUrl: './products.html' })
export class Products {
  shop = inject(ShopService);
  category = inject(ActivatedRoute).snapshot.paramMap.get('category') ?? '';
  products$ = this.shop.getProducts(this.category);
}
