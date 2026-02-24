import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class SidebarComponent {
  // Controls the width of the sidebar
  isCollapsed: boolean = false;

  // Navigation Links
  navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: '📊' },
    { path: '/contacts', label: 'Contacts', icon: '👤' },
    { path: '/deals', label: 'Deals', icon: '💰' },
    { path: '/ai-sales', label: 'AI Sales Hub', icon: '🤖' },
    { path: '/reports', label: 'Reports', icon: '📈' }
  ];

  constructor(private readonly router: Router) {}

  toggleSidebar(): void {
    this.isCollapsed = !this.isCollapsed;
  }

  onLogout(): void {
    // Clear the session
    localStorage.removeItem('isLoggedIn');
    // Send user back to login page
    this.router.navigate(['/login']);
  }
}