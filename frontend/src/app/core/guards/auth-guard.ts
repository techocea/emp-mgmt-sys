import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../auth/auth-service';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.currentUser()) {
    return true;
  }

  return router.createUrlTree(['/auth/login']);
};
