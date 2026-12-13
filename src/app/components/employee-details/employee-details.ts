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

    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.employeeService.getEmployees()
      .subscribe((data: any[]) => {

        console.log('Route ID:', id);
        console.log('Employees:', data);

        //this.employee = data.find(x => x.id === id);
        this.employee = data.find(x => Number(x.id) === Number(id));
        console.log('Found Employee:', this.employee);

        this.cdr.detectChanges();

      });
  }
  back() {
  this.router.navigate(['/list-employees']);
}
}