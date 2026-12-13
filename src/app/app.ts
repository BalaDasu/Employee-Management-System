import { Component } from '@angular/core';
// import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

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

  showNavbar = true;
  constructor(private router: Router) {
    this.router.events.subscribe(event => {

    if (event instanceof NavigationEnd) {

      this.showNavbar =
        event.url !== '/login';
    }

  });
  }

  logout() {

    localStorage.removeItem('isLoggedIn');

    this.router.navigate(['/login']);
  }

}