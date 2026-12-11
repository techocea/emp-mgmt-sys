import { Routes } from '@angular/router';
import { EmployeeList } from './components/employee-list/employee-list';

export const DASHBOARD_ROUTES: Routes = [
  {
    path: '',
    component: EmployeeList,
  },
];
