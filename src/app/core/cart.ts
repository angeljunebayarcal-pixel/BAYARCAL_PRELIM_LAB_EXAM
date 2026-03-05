import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Cart {
  private items: any[] = [];
  private itemsSubject = new BehaviorSubject<any[]>([]);
  cartItems$ = this.itemsSubject.asObservable();

  addToCart(product: any) {
    const existing = this.items.find(i => i.name === product.name);
    if (existing) {
      existing.quantity += 1;
    } else {
      this.items.push({ ...product, quantity: 1 });
    }
    this.itemsSubject.next(this.items);
  }

  removeFromCart(product: any) {
    this.items = this.items.filter(i => i.name !== product.name);
    this.itemsSubject.next(this.items);
  }

  increaseQuantity(product: any) {
    const item = this.items.find(i => i.name === product.name);
    if (item) {
      item.quantity += 1;
      this.itemsSubject.next(this.items);
    }
  }

  decreaseQuantity(product: any) {
    const item = this.items.find(i => i.name === product.name);
    if (item && item.quantity > 1) {
      item.quantity -= 1;
      this.itemsSubject.next(this.items);
    }
  }

  getCartItems() {
    return this.items;
  }

  clearCart() {
    this.items = [];
    this.itemsSubject.next(this.items);
  }
}