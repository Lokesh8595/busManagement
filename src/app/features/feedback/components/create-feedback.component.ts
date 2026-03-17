import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { FeedbackService } from '../../../shared/services/feedback.service';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-create-feedback',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule],
  templateUrl: './create-feedback.component.html'
})
export class CreateFeedbackComponent {
  private readonly feedbackService = inject(FeedbackService);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);

  readonly form = this.fb.nonNullable.group({
    passengerName: ['', Validators.required],
    message: ['', Validators.required],
    rating: [5, [Validators.required, Validators.min(1), Validators.max(5)]]
  });

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const payload = {
      ...this.form.getRawValue(),
      createdAt: new Date().toISOString()
    };
    this.feedbackService.create(payload);
    this.router.navigate(['/feedback']);
  }

  cancel(): void {
    this.router.navigate(['/feedback']);
  }
}

