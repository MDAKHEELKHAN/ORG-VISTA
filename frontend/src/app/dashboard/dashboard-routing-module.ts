// import { NgModule } from '@angular/core';
// import { RouterModule, Routes } from '@angular/router';
// import { AdminComponent } from './admin/admin.component';
// import { HrComponent } from './hr/hr.component';
// import { EmployeeComponent } from './employee/employee.component';
// import { AuthGuard } from '../auth/auth.guard';
// import { RoleGuard } from '../auth/role.guard';

// const routes: Routes = [
//   {
//     path: 'admin',
//     component: AdminComponent,
//     canActivate: [AuthGuard, RoleGuard],
//     data: { roles: ['admin'] },
//   },
//   {
//     path: 'hr',
//     component: HrComponent,
//     canActivate: [AuthGuard, RoleGuard],
//     data: { roles: ['hr'] },
//   },
//   {
//     path: 'employee',
//     component: EmployeeComponent,
//     canActivate: [AuthGuard, RoleGuard],
//     data: { roles: ['employee'] },
//   },
// ];

// @NgModule({
//   imports: [RouterModule.forChild(routes)],
//   exports: [RouterModule],
// })
// export class DashboardRoutingModule {}



import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminComponent } from './admin/admin.component';
import { HrComponent } from './hr/hr.component';
import { EmployeeComponent } from './employee/employee.component';
import { AuthGuard } from '../auth/auth.guard';
import { RoleGuard } from '../auth/role.guard';

const routes: Routes = [
  {
    path: 'admin',
    component: AdminComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['Admin'] },
  },
  {
    path: 'hr',
    component: HrComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['HR'] },
  },
  {
    path: 'employee',
    component: EmployeeComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['Employee'] }, // ✅ covers Employee, Developer, Tester, etc.
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DashboardRoutingModule {}
