import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { EmployeeService } from '../../../services/employee';
import { FormsModule } from '@angular/forms';
import { ChangeDetectorRef } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { RouterLink } from '@angular/router';
import { getCurrentRole } from '../../../auth';

imports: [
  CommonModule,
  FormsModule,
  RouterLink
]

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule,FormsModule,RouterLink],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css'
})
export class EmployeeList implements OnInit {

  role = getCurrentRole();
  canEditEmployees = this.role === 'Admin' || this.role === 'HR';
  canDeleteEmployees = this.role === 'Admin';
  employees: any[] = [];
  filteredEmployees: any[] = [];  
  searchText: string = '';
  selectedDept: string = '';
  // Pagination
  currentPage = 1;
  pageSize = 5;
  //sorting
  sortDirection = true;

  get paginatedEmployees(): any[] {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    return this.filteredEmployees.slice(startIndex, startIndex + this.pageSize);
  }

  get pageNumbers(): number[] {
    return Array.from(
      { length: Math.ceil(this.filteredEmployees.length / this.pageSize) },
      (_, index) => index + 1
    );
  }

  get firstItemIndex(): number {
    return this.filteredEmployees.length === 0
      ? 0
      : (this.currentPage - 1) * this.pageSize + 1;
  }

  get lastItemIndex(): number {
    return Math.min(this.currentPage * this.pageSize, this.filteredEmployees.length);
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.pageNumbers.length) {
      this.currentPage = page;
    }
  }

  previousPage(): void {
    this.goToPage(this.currentPage - 1);
  }

  nextPage(): void {
    this.goToPage(this.currentPage + 1);
  }

   filterEmployees() {

    this.filteredEmployees = this.employees.filter(emp => {

    const matchesSearch =
      !this.searchText ||
      emp.name?.toLowerCase().includes(this.searchText.toLowerCase()) ||
      emp.employeeCode?.toLowerCase().includes(this.searchText.toLowerCase()) ||
      emp.email?.toLowerCase().includes(this.searchText.toLowerCase());

    const matchesDept =
      this.selectedDept === 'All Departments' ||
      emp.department === this.selectedDept;

    return matchesSearch && matchesDept;
  });
  this.currentPage = 1;
}

  constructor(
    private employeeService: EmployeeService,
    private router: Router,
     private cdr: ChangeDetectorRef,
     private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.loadEmployees();
    //  REFRESH GRID
    this.employeeService.refreshGrid$.subscribe(() => {
      console.log('Refresh Grid!');
      this.loadEmployees();
    });
  }

  loadEmployees() {
    this.employeeService.getEmployees()
      .subscribe({
        next: (data: any) => {
          console.log(data);
          this.employees = [...data];
          this.selectedDept = 'All Departments';
          this.filterEmployees();
          console.log('Grid Reloaded:', this.employees);
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error('Error loading employees', err);
        }
      });
  }
  
deleteEmployee(id: number) {
  if (!this.canDeleteEmployees) {
    this.toastr.error('You do not have permission to delete employees.', 'Access denied');
    return;
  }

  if (confirm('Are you sure you want to delete this employee?')) {

    this.employeeService.deleteEmployee(id)
      .subscribe({

        next: (response) => {

          console.log('DELETE SUCCESS:', response);
          this.toastr.success('Employee Deleted Successfully', 'Success');
           this.loadEmployees();
           this.cdr.detectChanges();
          this.employees = this.employees.filter(
            emp => emp.id !== id
          );        

        },

        error: (err) => {

          console.error('DELETE ERROR STATUS:', err.status);
          console.error('DELETE ERROR BODY:', err.error);
          console.error('DELETE ERROR MESSAGE:', err.message);

          alert('Delete API returned an error. Check Console.');

        }

      });
  }

}

//edit code
  editEmployee(emp: any) {
  if (!this.canEditEmployees) {
    this.toastr.error('You do not have permission to edit employees.', 'Access denied');
    return;
  }

  console.log('Selected Employee:', emp);
  // setTimeout(() => {
     this.employeeService.setSelectedEmployee(emp);
    this.router.navigate(['/create-employee']);
  // }, 0);
}
//Export excel 
exportToExcel() {

  const worksheet = XLSX.utils.json_to_sheet(
    this.filteredEmployees
  );

  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(
    workbook,
    worksheet,
    'Employees'
  );

  XLSX.writeFile(
    workbook,
    'Employees.xlsx'
  );
}
//import pdf data
exportToPDF() {

  const doc = new jsPDF();

  autoTable(doc, {
    head: [['Code', 'Name', 'Email', 'Department', 'Phone', 'Salary']],
    body: this.filteredEmployees.map(emp => [
      emp.employeeCode,
      emp.name,
      emp.email,
      emp.department,
      emp.phone,
      emp.salary
    ])
  });

  doc.save('Employees.pdf');
}
//sort by name all
sortBy(column: string) {

  this.filteredEmployees.sort((a, b) => {

    const valueA = a[column];
    const valueB = b[column];

    if (valueA < valueB) {
      return this.sortDirection ? -1 : 1;
    }

    if (valueA > valueB) {
      return this.sortDirection ? 1 : -1;
    }

    return 0;
  });

  this.sortDirection = !this.sortDirection;
}
}
