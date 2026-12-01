import { Component, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-categories',
  standalone: false,
  styleUrl: './categories.css',
  templateUrl: './categories.html',
})
export class Categories implements OnInit {
  loading = signal(true);
  categories = signal<{ name: string; description: string }[]>([]);

  ngOnInit() {
    setTimeout(() => {
      this.categories.set([
        { name: 'Electronics', description: 'Laptops, phones, tablets and monitors.' },
        { name: 'Accessories', description: 'Headphones, keyboards, mice and watches.' },
      ]);
      this.loading.set(false);
    }, 1000);
  }
}
