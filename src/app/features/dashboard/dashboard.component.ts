import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { StaffService } from '../../shared/services/staff.service';
import { BookingService } from '../../shared/services/booking.service';
import { PlanService } from '../../shared/services/plan.service';
import { FeedbackService } from '../../shared/services/feedback.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, CardModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  private readonly staff = inject(StaffService);
  private readonly booking = inject(BookingService);
  private readonly plan = inject(PlanService);
  private readonly feedback = inject(FeedbackService);

  readonly totalStaff = computed(() => this.staff.listStaff().length);
  readonly totalPassengers = computed(() => this.staff.listPassengers().length);
  readonly totalBookings = computed(() => this.booking.list().length);
  readonly activePlans = computed(() => this.plan.list().filter((p) => p.active).length);
  readonly latestFeedback = computed(() => this.feedback.list().slice(0, 3));
}

