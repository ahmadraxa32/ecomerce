import { Component } from '@angular/core';
import { EcomerceService } from '../service/ecomerce-service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { P } from '@angular/cdk/keycodes';

@Component({
  selector: 'app-categories',
  imports: [CommonModule],
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class Categories {
 Products:any= [];
 objectKeys = Object.keys;
 groupedProducts: { [key: string]: any[] } = {};
  constructor(private  ecomerceService:EcomerceService , private router:Router){}
 ngOnInit() {
  const saved = localStorage.getItem("SavedProducts");

  if (saved) {
    this.Products = JSON.parse(saved);
    this.groupByCategory();
  } else {
    this.ecomerceService.getProducts().subscribe((res: any) => {
      this.Products = res.products;

      localStorage.setItem(
        "SavedProducts",
        JSON.stringify(this.Products)
      );

      this.groupByCategory();
    });
  }
}
groupByCategory() {
  this.groupedProducts = this.Products.reduce((acc: any, product: any) => {
    const category = product.category || 'Other';

    if (!acc[category]) {
      acc[category] = [];
    }

    acc[category].push(product);

    return acc;
  }, {});
}
  logProduct(product:any){
    this.router.navigate(['product',product.id])
  }
}
