
import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../../../services/employee';
import { Subscription } from 'rxjs';
import { ToastrService } from 'ngx-toastr';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-employee-add',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './employee-add.html',
  styleUrl: './employee-add.css',
})
export class EmployeeAdd implements OnInit, OnDestroy {

  employee: any = {
    employeeCode: '',
    name: '',
    email: '',
    phone: '',
    department: '',
    salary: '',
    dateOfJoining: '',
    createdDate: new Date()
  };

  private employeeSubscription?: Subscription;

  constructor(private employeeService: EmployeeService,private toastr: ToastrService, private route: ActivatedRoute,private router: Router) { }
  

  // LOAD SELECTED EMPLOYEE
  ngOnInit() {

  this.employeeSubscription =
    this.employeeService.selectedEmployee$.subscribe(data => {

      if (data == null) {
        return;
      }

      this.employee = {
        ...data,
        dateOfJoining: data.dateOfJoining
          ? String(data.dateOfJoining).substring(0, 10)
          : ''
      };

      console.log('Employee loaded:', this.employee);

    });
}

  // SAVE OR UPDATE EMPLOYEE
  saveEmployee() {

    console.log('Employee Data:', this.employee);
    if (!this.employee.employeeCode) {
  alert('Employee Code is required');
  return;
}

if (!this.employee.name) {
  alert('Name is required');
  return;
}

if (!this.employee.email) {
  alert('Email is required');
  return;
}

if (!this.employee.department) {
  alert('Department is required');
  return;
}
if (!this.employee.phone) {
  alert('Phone Number is required');
  return;
}
if (!this.employee.salary) {
  alert('Salary is required');
  return;
}
if (!this.employee.dateOfJoining) {
  alert('Date of Joining is required');
  return;
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailPattern.test(this.employee.email)) {
  alert('Enter valid email');
  return;
}
if (!/^\d{10}$/.test(String(this.employee.phone ?? ''))) {
  alert('Phone must contain exactly 10 digits');
  return;
}

if (Number(this.employee.salary) <= 0) {
  alert('Salary should be greater than 0');
  return;
}

const joiningDate = new Date(this.employee.dateOfJoining);
const today = new Date();

if (joiningDate > today) {
  alert('Joining Date cannot be future date');
  return;
}


    let payload = {
      
        id: this.employee.id || 0,
        employeeCode: this.employee.employeeCode,
        name: this.employee.name,
        email: this.employee.email,
        phone: String(this.employee.phone || ''), // Phone Number -> String
        department: this.employee.department,
        salary: Number(this.employee.salary), // Salary String -> Number
        dateOfJoining: this.employee.dateOfJoining,
        createdDate: new Date().toISOString()
      
    };

    console.log('Sending Payload:', payload);

    // UPDATE EMPLOYEE
    if (this.employee.id) {
      this.employeeService.updateEmployee(
        this.employee.id,
        payload
      ).subscribe({

        next: (response) => {

          console.log(response);

          this.toastr.success(
            'Employee Updated Successfully',
            'Success'),
            this.employeeService.clearSelectedEmployee();
            
            setTimeout(() => {

            this.employeeService.triggerRefresh();
             this.resetForm();
            this.router.navigate(['/list-employees']);
          }, 500);
        },
          

        error: (err) => {

          console.error(err);

          alert('Update Failed: ' + JSON.stringify(err.error));

        }

      });

    }

    // INSERT EMPLOYEE
    else {

      this.employeeService.addEmployee(payload)
        .subscribe({

          next: (response) => {
          this.toastr.success('Employee Inserted Successfully','Success');
            this.employeeService.clearSelectedEmployee();
            
            setTimeout(() => {

            this.employeeService.triggerRefresh();
             this.resetForm();
            this.router.navigate(['/list-employees']);
          }, 2000);
            
          },

          error: (err) => {

            console.error(err);
            this.toastr.error('Save Failed','Error'+JSON.stringify(err.error));

           // alert('Save Failed: ' + JSON.stringify(err.error));

          }

        });

    }

  }

  limitPhoneInput(event: Event): void {
    const input = event.target;
    if (!(input instanceof HTMLInputElement)) {
      return;
    }

    const digits = input.value.replace(/\D/g, '').slice(0, 10);
    input.value = digits;
    this.employee.phone = digits;
  }

  // RESET FORM
  resetForm() {

    this.employee = {
      employeeCode: '',
      name: '',
      email: '',
      phone: '',
      department: '',
      salary: '',
      dateOfJoining: '',
      createdDate: new Date()
    };

  }
  cancel() {
  this.employeeService.clearSelectedEmployee();

    // Form ni empty chey - nee resetForm ye vaduthunna
    this.resetForm();
}


  ngOnDestroy() {

    this.employeeSubscription?.unsubscribe();

  }


}
