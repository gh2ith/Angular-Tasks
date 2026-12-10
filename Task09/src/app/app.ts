import { Component, inject } from '@angular/core';
import { ShopService } from './shop.service';

@Component({ selector: 'app-root', standalone: false, templateUrl: './app.html' })
export class App {
  shop = inject(ShopService);
}
