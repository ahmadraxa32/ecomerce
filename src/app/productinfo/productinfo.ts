import { EcomerceService } from './../service/ecomerce-service';
import { CartService } from './../service/cart-service';
import { Component, Input, numberAttribute } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-productinfo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './productinfo.html',
  styleUrl: './productinfo.css',
})
export class Productinfo {
  data: any;
  id: number = 0;

  constructor(private route: ActivatedRoute,
    private router:Router,
    private cartService:CartService,
    private ecomerceservice:EcomerceService,
  ) {}

  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      this.id = Number(params.get('id'));
          const saved = localStorage.getItem('SavedProducts');

    if (saved) {
      const products = JSON.parse(saved);

      this.data = products.find((p: any) => p.id === this.id);
    }
    });
  }

addToCart(product: any) {

  let items = this.cartService.getCart();

  const existing = items.find((p: any) => p.id === product.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    items.push({ ...product, quantity: 1 });
  }

  this.cartService.saveCart(items);
}
buyCart(product: any, id:number){
  this.router.navigate(['BuyProduct',product.id])
}
}
