import { Component, inject } from '@angular/core';
import { ProductService, Product } from '../services/product.service';

@Component({
  selector: 'app-special-offers',
  standalone: false,
  styleUrl: './special-offers.css',
  templateUrl: './special-offers.html',
})
export class SpecialOffers {
  private productService = inject(ProductService);
  offers: Product[] = this.productService.getSpecialOffers();

  getFinalPrice(product: Product): number {
    return this.productService.getFinalPrice(product);
  }
}
