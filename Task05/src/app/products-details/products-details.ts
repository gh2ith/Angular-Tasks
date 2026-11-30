import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PRODUCTS } from '../products-data';

@Component({
  selector: 'app-products-details',
  standalone: false,
  styleUrl: './products-details.css',
  templateUrl: './products-details.html',
})
export class ProductsDetails {
  product: any;

  constructor(private route: ActivatedRoute) {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.product = PRODUCTS.find(p => p.id === id);
  }
}
