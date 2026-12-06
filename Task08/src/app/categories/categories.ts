import { Component, inject } from '@angular/core';
import { map } from 'rxjs';
import { ShopService } from '../shop.service';

@Component({ selector: 'app-categories', standalone: false, templateUrl: './categories.html' })
export class Categories {
  categories$ = inject(ShopService).getProducts().pipe(map(ps => [...new Set(ps.map(p => p.category))]));
}
