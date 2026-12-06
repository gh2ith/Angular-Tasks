import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService, Product } from '../services/product.service';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-products',
  standalone: false,
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products implements OnInit {
  private productService = inject(ProductService);
  private cartService = inject(CartService);
  private route = inject(ActivatedRoute);
  products: Product[] = [];
  categoryName = '';

  ngOnInit() {
    const cat = this.route.snapshot.paramMap.get('category');
    if (cat) {
      this.categoryName = cat;
      this.productService.getProductsByCategory(cat).subscribe(data => this.products = data);
    } else {
      this.productService.getProducts().subscribe(data => this.products = data);
    }
  }

  addToCart(product: Product) {
    this.cartService.addToCart(product);
  }
}
