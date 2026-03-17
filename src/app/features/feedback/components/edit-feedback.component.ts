import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { FeedbackService } from '../../../shared/services/feedback.service';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Feedback } from '../../../shared/models/feedback.model';

@Component({
  selector: 'app-edit-feedback',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule],
  templateUrl: './edit-feedback.component.html'
})
export class EditFeedbackComponent {
  private readonly feedbackService = inject(FeedbackService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly fb = inject(FormBuilder);

  model: Feedback | null = null;

  readonly form = this.fb.nonNullable.group({
    passengerName: ['', Validators.required],
    message: ['', Validators.required],
    rating: [5, [Validators.required, Validators.min(1), Validators.max(5)]]
  });

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    const feedback = this.feedbackService.get(id);
    this.model = feedback ? { ...feedback } : null;
    if (this.model) {
      this.form.patchValue({
        passengerName: this.model.passengerName,
        message: this.model.message,
        rating: this.model.rating
      });
    }
  }

  save(): void {
    if (!this.model) return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.feedbackService.update(this.model.id, {
      ...this.form.getRawValue(),
      createdAt: this.model.createdAt
    });
    this.router.navigate(['/feedback']);
  }

  cancel(): void {
    this.router.navigate(['/feedback']);
  }
}

