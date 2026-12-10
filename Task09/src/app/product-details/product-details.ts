import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ShopService } from '../shop.service';

@Component({ selector: 'app-product-details', standalone: false, templateUrl: './product-details.html' })
export class ProductDetails {
  shop = inject(ShopService);
  product$ = this.shop.getProduct(inject(ActivatedRoute).snapshot.paramMap.get('id')!);
}
