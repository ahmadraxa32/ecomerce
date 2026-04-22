declare var bootstrap: any;
import { CartService } from './../service/cart-service';
import { CommonModule, NgIf } from '@angular/common';
import { Component, ElementRef, HostListener } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { EcomerceService } from '../service/ecomerce-service';
import { Router, RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../service/authservice';
import { Observable } from 'rxjs/internal/Observable';
@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterModule, MatIconModule],
  templateUrl: './nav.html',
  styleUrl: './nav.css',
})
export class Nav {
  searchForm = new FormGroup({
    searchItem: new FormControl(''),
  });

  searchResult: any[] = [];
  products: any[] = [];
  searchClicked: boolean = false;
  activeIndex: number = -1;
  cartCount: number = 0;
  loginStatus$!: Observable<boolean>;

  constructor(
    private service: EcomerceService,
    private cartService: CartService,
    public router: Router,
    private eRef: ElementRef,
    private authService: AuthService,
  ) {}

  ngOnInit() {
    /*---------- For counter--------*/
    this.cartService.cartCount$.subscribe((count) => {
      this.cartCount = count;
      this.loginStatus$ = this.authService.loginStatus$;
    });
    const saved = localStorage.getItem('SavedProducts');

    if (saved) {
      this.products = JSON.parse(saved);
    } else {
      this.service.getProducts().subscribe((res: any) => {
        this.products = res.products;
        localStorage.setItem('SavedProducts', JSON.stringify(this.products));
      });
    }

    this.searchForm.get('searchItem')?.valueChanges.subscribe((value: any) => {
      this.handleSearch(value);
    });
  }

  handleSearch(value: string) {
    const query = value?.trim().toLowerCase();

    if (!query) {
      this.searchResult = [];
      this.searchClicked = false;
      this.activeIndex = -1;

      return;
    }

    this.searchClicked = true;

    this.searchResult = this.products.filter(
      (p: any) =>
        p.title?.toLowerCase().includes(query) ||
        p.brand?.toLowerCase().includes(query) ||
        p.category?.toLowerCase().includes(query),
    );
    this.activeIndex = 0;
  }
  logout() {
    this.authService.logout();
  }

  logProduct(product: any) {
    this.searchClicked = false;
    this.searchResult = [];
    this.searchForm.reset();
    this.router.navigate(['/product', product.id]);
  }

  checkNoResult(): boolean {
    const query = this.searchForm.value.searchItem?.trim();
    return this.searchClicked && !!query && this.searchResult.length === 0;
  }

  @HostListener('document:click', ['$event'])
  clickOutside(event: any) {
    if (!this.eRef.nativeElement.contains(event.target)) {
      this.searchClicked = false;
    }
  }

  highlight(text: string): string {
    const query = this.searchForm.value.searchItem;
    if (!query) return text;

    const regex = new RegExp(`(${query})`, 'gi');
    return text.replace(regex, `<mark>$1</mark>`);
  }
  @HostListener('document:keydown', ['$event'])
  handleKeyboard(event: KeyboardEvent) {
    if (!this.searchClicked || this.searchResult.length === 0) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.activeIndex = (this.activeIndex + 1) % this.searchResult.length;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.activeIndex =
        (this.activeIndex - 1 + this.searchResult.length) % this.searchResult.length;
    }

    if (event.key === 'Enter') {
      event.preventDefault();

      const selected = this.searchResult[this.activeIndex];
      if (selected) {
        this.logProduct(selected);
      }
    }
  }
  closeMobileMenu(menu: any) {
    const offcanvas = bootstrap.Offcanvas.getInstance(menu);
    if (offcanvas) {
      offcanvas.hide();
    }
  }
}
