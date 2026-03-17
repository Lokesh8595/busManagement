import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FeedbackService } from '../../../shared/services/feedback.service';
import { ButtonModule } from 'primeng/button';
import { Feedback } from '../../../shared/models/feedback.model';

@Component({
  selector: 'app-view-feedback',
  standalone: true,
  imports: [CommonModule, ButtonModule],
  templateUrl: './view-feedback.component.html'
})
export class ViewFeedbackComponent {
  private readonly feedbackService = inject(FeedbackService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  feedback: Feedback | null = null;

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.feedback = this.feedbackService.get(id) ?? null;
  }

  back(): void {
    this.router.navigate(['/feedback']);
  }
}

