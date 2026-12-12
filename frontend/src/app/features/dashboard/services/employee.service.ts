import { inject, Injectable } from '@angular/core';
import { ApiService } from '../../../core/services/api-service';
import { Observable } from 'rxjs';
import { Employee } from '../models/employee.model';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  private readonly api = inject(ApiService);

  getEmployees(): Observable<Employee[]> {
    return this.api.get<Employee[]>('employee/getEmployees');
  }
}
