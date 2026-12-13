import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../../services/employee';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './reports.html',
  styleUrl: './reports.css'
})
export class Reports implements OnInit {

  totalEmployees = 0;
  totalSalary = 0;
  highestSalary = 0;
  lowestSalary = 0;
  averageSalary = 0;

  isLoading = true;

  constructor(private employeeService: EmployeeService) { }

  ngOnInit(): void {

    this.employeeService.getEmployees()
      .subscribe((data: any[]) => {

        this.totalEmployees = data.length;

        const salaries = data.map(x => Number(x.salary));

        this.totalSalary =
          salaries.reduce((a, b) => a + b, 0);

        this.highestSalary =
          Math.max(...salaries);

        this.lowestSalary =
          Math.min(...salaries);

        this.averageSalary =
          Math.round(this.totalSalary / this.totalEmployees);

          this.isLoading = false;

      });

  }
}