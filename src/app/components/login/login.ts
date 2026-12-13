import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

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

  constructor(
    private router: Router,
    private toastr: ToastrService
  ) {}

  login() {

    if (
      this.username === 'admin' &&
      this.password === 'admin123'
    ) 
    {
      localStorage.setItem(
    'isLoggedIn',
    'true'
  );

      this.toastr.success(
        'Login Successful',
        'Success'
      );

      this.router.navigate(['/dashboard']);

    } 
    else {

      this.toastr.error(
        'Invalid Username or Password',
        'Error'
      );
    }
  }
}