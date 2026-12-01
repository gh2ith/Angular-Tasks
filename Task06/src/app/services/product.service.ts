import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  isAvailable: boolean;
  discount: number;
}


@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private products: Product[]= [
  { id: 1, name: 'Laptop', description: 'Powerful laptop for work, study and gaming.', price: 850, category: 'Electronics', isAvailable: true, discount: 15, image: 'images/product.png' },
  { id: 2, name: 'Smartphone', description: 'Fast smartphone with a great camera.', price: 450, category: 'Electronics', isAvailable: true, discount: 0, image: 'images/product.png' },
  { id: 3, name: 'Headphones', description: 'Wireless headphones with noise cancellation.', price: 120, category: 'Accessories', isAvailable: false, discount: 10, image: 'images/product.png' },
  { id: 4, name: 'Smart Watch', description: 'Tracks fitness, heart rate and notifications.', price: 180, category: 'Accessories', isAvailable: true, discount: 20, image: 'images/product.png' },
  { id: 5, name: 'Tablet', description: 'Lightweight tablet with a large screen.', price: 300, category: 'Electronics', isAvailable: false, discount: 5, image: 'images/product.png' },
  { id: 6, name: 'Keyboard', description: 'Mechanical keyboard with RGB backlight.', price: 65, category: 'Accessories', isAvailable: true, discount: 0, image: 'images/product.png' },
  { id: 7, name: 'Gaming Mouse', description: 'Precise gaming mouse with adjustable DPI.', price: 45, category: 'Accessories', isAvailable: true, discount: 10, image: 'images/product.png' },
  { id: 8, name: 'Monitor', description: '27-inch monitor with vivid colors.', price: 220, category: 'Electronics', isAvailable: false, discount: 0, image: 'images/product.png' },
    
  ];


    getProducts(): Product[] {
    return this.products;
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  addProduct(product: Product): void {
    this.products.push(product);
  }

  updateProduct(id: number, updatedProduct: Product): void {
    const index = this.products.findIndex(p => p.id === id);
    if (index !== -1) {
      this.products[index] = updatedProduct;
    }
  }

  deleteProduct(id: number): void {
    this.products = this.products.filter(p => p.id !== id);
  }

  getProductsObservable(): Observable<Product[]> {
    return of(this.products);
  }

  getProductCount(): Observable<{ total: number; available: number }> {
    return of({
      total: this.products.length,
      available: this.products.filter(p => p.isAvailable).length,
    });
  }
}