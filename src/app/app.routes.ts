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
    canActivate: [authGuard],
    data: { roles: ['Admin', 'HR', 'Manager', 'Employee'] }
  },  
  {
    path: 'create-employee',
    component: EmployeeAdd,
    canActivate: [authGuard],
    data: { roles: ['Admin', 'HR'] }
  },
  {
    path: 'list-employees',
    component: EmployeeList,
    canActivate: [authGuard],
    data: { roles: ['Admin', 'HR', 'Manager'] }
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
  path: 'login',
  component: Login
},
{
  path: 'reports',
  component: Reports,
  canActivate: [authGuard],
  data: { roles: ['Admin', 'HR', 'Manager'] }
},
{
  path: 'employee/:id',
  component: EmployeeDetails,
  canActivate: [authGuard],
  data: { roles: ['Admin', 'HR', 'Manager'] }
},
{
  path: 'my-profile',
  component: EmployeeDetails,
  canActivate: [authGuard],
  data: { roles: ['Employee'], ownProfile: true }
},

  
];
