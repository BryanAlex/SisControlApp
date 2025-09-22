import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const token = localStorage.getItem('token');

  if (token) {
    // Usuario autenticado
    return true;
  } else {
    // Redirigir al login
    router.navigate(['/login']);
    return false;
  }
};