import { CartService } from './cart-service';
import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { BehaviorSubject } from 'rxjs/internal/BehaviorSubject';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private lastToken: string | null = null;
private loginStatus = new BehaviorSubject<boolean>(this.hasToken());
loginStatus$ = this.loginStatus.asObservable();

  constructor(private router: Router,
    private cartService:CartService
  ) {
    this.startTokenWatcher();
  }
  private hasToken(): boolean {
  return !!localStorage.getItem('token');
}
  getToken() {
    return localStorage.getItem('token');
  }
  login(user: any) {

  const token = user.crypto?.wallet;

  localStorage.setItem('token', token);

  const loggedUser = {
    username: user.firstName + ' ' + user.lastName,
    email: user.email,
    date: new Date()
  };
    this.loginStatus.next(true)

  localStorage.setItem('loggedUser', JSON.stringify(loggedUser));
}

logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('loggedUser');
  this.cartService.clearCart();
  this.loginStatus.next(false);

  this.router.navigate(['/login']);
}

 startTokenWatcher() {
  this.lastToken = this.getToken();

  setInterval(() => {
    const current = this.getToken();
    if (this.lastToken && (!current || current !== this.lastToken)) {
      this.logout();
    }

    this.lastToken = current;
  }, 1000);
}
}
