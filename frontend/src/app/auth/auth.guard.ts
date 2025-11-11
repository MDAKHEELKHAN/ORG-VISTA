// import { Injectable } from '@angular/core';
// import { CanActivate, Router } from '@angular/router';

// @Injectable({ providedIn: 'root' })
// export class AuthGuard implements CanActivate {
//   constructor(private router: Router) {}

//   canActivate(): boolean {
//     const token = localStorage.getItem('token');
//     if (!token) {
//       this.router.navigate(['/login']);
//       return false;
//     }
//     return true;
//   }
// }



// src/app/guards/auth.guard.ts

// import { Injectable } from '@angular/core';
// import { CanActivate, Router } from '@angular/router';

// @Injectable({ providedIn: 'root' })
// export class AuthGuard implements CanActivate {
//   constructor(private router: Router) {}

//   canActivate(): boolean {
//     const role = localStorage.getItem('role');
//     const name = localStorage.getItem('name');
//     const email = localStorage.getItem('email');

//     if (role && name && email) {
//       return true; // ✅ logged in
//     }

//     this.router.navigate(['/login']);
//     return false;
//   }
// }


import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(): boolean {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    const name = localStorage.getItem('name');
    const email = localStorage.getItem('email');

    // ✅ Only allow if token and user info exist
    if (token && role && name && email) {
      return true;
    }

    // ❌ No token or missing data → back to login
    this.router.navigate(['/login']);
    return false;
  }
}
