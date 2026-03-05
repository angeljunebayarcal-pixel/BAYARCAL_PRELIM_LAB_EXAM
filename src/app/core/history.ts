import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class History {
  private orders: any[] = [];
  private ordersSubject = new BehaviorSubject<any[]>([]);
  
  orders$ = this.ordersSubject.asObservable();

  addOrder(order: any) {
    this.orders.push(order);
    this.ordersSubject.next(this.orders);
  }

  getOrders() {
    return this.orders;
  }

  clearHistory() {
    this.orders = [];
    this.ordersSubject.next(this.orders);
  }
}