import { Component } from '@angular/core';
// import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { getCurrentRole, Role } from './auth';
import { AuthService } from './services/auth';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  showNavbar = false;
  role: Role | null = getCurrentRole();

  constructor(
    private router: Router,
    private authService: AuthService
  ) {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.role = getCurrentRole();
        this.showNavbar =
          this.role !== null &&
          event.urlAfterRedirects.split('?')[0] !== '/login';
      }
    });
  }

  logout() {
    this.authService.logout();
    this.role = null;
    this.showNavbar = false;
    this.router.navigate(['/login']);
  }
}