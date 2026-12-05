import { Component, inject, OnInit, signal } from '@angular/core';
import { ProductService, Product } from '../services/product.service';

@Component({
  selector: 'app-categories',
  standalone: false,
  styleUrl: './categories.css',
  templateUrl: './categories.html',
})
export class Categories implements OnInit {
  private productService = inject(ProductService);
  loading = signal(true);
  categories = signal<string[]>([]);
  selectedCategory = signal('');

  ngOnInit() {
    setTimeout(() => {
      this.categories.set(this.productService.getCategories());
      this.selectedCategory.set(this.categories()[0] ?? '');
      this.loading.set(false);
    }, 1000);
  }

  selectCategory(category: string) {
    this.selectedCategory.set(category);
  }

  getProducts(category: string): Product[] {
    return this.productService.getProductsByCategory(category);
  }
}
