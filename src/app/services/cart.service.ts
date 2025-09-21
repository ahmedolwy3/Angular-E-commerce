// cart.service.ts
import { Injectable } from '@angular/core';
import { IProduct } from '../models/iproduct';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems: IProduct[] = [];

  getCartItems(): IProduct[] {
    return this.cartItems;
  }

 

  removeFromCart(id: number) {
    this.cartItems = this.cartItems.filter(p => p.id !== id);
  }
   addToCart(product: IProduct) {
  const existingItem = this.cartItems.find(p => p.id === product.id);
  if (existingItem) {
    (existingItem as any).quantityInCart += 1;
  } else {
    this.cartItems.push({...product, quantityInCart: 1});
  }
}

  clearCart() {
    this.cartItems = [];
  }
}
