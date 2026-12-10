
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
      import('./features/dashboard/pages/dashboard/dashboard')
        .then(m => m.Dashboard)
  },
  {
    path: 'employees',
    loadComponent: () =>
      import('./features/employees/pages/employee-list/employee-list')
        .then(m => m.EmployeeList)
  },
  {
    path: 'departments',
    loadComponent: () =>
      import('./features/departments/pages/department-list/department-list')
        .then(m => m.DepartmentList)
  },
  {
    path: 'interns',
    loadComponent: () =>
      import('./features/interns/interns')
        .then(m => m.Interns)
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];
