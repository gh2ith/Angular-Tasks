import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Home } from './home/home';
import { Products } from './products/products';
import { Categories } from './categories/categories';
import { ProductsDetails } from './products-details/products-details';
import { NotFound } from './not-found/not-found';
import { AddProduct } from './add-product/add-product';
import { SpecialOffers } from './special-offers/special-offers';

@NgModule({
  declarations: [App, Home, Products, Categories, ProductsDetails, NotFound, AddProduct, SpecialOffers],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners(), provideClientHydration()],
  bootstrap: [App],
})
export class AppModule {}
