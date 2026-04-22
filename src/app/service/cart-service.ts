import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cartCount = new BehaviorSubject<number>(0);
  cartCount$ = this.cartCount.asObservable();

  constructor() {
    this.updateCount();
  }

  getCart() {
    const cart = localStorage.getItem("CartItems");
    return cart ? JSON.parse(cart) : [];
  }

  saveCart(items: any[]) {
    localStorage.setItem("CartItems", JSON.stringify(items));
    this.updateCount();
  }

  updateCount() {
    const items = this.getCart();
    const count = items.reduce((t: number, i: any) => t + i.quantity, 0);
    this.cartCount.next(count);
  }

  // 🔥 ADD THIS
  clearCart() {
    localStorage.removeItem("CartItems");
    this.cartCount.next(0);
  }
}
