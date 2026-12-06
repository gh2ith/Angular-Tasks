import { Component, inject, OnInit } from '@angular/core';
import { ProductService, Product } from '../services/product.service';

@Component({
  selector: 'app-home',
  standalone: false,
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home implements OnInit {
  private productService = inject(ProductService);
  products: Product[] = [];

  ngOnInit() {
    this.productService.getProducts().subscribe(data => this.products = data);
  }
}
