import { Component, inject } from '@angular/core';
import { map } from 'rxjs';
import { ShopService } from '../shop.service';

@Component({ selector: 'app-special-offers', standalone: false, templateUrl: './special-offers.html' })
export class SpecialOffers {
  shop = inject(ShopService);
  offers$ = this.shop.getProducts().pipe(map(ps => ps.filter(p => p.discountPercentage > 10)));
}
