import { Component, OnInit } from '@angular/core';
import { History } from '../../core/history';
import { CommonModule } from '@angular/common';
import { Product, ProductItem } from '../../core/product';


@Component({
  selector: 'app-orderhistory',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './orderhistory.html',
  styleUrls: ['./orderhistory.scss'],
})
export class Orderhistory implements OnInit {
  orders: any[] = [];

  constructor(private history: History, private productService: Product) {}

  ngOnInit() {
    const allProducts: ProductItem[] = this.productService.getProducts();

    this.history.orders$.subscribe(data => {
      this.orders = data.map((order, index) => ({
        id: 100 + index + 1,
        date: order.date.toLocaleString(),
        total: order.items.reduce((sum: number, item: any) => {
          const product = allProducts.find(p => p.name === item.name);
          return sum + (product ? product.price * item.quantity : 0);
        }, 0),
        status: 'Processing',
        items: order.items.map((i: any) => {
          const product = allProducts.find(p => p.name === i.name);
          return {
            name: i.quantity > 1 ? `${i.name} x${i.quantity}` : i.name,
            price: product ? product.price : 0,
            image: product ? product.img : ''
          };
        })
      }));
    });
  }
}