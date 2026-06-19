import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { Credentials } from '../models/login-response.model';

const TOKEN_KEY = 'aem_auth_token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private isLoggedInSubject = new BehaviorSubject<boolean>(this.hasToken());
  isLoggedIn$ = this.isLoggedInSubject.asObservable();

  constructor(private http: HttpClient) {}

  login(credentials: Credentials): Observable<string> {
    return this.http
      .post(`${environment.apiBaseUrl}/api/account/login`, credentials, { responseType: 'text' })
      .pipe(
        map((raw) => {
          const token = this.extractToken(raw);
          this.setToken(token);
          return token;
        })
      );
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    this.isLoggedInSubject.next(false);
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  isAuthenticated(): boolean {
    return this.hasToken();
  }

  private hasToken(): boolean {
    return !!localStorage.getItem(TOKEN_KEY);
  }

  private setToken(token: string): void {
    localStorage.setItem(TOKEN_KEY, token);
    this.isLoggedInSubject.next(true);
  }

  private extractToken(raw: string): string {
    try {
      const parsed = JSON.parse(raw);
      if (typeof parsed === 'string') {
        return parsed;
      }
      if (parsed && typeof parsed === 'object') {
        return parsed.token || parsed.accessToken || parsed.access_token || parsed.bearerToken || raw;
      }
      return raw;
    } catch {
      return raw.trim().replace(/^"|"$/g, '');
    }
  }
}
