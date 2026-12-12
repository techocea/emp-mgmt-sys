import { inject, Injectable } from '@angular/core';
import { ApiService } from '../../../core/services/api-service';
import { Observable } from 'rxjs';
import { CreateEmployeeRequest, Employee } from '../models/employee.model';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  private readonly api = inject(ApiService);

  getEmployees(): Observable<Employee[]> {
    return this.api.get<Employee[]>('employee/getEmployees');
  }

  getEmployeeById(id: number): Observable<Employee> {
    return this.api.get<Employee>(`employee/getEmployeeById/${id}`);
  }

  createEmployee(payload: CreateEmployeeRequest): Observable<Employee> {
    return this.api.post<Employee>('employee/createEmployee', payload);
  }

  updateEmployee(id: number, payload: CreateEmployeeRequest): Observable<Employee> {
    return this.api.put<Employee>(`employee/updateEmployee/${id}`, payload);
  }

  deleteEmployee(id: number): Observable<void> {
    return this.api.delete<void>(`employee/deleteEmployee/${id}`);
  }
}
