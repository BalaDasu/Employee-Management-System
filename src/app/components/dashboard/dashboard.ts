import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { EmployeeService } from '../../services/employee';
import { BaseChartDirective } from 'ng2-charts';

import {
  Chart,
  registerables,
  ChartConfiguration
} from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [BaseChartDirective],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  totalEmployees = 0;
  itEmployees = 0;
  hrEmployees = 0;
  financeEmployees = 0;

  isLoading = true;

  public barChartData: ChartConfiguration<'bar'>['data'] = {
    labels: ['IT', 'HR', 'Finance'],
    datasets: [
      {
        label: 'Employees',
        data: [0, 0, 0],
        backgroundColor: [
          '#1976d2',
          '#4caf50',
          '#ff9800'
        ]
      }
    ]
  };

  public barChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true
  };

  constructor(
    private employeeService: EmployeeService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    this.employeeService.getEmployees()
      .subscribe((data: any[]) => {

        this.totalEmployees = data.length;

        this.itEmployees =
          data.filter(x => x.department === 'IT').length;

        this.hrEmployees =
          data.filter(x => x.department === 'HR').length;

        this.financeEmployees =
          data.filter(x => x.department === 'Finance').length;

        this.barChartData.datasets[0].data = [
          this.itEmployees,
          this.hrEmployees,
          this.financeEmployees
        ];

        this.isLoading = false;

        this.cdr.detectChanges();

      });

  }
}