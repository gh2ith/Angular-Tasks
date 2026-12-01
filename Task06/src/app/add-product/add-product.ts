import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService, Product } from '../services/product.service';

@Component({
  selector: 'app-add-product',
  standalone: false,
  styleUrl: './add-product.css',
  templateUrl: './add-product.html',
})
export class AddProduct {
  private productService = inject(ProductService);
  private router = inject(Router);

  name = '';
  description = '';
  price = 0;
  category = 'Electronics';
  image = 'images/product.png';
  isAvailable = true;
  discount = 0;

  addProduct() {
    const products = this.productService.getProducts();
    const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;

    const newProduct: Product = {
      id: newId,
      name: this.name,
      description: this.description,
      price: this.price,
      category: this.category,
      image: this.image,
      isAvailable: this.isAvailable,
      discount: this.discount,
    };

    this.productService.addProduct(newProduct);
    this.router.navigate(['/products']);
  }
}
