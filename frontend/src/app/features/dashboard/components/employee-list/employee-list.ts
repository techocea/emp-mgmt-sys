import { Component, inject, OnInit } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee.model';
import { Observable } from 'rxjs';
import { RouterLink } from '@angular/router';

@Component({
  imports: [AsyncPipe, RouterLink],
  selector: 'app-employee-list',
  styleUrl: './employee-list.css',
  templateUrl: './employee-list.html',
})
export class EmployeeList implements OnInit {
  private readonly employeeService = inject(EmployeeService);

  employees$!: Observable<Employee[]>;

  ngOnInit(): void {
    this.getEmployees();
  }

  getEmployees(): void {
    this.employees$ = this.employeeService.getEmployees();
  }

  onDelete(id: number): void {
    if (!confirm('Are you sure you want to delete this employee?')) {
      return;
    }

    this.employeeService.deleteEmployee(id).subscribe({
      next: () => {
        this.getEmployees();
      },
      error: (err) => {
        console.error('Delete failed:', err);
        alert(err.error?.message || 'Failed to delete employee.');
      },
    });
  }
}
