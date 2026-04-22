import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class EcomerceService {
  constructor(private http: HttpClient) {}

  getProducts() {
    const url = 'https://dummyjson.com/products';
    return this.http.get(url);
  }
  LoadBuyProduct(){
    const buyHistory =  localStorage.getItem('BuyHistory');
  return buyHistory ? JSON.parse(buyHistory) : [];
  }
      SaveBuyProduct(item:any){
      localStorage.setItem('BuyHistory',JSON.stringify(item));
    }
}
