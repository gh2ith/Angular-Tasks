import { Component, inject, OnInit } from '@angular/core';
import { ProductService, Product } from '../services/product.service';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-special-offers',
  standalone: false,
  styleUrl: './special-offers.css',
  templateUrl: './special-offers.html',
})
export class SpecialOffers implements OnInit {
  private productService = inject(ProductService);
  private cartService = inject(CartService);
  offers: Product[] = [];

  ngOnInit() {
    this.productService.getDiscountedProducts().subscribe(data => this.offers = data);
  }

  getFinalPrice(product: Product): number {
    return this.productService.getFinalPrice(product);
  }

  addToCart(product: Product) {
    this.cartService.addToCart(product);
  }
}
