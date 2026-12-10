import { Component, inject, signal } from '@angular/core';
import { ShopService } from '../shop.service';

@Component({ selector: 'app-product-management', standalone: false, templateUrl: './product-management.html' })
export class ProductManagement {
  shop = inject(ShopService);
  products = signal<any[]>([]);
  selected = signal<any>(null);
  loading = signal(true);
  message = signal('');
  error = signal(false);

  ngOnInit() {
    this.shop.getProducts().subscribe({
      next: data => { this.products.set(data); this.loading.set(false); },
      error: () => this.done('Could not load products.', true),
    });
  }

  edit(id: string) {
    this.message.set('');
    this.loading.set(true);
    this.shop.getProduct(id).subscribe({
      next: product => { this.selected.set({ ...product }); this.loading.set(false); },
      error: () => this.done('Could not load this product.', true),
    });
  }

  update() {
    this.loading.set(true);
    this.shop.updateProduct(this.selected()).subscribe({
      next: updated => {
        this.products.update(list => list.map(p => (p.id === updated.id ? updated : p)));
        this.selected.set(null);
        this.done('Product updated successfully.');
      },
      error: () => this.done('Could not update the product.', true),
    });
  }

  remove(product: any) {
    if (!confirm(`Delete ${product.title}?`)) return;
    this.message.set('');
    this.loading.set(true);
    this.shop.deleteProduct(product.id).subscribe({
      next: () => {
        this.products.update(list => list.filter(p => p.id !== product.id));
        this.done('Product deleted successfully.');
      },
      error: () => this.done('Could not delete the product.', true),
    });
  }

  private done(message: string, error = false) {
    this.message.set(message);
    this.error.set(error);
    this.loading.set(false);
  }
}
