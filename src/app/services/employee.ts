import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject,Subject } from 'rxjs';
import { API_BASE_URL } from './api-base';


@Injectable({
  providedIn: 'root'
  
})

export class EmployeeService {

  apiUrl = `${API_BASE_URL}/employee`;

  // Share selected employee between components
  private selectedEmployeeSubject =
    new BehaviorSubject<any>(null);

  selectedEmployee$ =
    this.selectedEmployeeSubject.asObservable();

    //refresh grid
    private refreshGrid = new Subject<void>();
  refreshGrid$ = this.refreshGrid.asObservable();

  triggerRefresh() {
    this.refreshGrid.next();
  }
  //end

  constructor(private http: HttpClient) { }

  setSelectedEmployee(employee: any) {
    this.selectedEmployeeSubject.next(employee);
  }

  clearSelectedEmployee() {
    this.selectedEmployeeSubject.next(null);
  }

  getEmployees() {
    return this.http.get<any[]>(this.apiUrl);
  }

  getEmployee(id: number) {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  getMyProfile() {
    return this.http.get<any>(`${this.apiUrl}/me`);
  }

  addEmployee(employee: any) {
    return this.http.post(this.apiUrl, employee);
  }

  deleteEmployee(id: number) {
  return this.http.delete(
    `${this.apiUrl}/${id}`,
    { responseType: 'text' }
  );
}

  updateEmployee(id: number, employee: any) {
    return this.http.put(`${this.apiUrl}/${id}`, employee);
  }
}