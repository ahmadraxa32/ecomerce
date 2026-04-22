import { routes } from './../app.routes';
import { Component } from '@angular/core';
import { EcomerceService } from '../service/ecomerce-service';
import { CommonModule} from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone:true,
  imports: [CommonModule,],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  Products:any= [];
  constructor(private  ecomerceService:EcomerceService , private router:Router){}
  ngOnInit(){
       const saved = localStorage.getItem("SavedProducts");
  if (saved) {
    this.Products = JSON.parse(saved);
    console.log(this.Products);

  } else {
    this.ecomerceService.getProducts().subscribe((res: any) => {
      this.Products = res.products;

      localStorage.setItem(
        "SavedProducts",
        JSON.stringify(this.Products)
      );

    });
  }
  }
  logProduct(product:any){
    this.router.navigate(['product',product.id])
  }

}
