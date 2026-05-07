import { Loader } from './loader';
import { CartService } from './service/cart-service';
import { Component, signal } from '@angular/core';
import { Home } from "./home/home";
import { Nav } from "./nav/nav";
import { RouterOutlet } from '@angular/router';
import { AuthService } from './service/authservice';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-root',
  standalone:true,
  imports: [ Nav, RouterOutlet,CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  constructor(private auth: AuthService,
    private CartService:CartService,
    public loader:Loader
  ) {}
}
