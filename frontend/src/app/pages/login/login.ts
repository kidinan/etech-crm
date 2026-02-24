import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  loginData = { email: '', password: '' };

  constructor(private readonly router: Router) {}

  onLogin() {
    // For now, we simulate a login. 
    // Later, you can call your Java Vert.x /api/auth/login endpoint here.
    console.log('Logging in...', this.loginData);
    localStorage.setItem('isLoggedIn', 'true');
    this.router.navigate(['/dashboard']);
  }
}