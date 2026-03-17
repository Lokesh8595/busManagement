import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { StaffService } from '../../../shared/services/staff.service';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-create-staff',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule],
  templateUrl: './create-staff.component.html'
})
export class CreateStaffComponent {
  private readonly staffService = inject(StaffService);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);

  readonly form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    role: ['', Validators.required],
    email: ['', [Validators.email]],
    mobile: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(15)]]
  });

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.staffService.createStaff(this.form.getRawValue());
    this.router.navigate(['/staff']);
  }

  cancel(): void {
    this.router.navigate(['/staff']);
  }
}

