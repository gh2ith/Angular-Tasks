import { Component, inject } from '@angular/core';
import { ProductService, Product } from '../services/product.service';

@Component({
  selector: 'app-home',
  standalone: false,
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  private productService = inject(ProductService);
  featuredProducts: Product[] = this.productService.getProducts().slice(0, 3);
  totalProducts = 0;
  availableProducts = 0;

  constructor() {
    this.productService.getProductCount().subscribe(count => {
      this.totalProducts = count.total;
      this.availableProducts = count.available;
    });
  }
}
