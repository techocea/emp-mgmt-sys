import { Routes } from '@angular/router';
import { EmployeeList } from './components/employee-list/employee-list';
import { CreateEmployee } from './components/create-employee/create-employee';

export const DASHBOARD_ROUTES: Routes = [
  {
    path: '',
    component: EmployeeList,
  },
  {
    path: 'employees/create',
    component: CreateEmployee,
  },
];
