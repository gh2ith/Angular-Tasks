import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { Products } from './products/products';
import { ProductDetails } from './product-details/product-details';
import { Categories } from './categories/categories';
import { SpecialOffers } from './special-offers/special-offers';
import { Cart } from './cart/cart';
import { Checkout } from './checkout/checkout';
import { Confirmation } from './confirmation/confirmation';
import { NotFound } from './not-found/not-found';
import { ProductManagement } from './product-management/product-management';

const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'products', component: Products },
  { path: 'categories', component: Categories },
  { path: 'categories/:category', component: Products },
  { path: 'products/:id', component: ProductDetails },
  { path: 'special-offers', component: SpecialOffers },
  { path: 'cart', component: Cart },
  { path: 'checkout', component: Checkout },
  { path: 'confirmation', component: Confirmation },
  { path: 'product-management', component: ProductManagement },
  { path: '**', component: NotFound },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
