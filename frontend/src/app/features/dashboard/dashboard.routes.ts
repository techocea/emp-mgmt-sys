import { Routes } from '@angular/router';
import { EmployeeList } from './components/employee-list/employee-list';
import { CreateEmployee } from './components/create-employee/create-employee';
import { EditEmployee } from './components/edit-employee/edit-employee';

export const DASHBOARD_ROUTES: Routes = [
  {
    path: '',
    component: EmployeeList,
  },
  {
    path: 'employees/create',
    component: CreateEmployee,
  },
  {
    path: 'employees/edit/:id',
    component: EditEmployee,
  },
];
