import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  return auth.isAuthenticated ? true : router.createUrlTree(['/auth']);
};

export const loginGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  return auth.isAuthenticated ? router.createUrlTree(['/dashboard']) : true;
};

export const permissionGuard = (key: string): CanActivateFn => () => {
  const auth = inject(AuthService);
  return auth.can(key) ? true : inject(Router).createUrlTree([auth.isAuthenticated ? '/dashboard' : '/auth']);
};
