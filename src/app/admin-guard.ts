import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const adminGuard: CanActivateFn = () => {
const route = inject(Router);
    const adminToken = localStorage.getItem('adminToken');
  if (adminToken !== 'admin has entered') {
    alert('Access denied! Please First Login!!!');
    route.navigate(['/login']);
    return false;
  }
  return true;
};
