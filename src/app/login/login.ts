import { AuthService } from './../service/authservice';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from './../service/user-service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatIcon } from '@angular/material/icon';
import { Admin } from '../admin/admin';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, MatIcon],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  users: any[] = [];
  FormEmail: string = '';
  FormPassword: string = '';
  showPassword: boolean = false;

  constructor(
    private router: Router,
    private userService: UserService,
    private authService: AuthService,
  ) {}

  ngOnInit() {
    this.userService.GetAllUser().subscribe((data: any) => {
      this.users = data.users;
    });
  }
  login() {
    if (this.FormEmail === 'ahmad12@tetst.com' && this.FormPassword === 'qwerty12') {
      alert(' Admin Login');
      this.router.navigate(['/']);
      localStorage.setItem('adminToken', 'admin has entered');
      return;
    }

    const user = this.users.find(
      (u) => u.email === this.FormEmail && u.password === this.FormPassword,
    );

    if (user) {
      this.authService.login(user);

      alert('✅ Login successful');
      this.router.navigate(['/']);
    } else {
      alert('❌ Invalid email or password');
    }
  }
  togglePassword() {
    this.showPassword = !this.showPassword;
  }
}
