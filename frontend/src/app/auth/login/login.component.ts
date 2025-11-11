// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { Router } from '@angular/router';
// import { AuthService } from '../../services/auth.service';





// @Component({
//   selector: 'app-login',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   templateUrl: './login.component.html',
//   styleUrls: ['./login.component.css']
// })
// export class LoginComponent {
//   email = '';
//   password = '';
//   error = '';
//   loading = false;

//   constructor(private auth: AuthService, private router: Router) {}

//   login() {
//     this.loading = true;
//     this.error = '';

//     this.auth.login({ email: this.email, password: this.password }).subscribe({
//       next: (res: any) => {
//         localStorage.setItem('token', res.token);
//         localStorage.setItem('role', res.role);
//          localStorage.setItem('name', res.name);

//         // 
        
//         if (res.role === 'Admin') {
//   this.router.navigate(['/dashboard/admin']);
// } 
// else if (res.role === 'HR') {
//   this.router.navigate(['/dashboard/hr']);
// } 
// else {
//   // All other roles (Developer, Tester, Employee, etc.) use Employee dashboard
//   this.router.navigate(['/dashboard/employee']);
// }

//       },
//       error: (err: any) => {
//         this.error = err.error.message || 'Invalid credentials';
//         this.loading = false;
//       },
//     });
//   }





// }



import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email = '';
  password = '';
  error = '';
  loading = false;

  constructor(private auth: AuthService, private router: Router) {}

  // login() {
  //   this.loading = true;
  //   this.error = '';

  //   this.auth.login({ email: this.email, password: this.password }).subscribe({
  //     next: (res: any) => {
  //       this.loading = false;

  //       // ✅ Save only safe UI data (not token)
  //       if (res.name && res.role && res.email) {
  //         this.auth.saveUserInfo(res.name, res.role, res.email);
  //       }

  //       // ✅ Role-based navigation
  //       const role = res.role?.trim().toLowerCase();
  //       if (role === 'admin') {
  //         this.router.navigate(['/dashboard/admin']);
  //       } else if (role === 'hr') {
  //         this.router.navigate(['/dashboard/hr']);
  //       } else {
  //         this.router.navigate(['/dashboard/employee']);
  //       }
  //     },
  //     error: (err: any) => {
  //       this.error = err.error?.message || 'Invalid credentials';
  //       this.loading = false;
  //     }
  //   });
  // }




login() {
  this.loading = true;
  this.error = '';

  this.auth.login({ email: this.email, password: this.password }).subscribe({
    next: (res: any) => {
      this.loading = false;

      // ✅ Save safe UI info for guards & dashboard
      if (res.name && res.role && res.email) {
        this.auth.saveUserInfo(res.name, res.role, res.email);
      }

      // ✅ Role-based navigation (same as before)
      const role = (res.role || '').trim().toLowerCase();
      if (role === 'admin') {
        this.router.navigate(['/dashboard/admin']);
      } else if (role === 'hr') {
        this.router.navigate(['/dashboard/hr']);
      } else {
        this.router.navigate(['/dashboard/employee']);
      }
    },
    error: (err: any) => {
      this.error = err.error?.message || 'Invalid credentials';
      this.loading = false;
    }
  });
}
}
