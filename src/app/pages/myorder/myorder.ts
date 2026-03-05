import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Cart } from '../../core/cart';
import { History } from '../../core/history';
import { Product, ProductItem } from '../../core/product';

@Component({
  selector: 'app-myorder',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './myorder.html',
  styleUrls: ['./myorder.scss'],
})
export class Myorder implements OnInit {
  orderItems: any[] = [];
  showSuccessPopup = false;

  constructor(
    private cart: Cart,
    private history: History,
    private productService: Product
  ) {}

  ngOnInit() {
    const allProducts: ProductItem[] = this.productService.getProducts();

    this.cart.cartItems$.subscribe(items => {
    
      this.orderItems = items.map((item: any) => {
        const product = allProducts.find(p => p.name === item.name);
        return {
          name: item.name,
          quantity: item.quantity,
          price: product ? product.price : item.price,
          image: product ? product.img : ''
        };
      });
    });
  }

  get total() {
    return this.orderItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  }

  removeItem(item: any) {
    this.cart.removeFromCart(item);
  }

  increaseQuantity(item: any) {
    this.cart.increaseQuantity(item);
  }

  decreaseQuantity(item: any) {
    this.cart.decreaseQuantity(item);
  }

  placeOrder() {
    if (this.orderItems.length === 0) return;

    const newOrder = {
      items: this.orderItems.map(item => ({ ...item })),
      date: new Date(),
      status: 'Processing'
    };
    this.history.addOrder(newOrder);


    this.cart.clearCart();

    this.showSuccessPopup = true;
    setTimeout(() => this.showSuccessPopup = false, 3000);
  }
}