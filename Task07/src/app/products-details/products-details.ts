import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService, Product } from '../services/product.service';

@Component({
  selector: 'app-products-details',
  standalone: false,
  styleUrl: './products-details.css',
  templateUrl: './products-details.html',
})
export class ProductsDetails {
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);
  product: Product | undefined;
  finalPrice = 0;

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.product = this.productService.getProductById(id);
    if (this.product) {
      this.finalPrice = this.productService.getFinalPrice(this.product);
    }
  }
}
