import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { BookingService } from '../../../shared/services/booking.service';
import { ButtonModule } from 'primeng/button';
import { Booking } from '../../../shared/models/booking.model';

@Component({
  selector: 'app-view-booking',
  standalone: true,
  imports: [CommonModule, ButtonModule],
  templateUrl: './view-booking.component.html'
})
export class ViewBookingComponent {
  private readonly bookingService = inject(BookingService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  booking: Booking | null = null;

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.booking = this.bookingService.get(id) ?? null;
  }

  back(): void {
    this.router.navigate(['/booking']);
  }
}

