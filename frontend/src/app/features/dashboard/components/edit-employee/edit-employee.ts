import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-edit-employee',
  styleUrl: './edit-employee.css',
  templateUrl: './edit-employee.html',
})
export class EditEmployee {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly employeeService = inject(EmployeeService);

  private employeeId = 0;
  readonly isSubmitting = signal(false);
  readonly errorMessage = signal<string | null>(null);

  readonly employeeForm = this.fb.nonNullable.group({
    id: [0],
    name: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    city: ['', [Validators.required]],
    phone: ['', [Validators.required]],
  });

  ngOnInit(): void {
    this.employeeId = Number(this.route.snapshot.paramMap.get('id'));
    this.employeeService.getEmployeeById(this.employeeId).subscribe({
      next: (employee) => {
        this.employeeForm.patchValue(employee);
      },
      error: (err) => {
        console.error('Failed to load employee:', err);
        this.errorMessage.set(err.error?.message || 'Failed to load employee.');
      },
    });
  }

  onSubmit(): void {
    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    this.errorMessage.set(null);

    this.employeeService
      .updateEmployee(this.employeeId, this.employeeForm.getRawValue())
      .subscribe({
        next: (data) => {
          console.log('Employee updated successfully', data);
          this.isSubmitting.set(false);
          this.router.navigate(['/']);
        },
        error: (err) => {
          console.error('Error updating employee', err);
          this.isSubmitting.set(false);
          this.errorMessage.set(
            err.error?.message || 'Failed to update employee. Please try again.',
          );
        },
      });
  }
}
