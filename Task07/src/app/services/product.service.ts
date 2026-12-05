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
  private products: Product[] = [
  { id: 1, name: 'Laptop', description: 'Powerful laptop for work, study and gaming.', price: 850, category: 'Laptops', isAvailable: true, discount: 15, image: 'images/product.png' },
  { id: 2, name: 'Smartphone', description: 'Fast smartphone with a great camera.', price: 450, category: 'Smartphones', isAvailable: true, discount: 0, image: 'images/product.png' },
  { id: 3, name: 'Headphones', description: 'Wireless headphones with noise cancellation.', price: 120, category: 'Accessories', isAvailable: false, discount: 10, image: 'images/product.png' },
  { id: 4, name: 'Smart Watch', description: 'Tracks fitness, heart rate and notifications.', price: 180, category: 'Accessories', isAvailable: true, discount: 20, image: 'images/product.png' },
  { id: 5, name: 'Tablet', description: 'Lightweight tablet with a large screen.', price: 300, category: 'Electronics', isAvailable: false, discount: 5, image: 'images/product.png' },
  { id: 6, name: 'Keyboard', description: 'Mechanical keyboard with RGB backlight.', price: 65, category: 'Accessories', isAvailable: true, discount: 0, image: 'images/product.png' },
  { id: 7, name: 'Gaming Mouse', description: 'Precise gaming mouse with adjustable DPI.', price: 45, category: 'Gaming', isAvailable: true, discount: 10, image: 'images/product.png' },
  { id: 8, name: 'Monitor', description: '27-inch monitor with vivid colors.', price: 220, category: 'Electronics', isAvailable: false, discount: 0, image: 'images/product.png' },
  { id: 9, name: 'Laptop - Gaming Series', description: 'High performance gaming laptop with a fast graphics card.', price: 1000, category: 'Laptops', isAvailable: true, discount: 20, image: 'images/product.png' },
  { id: 10, name: 'Smartphone Pro', description: 'Premium smartphone with a triple camera and long battery life.', price: 650, category: 'Smartphones', isAvailable: true, discount: 25, image: 'images/product.png' },
  { id: 11, name: 'Gaming Controller', description: 'Wireless controller for PC and console games.', price: 40, category: 'Gaming', isAvailable: false, discount: 0, image: 'images/product.png' },
  { id: 12, name: 'Air Fryer', description: 'Healthy cooking with little or no oil.', price: 90, category: 'Home Appliances', isAvailable: true, discount: 30, image: 'images/product.png' },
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

  getProductCount(): Observable<{ total: number; available: number; discounted: number }> {
    return of({
      total: this.products.length,
      available: this.products.filter(p => p.isAvailable).length,
      discounted: this.products.filter(p => p.discount > 0).length,
    });
  }

  getCategories(): string[] {
    return [...new Set(this.products.map(p => p.category))];
  }

  getProductsByCategory(category: string): Product[] {
    return this.products.filter(p => p.category === category);
  }

  getSpecialOffers(): Product[] {
    return this.products.filter(p => p.discount > 0);
  }

  getFinalPrice(product: Product): number {
    return product.price - (product.price * product.discount) / 100;
  }
}
