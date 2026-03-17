import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PlanService } from '../../../shared/services/plan.service';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Plan } from '../../../shared/models/plan.model';

@Component({
  selector: 'app-edit-plan',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule],
  templateUrl: './edit-plan.component.html'
})
export class EditPlanComponent {
  private readonly planService = inject(PlanService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly fb = inject(FormBuilder);

  model: Plan | null = null;

  readonly form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    description: ['', Validators.required],
    price: [0, [Validators.required, Validators.min(0)]],
    active: [true]
  });

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    const plan = this.planService.get(id);
    this.model = plan ? { ...plan } : null;
    if (this.model) {
      this.form.patchValue({
        name: this.model.name,
        description: this.model.description,
        price: this.model.price,
        active: this.model.active
      });
    }
  }

  save(): void {
    if (!this.model) return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.planService.update(this.model.id, this.form.getRawValue());
    this.router.navigate(['/plan']);
  }

  cancel(): void {
    this.router.navigate(['/plan']);
  }
}

