import { Component, inject, OnInit, signal } from '@angular/core';
import { ProductService } from '../services/product.service';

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

  ngOnInit() {
    this.productService.getCategories().subscribe(cats => {
      this.categories.set(cats);
      this.loading.set(false);
    });
  }
}
