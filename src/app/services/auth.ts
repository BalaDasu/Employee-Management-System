import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, tap } from 'rxjs';
import { clearAuthSession, getCurrentRole, isRole, Role } from '../auth';
import { API_BASE_URL } from './api-base';

export const AUTH_API_URL = `${API_BASE_URL}/auth`;

export interface LoginResponse {
  token: string;
  userId: number;
  username: string;
  role: Role;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private http: HttpClient) {}

  isLoggedIn(): boolean {
    return this.getRole() !== null;
  }

  getRole(): Role | null {
    return getCurrentRole();
  }

  login(username: string, password: string): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(`${AUTH_API_URL}/login`, { username, password })
      .pipe(
        map(response => {
          if (
            !response ||
            typeof response.token !== 'string' ||
            !response.token ||
            !Number.isInteger(response.userId) ||
            !isRole(response.role)
          ) {
            throw new Error('The login API returned an invalid response.');
          }

          return response;
        }),
        tap(response => this.saveSession(response))
      );
  }

  saveSession(response: LoginResponse): void {
    localStorage.setItem('authToken', response.token);
    localStorage.setItem('userId', String(response.userId));
    localStorage.setItem('username', response.username);
    localStorage.setItem('role', response.role);
  }

  logout(): void {
    clearAuthSession();
  }
}
