import { CanActivateFn } from '@angular/router';
import { Auth } from './auth';
import { Router } from '@angular/router';
import { inject } from '@angular/core';

export const roleGuard: CanActivateFn = (route, state) => {
  const auth = inject(Auth);
  const router = inject(Router);
  if (!auth.hasRole(route.data['role'])) {
    router.navigate(['/home']);
    return false;
  }
  return true;
};
