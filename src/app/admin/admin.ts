import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-admin',
  imports: [CommonModule],
  templateUrl: './admin.html',
  standalone:true,
  styleUrl: './admin.css',
})
export class Admin {
PurchasedProductPrice:any[]=[];
ngOnInit(){
  const List = JSON.parse(localStorage.getItem("BuyHistory") || '[]')  ;
this.PurchasedProductPrice =  List;
console.log(this.PurchasedProductPrice);
}
}
