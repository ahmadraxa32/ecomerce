import { AuthService } from './../service/authservice';
import { EcomerceService } from './../service/ecomerce-service';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from './../service/cart-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-to-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './add-to-cart.html',
  styleUrl: './add-to-cart.css',
})
export class AddToCart {
  cartItems: any[] = [];
  total:number = 0
  constructor(private cartService: CartService,
    private ecomerceService:EcomerceService,
    private router:Router,
  ) {}

  ngOnInit() {
    this.loadCart();
    this.getTotal();
  }

  loadCart() {
    this.cartItems = this.cartService.getCart();
  }

  saveCart() {
    this.cartService.saveCart(this.cartItems);
  }

  increase(item: any) {
    item.quantity++;
    this.saveCart();
    this.getTotal()
  }

  decrease(item: any) {
    if (item.quantity > 1) {
      item.quantity--;
      this.getTotal()
    } else {
      this.remove_cart(item);
    }
    this.saveCart();
  }

  remove_cart(product: any) {
    this.cartItems = this.cartItems.filter(
      (p: any) => p.id !== product.id
    );

    this.saveCart();
  }

  getTotal() {
     this.total= this.cartItems.reduce(
      (t, i) => t + i.price * i.quantity,
      0
    );
      this.total = Number(this.total.toFixed(2));
  }
confirmBuy() {

  if (this.cartItems.length === 0) {
    alert("Cart is empty!");
    return;
  }

  const user = JSON.parse(localStorage.getItem('loggedUser') || '{}');

  let history = this.ecomerceService.LoadBuyProduct();

  this.cartItems.forEach((product: any) => {

    const newOrder = {
      username: user.username,
      email: user.email,
      productName: product.title,
      price: product.price,
      quantity: product.quantity,
      loginDate: new Date().toLocaleString()
    };

    const existing = history.find((item: any) =>
      item.email === newOrder.email &&
      item.productName === newOrder.productName
    );

    if (existing) {
      existing.quantity += newOrder.quantity;
      existing.loginDate = newOrder.loginDate;
    } else {
      history.push(newOrder);
    }

  });

  this.ecomerceService.SaveBuyProduct(history);

  // 🧹 clear cart
  this.cartItems = [];
  this.cartService.saveCart([]);
  this.total = 0;

  alert("Order placed successfully!");
  this.router.navigate(["/"]);
}
}
