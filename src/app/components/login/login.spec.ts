import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { AUTH_API_URL, AuthService } from '../../services/auth';

import { Login } from './login';

describe('Login', () => {
  let component: Login;
  let fixture: ComponentFixture<Login>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Login],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: Router, useValue: { navigate: () => Promise.resolve(true) } },
        { provide: ToastrService, useValue: { success: () => {}, error: () => {} } }
      ]
    }).compileComponents();

    localStorage.clear();
    httpMock = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(Login);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('posts credentials and stores the API role and token after login', () => {
    component.username = 'admin';
    component.password = 'secret-password';

    component.login();

    const request = httpMock.expectOne(`${AUTH_API_URL}/login`);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({
      username: 'admin',
      password: 'secret-password'
    });
    request.flush({
      token: 'jwt-token',
      userId: 1,
      username: 'admin',
      role: 'Admin'
    });

    expect(localStorage.getItem('authToken')).toBe('jwt-token');
    expect(localStorage.getItem('userId')).toBe('1');
    expect(localStorage.getItem('role')).toBe('Admin');

    const authService = TestBed.inject(AuthService);
    expect(authService.isLoggedIn()).toBe(true);
    expect(authService.getRole()).toBe('Admin');

    authService.logout();
    expect(authService.isLoggedIn()).toBe(false);
    expect(localStorage.getItem('username')).toBeNull();
  });

  it('does not store a session when the API rejects credentials', () => {
    component.username = 'employee';
    component.password = 'wrong-password';

    component.login();

    httpMock.expectOne(`${AUTH_API_URL}/login`).flush(
      { message: 'Invalid credentials' },
      { status: 401, statusText: 'Unauthorized' }
    );

    expect(localStorage.getItem('authToken')).toBeNull();
    expect(localStorage.getItem('userId')).toBeNull();
    expect(localStorage.getItem('role')).toBeNull();
  });
});
