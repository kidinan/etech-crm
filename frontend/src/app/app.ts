import { Component, inject, PLATFORM_ID } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { SidebarComponent } from './components/sidebar/sidebar';
import { ChatSupportComponent } from './components/chat-support/chat-support';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, SidebarComponent, ChatSupportComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  // Using the new 'inject' pattern for cleaner code
  private readonly router = inject(Router);
  private readonly platformId = inject(PLATFORM_ID);

  // This check ensures both: 1. You aren't on login AND 2. You are authenticated
  isAuthenticated(): boolean {
    // Check if we are running in the browser before touching localStorage
    if (isPlatformBrowser(this.platformId)) {
      const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
      const notOnLogin = this.router.url !== '/login';
      return loggedIn && notOnLogin;
    }
    // Return false if on server (prevents layout flickering)
    return false;
  }

  logout() {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('isLoggedIn');
      this.router.navigate(['/login']);
    }
  }
}