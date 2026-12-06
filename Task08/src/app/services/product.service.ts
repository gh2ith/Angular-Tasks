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
  images: string[];
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  private http = inject(HttpClient);
  private api = 'https://dummyjson.com';

  getProducts(): Observable<Product[]> {
    return this.http.get<{ products: Product[] }>(`${this.api}/products?limit=50`).pipe(map(r => r.products));
  }

  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.api}/products/${id}`);
  }

  getProductsByCategory(category: string): Observable<Product[]> {
    return this.http.get<{ products: Product[] }>(`${this.api}/products/category/${category}`).pipe(map(r => r.products));
  }

  getCategories(): Observable<string[]> {
    return this.http.get<{ slug: string; name: string }[]>(`${this.api}/products/categories`).pipe(
      map(cats => cats.map(c => c.slug))
    );
  }

  getDiscountedProducts(): Observable<Product[]> {
    return this.getProducts().pipe(map(products => products.filter(p => p.discountPercentage > 10)));
  }

  getFinalPrice(product: Product): number {
    return +(product.price - (product.price * product.discountPercentage) / 100).toFixed(2);
  }
}
