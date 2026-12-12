import { Injectable, inject, signal } from '@angular/core';
import { ApiService } from '../services/api-service';
import { Router } from '@angular/router';
import { AuthRequest, AuthResponse } from '../models/auth.model';
import { Observable, tap } from 'rxjs';

const STORAGE_KEY = 'staffcore_user';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly api = inject(ApiService);
  private readonly router = inject(Router);

  // Restores logged-in user from localStorage on page refresh
  readonly currentUser = signal<AuthResponse | null>(this.loadStoredUser());

  login(credentials: AuthRequest): Observable<AuthResponse> {
    return this.api.post<AuthResponse>('user/login', credentials).pipe(
      tap((user: AuthResponse) => {
        this.currentUser.set(user);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      }),
    );
  }

  register(credentials: AuthRequest): Observable<AuthResponse> {
    return this.api.post<AuthResponse>('user/register', credentials);
  }

  logout(): void {
    this.currentUser.set(null);
    localStorage.removeItem(STORAGE_KEY);
    this.router.navigate(['/auth/login']);
  }

  private loadStoredUser(): AuthResponse | null {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as AuthResponse) : null;
  }
}
