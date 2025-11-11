// import { Routes } from '@angular/router';
// import { LoginComponent } from './auth/login/login.component';
// import { SignupComponent } from './auth/signup/signup.component';
// import { AdminComponent } from './dashboard/admin/admin.component';
// import { HrComponent } from './dashboard/hr/hr.component';
// import { EmployeeComponent } from './dashboard/employee/employee.component';
// import { AuthGuard } from './auth/auth.guard';
// import { RoleGuard } from './auth/role.guard';

// export const routes: Routes = [
//   { path: '', redirectTo: 'login', pathMatch: 'full' },
//   { path: 'login', component: LoginComponent },
//   { path: 'signup', component: SignupComponent },
//   // {
//   //   path: 'dashboard/admin',
//   //   component: AdminComponent,
//   //   canActivate: [AuthGuard, RoleGuard],
//   //   data: { role: 'Admin' },
//   // },
//   // {
//   //   path: 'dashboard/hr',
//   //   component: HrComponent,
//   //   canActivate: [AuthGuard, RoleGuard],
//   //   data: { role: 'HR' },
//   // },
//   // {
//   //   path: 'dashboard/employee',
//   //   component: EmployeeComponent,
//   //   canActivate: [AuthGuard, RoleGuard],
//   //   data: { role: 'Employee' },
//   // },

//   {
//   path: 'dashboard/admin',
//   component: AdminComponent,
//   // canActivate: [AuthGuard, RoleGuard],
//   // data: { role: 'Admin' }
// },
// {
//   path: 'dashboard/hr',
//   component: HrComponent,
//   // canActivate: [AuthGuard, RoleGuard],
//   // data: { role: 'HR' }
// },
// {
//   path: 'dashboard/employee',
//   component: EmployeeComponent,
//   // canActivate: [AuthGuard, RoleGuard],
//   // data: { role: 'Employee' }
// }

// ];


import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { SignupComponent } from './auth/signup/signup.component';
import { AdminComponent } from './dashboard/admin/admin.component';
import { HrComponent } from './dashboard/hr/hr.component';
import { EmployeeComponent } from './dashboard/employee/employee.component';
// import { AuthGuard } from './auth/auth.guard';
// import { RoleGuard } from './auth/role.guard';

export const routes: Routes = [
  // ✅ Auto-load Admin Dashboard (Org Chart) directly on app start
  { path: '', redirectTo: 'dashboard/admin', pathMatch: 'full' },

  // ✅ Keep login/signup routes if needed later
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },

  // ✅ Direct access dashboards (no guards for now)
  {
    path: 'dashboard/admin',
    component: AdminComponent,
    // canActivate: [AuthGuard, RoleGuard],
    // data: { role: 'Admin' },
  },
  {
    path: 'dashboard/hr',
    component: HrComponent,
    // canActivate: [AuthGuard, RoleGuard],
    // data: { role: 'HR' },
  },
  {
    path: 'dashboard/employee',
    component: EmployeeComponent,
    // canActivate: [AuthGuard, RoleGuard],
    // data: { role: 'Employee' },
  },

  // ✅ Optional: fallback route
  { path: '**', redirectTo: 'dashboard/admin' }
];


