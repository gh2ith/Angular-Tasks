import { Component, inject } from '@angular/core';
import { ShopService } from '../shop.service';

@Component({ selector: 'app-confirmation', standalone: false, templateUrl: './confirmation.html' })
export class Confirmation {
  order = inject(ShopService).lastOrder;
}
