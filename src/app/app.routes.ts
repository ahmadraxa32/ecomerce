import { AddToCart } from './add-to-cart/add-to-cart';
import { adminGuard } from './admin-guard';
import { authGuard } from './auth-guard';
import { BuyProduct } from './buy-product/buy-product';
import { Home } from './home/home';
import { Login } from './login/login';
import { Productinfo } from './productinfo/productinfo';
import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'product/:id', component: Productinfo },
  { path: 'cart', component: AddToCart, canActivate: [authGuard] },
  { path: 'BuyProduct/:id', component: BuyProduct, canActivate: [authGuard] },
  { path: 'login', component: Login },
  {
    path: 'categories',
    loadComponent: () => import('./categories/categories').then((m) => m.Categories),
  },
  {
    path: 'admin',
    loadComponent: () => import('./admin/admin').then((c) => c.Admin),
    canActivate: [adminGuard],
  },
];
