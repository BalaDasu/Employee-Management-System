import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from '../../services/employee';
import { CommonModule,DecimalPipe } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';


@Component({
  selector: 'app-employee-details',
  standalone: true,
  imports: [CommonModule,DecimalPipe],
  templateUrl: './employee-details.html',
  styleUrl: './employee-details.css'
})
export class EmployeeDetails implements OnInit {

  employee: any = null;

  constructor(
    private route: ActivatedRoute,
    private employeeService: EmployeeService,
    private cdr: ChangeDetectorRef,
    private router: Router
    
  ) {}

  ngOnInit(): void {
  const request = this.route.snapshot.data['ownProfile']
    ? this.employeeService.getMyProfile()
    : this.employeeService.getEmployee(
        Number(this.route.snapshot.paramMap.get('id'))
      );

  request.subscribe({
    next: employee => {
      this.employee = employee;
      this.cdr.detectChanges();
    },
    error: error => {
      console.error('Error loading employee details', error);
    }
  });
  }

  back() {
  this.router.navigate(
    this.route.snapshot.data['ownProfile']
      ? ['/dashboard']
      : ['/list-employees']
  );
}
}