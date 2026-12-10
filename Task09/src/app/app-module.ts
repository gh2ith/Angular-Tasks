import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Home } from './home/home';
import { Products } from './products/products';
import { Categories } from './categories/categories';
import { ProductDetails } from './product-details/product-details';
import { SpecialOffers } from './special-offers/special-offers';
import { Cart } from './cart/cart';
import { Checkout } from './checkout/checkout';
import { Confirmation } from './confirmation/confirmation';
import { NotFound } from './not-found/not-found';
import { ProductManagement } from './product-management/product-management';

@NgModule({
  declarations: [App, Home, Products, Categories, ProductDetails, SpecialOffers, Cart, Checkout, Confirmation, ProductManagement, NotFound],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners(), provideClientHydration(), provideHttpClient()],
  bootstrap: [App],
})
export class AppModule {}
