import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeList } from './employee-list';

describe('EmployeeList', () => {
  let component: EmployeeList;
  let fixture: ComponentFixture<EmployeeList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeList],
    }).compileComponents();

    fixture = TestBed.createComponent(EmployeeList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows only the employees on the selected page', () => {
    component.filteredEmployees = Array.from({ length: 12 }, (_, index) => ({
      name: `Employee ${index + 1}`,
    }));

    component.goToPage(2);

    expect(component.paginatedEmployees.map(employee => employee.name)).toEqual([
      'Employee 6',
      'Employee 7',
      'Employee 8',
      'Employee 9',
      'Employee 10',
    ]);
    expect(component.firstItemIndex).toBe(6);
    expect(component.lastItemIndex).toBe(10);
  });

  it('resets to the first page when filtering employees', () => {
    component.employees = [
      { name: 'Alice', employeeCode: 'EMP-1', email: 'alice@example.com', department: 'IT' },
      { name: 'Bob', employeeCode: 'EMP-2', email: 'bob@example.com', department: 'HR' },
    ];
    component.filteredEmployees = component.employees;
    component.currentPage = 2;
    component.searchText = 'Alice';
    component.selectedDept = 'All Departments';

    component.filterEmployees();

    expect(component.currentPage).toBe(1);
    expect(component.paginatedEmployees.map(employee => employee.name)).toEqual(['Alice']);
  });
});
