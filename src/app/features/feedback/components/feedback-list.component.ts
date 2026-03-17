import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FeedbackService } from '../../../shared/services/feedback.service';
import { PCustomTableComponent, CustomTableColumn } from '../../../shared/components/p-custom-table/p-custom-table.component';

@Component({
  selector: 'app-feedback-list',
  standalone: true,
  imports: [CommonModule, ButtonModule, PCustomTableComponent],
  templateUrl: './feedback-list.component.html'
})
export class FeedbackListComponent {
  private readonly feedbackService = inject(FeedbackService);
  private readonly router = inject(Router);

  columns: CustomTableColumn[] = [
    { field: 'passengerName', header: 'Passenger' },
    { field: 'message', header: 'Message' },
    { field: 'rating', header: 'Rating' },
    { field: 'createdAt', header: 'Created At' }
  ];

  get tableData() {
    return this.feedbackService.list();
  }

  addFeedback(): void {
    this.router.navigate(['feedback', 'create']);
  }

  onView(row: any): void {
    this.router.navigate(['feedback', row.id, 'view']);
  }

  onEdit(row: any): void {
    this.router.navigate(['feedback', row.id, 'edit']);
  }

  onDelete(row: any): void {
    this.feedbackService.delete(row.id);
  }
}

