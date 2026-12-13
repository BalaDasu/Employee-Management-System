import { Routes } from '@angular/router';
import { EmployeeAdd } from './components/employees/employee-add/employee-add';
import { EmployeeList } from './components/employees/employee-list/employee-list';
import { Dashboard } from './components/dashboard/dashboard';
import { Login } from './components/login/login';
import { authGuard } from './guards/auth-guard';
import { Reports } from './components/reports/reports';
import { EmployeeDetails } from './components/employee-details/employee-details';

export const routes: Routes = [
  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [authGuard]
  },  
  {
    path: 'create-employee',
    component: EmployeeAdd,
    canActivate: [authGuard]
  },
  {
    path: 'list-employees',
    component: EmployeeList,
    canActivate: [authGuard]
  },
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
  path: 'login',
  component: Login
},
{
  path: 'reports',
  component: Reports,
  canActivate: [authGuard]
},
{
  path: 'employee/:id',
  component: EmployeeDetails,
  canActivate: [authGuard]
},

  
];
