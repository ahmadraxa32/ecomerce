import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EcomerceService } from './../service/ecomerce-service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-buy-product',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './buy-product.html',
  styleUrl: './buy-product.css',
})
export class BuyProduct {
  product: any;
  quantity: number = 1;

  constructor(
    private service: EcomerceService,
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      const id = Number(params.get('id'));

      const saved = localStorage.getItem('SavedProducts');

      if (saved) {
        const products = JSON.parse(saved);
        this.product = products.find((p: any) => p.id === id);
      }

      if (!this.product) {
        alert('No product found!');
      }
    });
  }

  increase() {
    this.quantity++;
  }

  decrease() {
    if (this.quantity > 1) this.quantity--;
  }

confirmBuy() {

  const user = JSON.parse(localStorage.getItem('loggedUser') || '{}');

  let history = this.service.LoadBuyProduct();

  const newOrder = {
    username: user.username,
    email: user.email,
    productName: this.product.title,
    price: this.product.price,
    quantity: this.quantity,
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

  this.service.SaveBuyProduct(history);

  alert('Order placed successfully!');
  this.router.navigate(['/']);
}
}
