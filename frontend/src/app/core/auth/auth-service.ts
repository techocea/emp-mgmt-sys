import { Injectable, inject, signal } from '@angular/core';
import { ApiService } from '../services/api-service';
import { Router } from '@angular/router';
import { AuthRequest, AuthResponse } from '../models/auth.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly api = inject(ApiService);
  private readonly router = inject(Router);

  // Holds the logged-in user in memory (null when logged out)
  readonly currentUser = signal<AuthResponse | null>(null);

  login(credentials: AuthRequest): Observable<AuthResponse> {
    return this.api.post<AuthResponse>('user/login', credentials);
  }

  register(credentials: AuthRequest): Observable<AuthResponse> {
    return this.api.post<AuthResponse>('user/register', credentials);
  }

  logout(): void {
    this.currentUser.set(null);
    this.router.navigate(['/auth/login']);
  }
}
