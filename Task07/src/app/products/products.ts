import { Component, inject } from '@angular/core';
import { ProductService, Product } from '../services/product.service';

@Component({
  selector: 'app-products',
  standalone: false,
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {
  private productService = inject(ProductService);
  products: Product[] = [];

  constructor() {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getProductsObservable().subscribe(data => {
      this.products = data;
    });
  }

  deleteProduct(id: number) {
    this.productService.deleteProduct(id);
    this.loadProducts();
  }
}
