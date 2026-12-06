import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  private http = inject(HttpClient);
  private api = 'https://6b15e41e4dc1db2e1e16ff52.mockapi.io/api/v1/products';

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.api);
  }

  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.api}/${id}`);
  }

  getProductsByCategory(category: string): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.api}?category=${category}`);
  }

  getCategories(): Observable<string[]> {
    return this.getProducts().pipe(map(products => [...new Set(products.map(p => p.category))]));
  }

  getDiscountedProducts(): Observable<Product[]> {
    return this.getProducts().pipe(map(products => products.filter(p => p.discountPercentage > 10)));
  }

  getFinalPrice(product: Product): number {
    return +(product.price - (product.price * product.discountPercentage) / 100).toFixed(2);
  }
}
