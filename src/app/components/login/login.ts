import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { HttpErrorResponse } from '@angular/common/http';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  username = '';
  password = '';
  isSubmitting = false;

  constructor(
    private router: Router,
    private toastr: ToastrService,
    private authService: AuthService
  ) {}

  login() {
    if (this.isSubmitting || !this.username.trim() || !this.password) {
      return;
    }

    this.isSubmitting = true;
    //this.authService.logout();
    this.authService.login(this.username.trim(), this.password).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.router.navigate(['/dashboard']);
      },
      error: (error: unknown) => {
        this.isSubmitting = false;
        this.toastr.error(
          error instanceof HttpErrorResponse && error.status === 401
            ? 'Invalid Username or Password'
            : 'Unable to sign in. Please try again.',
          'Login Failed'
        );
      }
    });
  }
}