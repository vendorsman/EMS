import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./features/dashboard/dashboard')
        .then(m => m.Dashboard)
  },
  {
    path: 'employees',
    loadComponent: () =>
      import('./features/employees/employee-list')
        .then(m => m.EmployeeList)
  },
  {
    path: 'department',
    loadComponent: () =>
      import('./features/department/department-list')
        .then(m => m.DepartmentList)
  },
  {
    path: 'interns',
    loadComponent: () =>
      import('./features/interns/interns')
        .then(m => m.Interns)
  },
  {
    path: 'attendance',
    loadComponent: () =>
      import('./features/attendance/attendance')
        .then(m => m.AttendanceComponent)
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];
