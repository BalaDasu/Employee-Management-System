import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const authService = inject(AuthService);

  if (!authService.isLoggedIn()) {
    return router.createUrlTree(['/login']);
  }

  const role = authService.getRole();
  const allowedRoles = route.data['roles'] as string[] | undefined;
  if (Array.isArray(allowedRoles) && (!role || !allowedRoles.includes(role))) {
    return router.createUrlTree(['/dashboard']);
  }

  return true;
};
