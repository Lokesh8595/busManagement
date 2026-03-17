import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { StaffService } from '../../../shared/services/staff.service';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Staff } from '../../../shared/models/staff.model';

@Component({
  selector: 'app-edit-staff',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule],
  templateUrl: './edit-staff.component.html'
})
export class EditStaffComponent {
  private readonly staffService = inject(StaffService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly fb = inject(FormBuilder);

  model: Staff | null = null;

  readonly form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    role: ['', Validators.required],
    email: ['', [Validators.email]],
    mobile: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(15)]]
  });

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    const staff = this.staffService.getStaff(id);
    this.model = staff ? { ...staff } : null;
    if (this.model) {
      this.form.patchValue({
        name: this.model.name,
        role: this.model.role,
        email: this.model.email,
        mobile: this.model.mobile
      });
    }
  }

  save(): void {
    if (!this.model) return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.staffService.updateStaff(this.model.id, this.form.getRawValue());
    this.router.navigate(['/staff']);
  }

  cancel(): void {
    this.router.navigate(['/staff']);
  }
}

