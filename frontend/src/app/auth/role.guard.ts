


// import { Injectable } from '@angular/core';
// import { CanActivate, ActivatedRouteSnapshot, Router } from '@angular/router';
// import { AuthService } from '../services/auth.service';

// @Injectable({ providedIn: 'root' })
// export class RoleGuard implements CanActivate {
//   constructor(private authService: AuthService, private router: Router) {}

//   canActivate(route: ActivatedRouteSnapshot): boolean {
//     const allowedRoles: string[] = route.data['roles'] || [route.data['role']];
//     const userRole = this.authService.getUserRole();

//     if (!userRole) {
//       this.router.navigate(['/login']);
//       return false;
//     }

//     const normalizedRole = userRole.trim().toLowerCase();

//     // Admin route
//     if (normalizedRole === 'admin' && allowedRoles.map(r => r.toLowerCase()).includes('admin')) {
//       return true;
//     }

//     // HR route
//     if (normalizedRole === 'hr' && allowedRoles.map(r => r.toLowerCase()).includes('hr')) {
//       return true;
//     }

//     // Any other role → employee dashboard
//     if (
//       allowedRoles.map(r => r.toLowerCase()).includes('employee') &&
//       normalizedRole !== 'admin' &&
//       normalizedRole !== 'hr'
//     ) {
//       return true;
//     }

//     this.router.navigate(['/login']);
//     return false;
//   }
// }

import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class RoleGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const allowedRoles: string[] = route.data['roles'] || [route.data['role']];
    const userRole = localStorage.getItem('role');

    if (!userRole) {
      this.router.navigate(['/login']);
      return false;
    }

    const normalizedRole = userRole.trim().toLowerCase();
    const allowed = allowedRoles.map(r => r.toLowerCase());

    if (allowed.includes(normalizedRole)) {
      return true;
    }

    this.router.navigate(['/login']);
    return false;
  }
}
