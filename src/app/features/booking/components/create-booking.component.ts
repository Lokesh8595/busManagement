import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { BookingService } from '../../../shared/services/booking.service';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';

@Component({
  selector: 'app-create-booking',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, SelectModule],
  templateUrl: './create-booking.component.html'
})
export class CreateBookingComponent {
  private readonly bookingService = inject(BookingService);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);

  statusOptions = ['Pending', 'Confirmed', 'Cancelled'];

  readonly form = this.fb.nonNullable.group({
    code: ['', Validators.required],
    route: ['', Validators.required],
    date: ['', Validators.required],
    passengerName: ['', Validators.required],
    status: ['Pending' as 'Pending' | 'Confirmed' | 'Cancelled', Validators.required]
  });

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.bookingService.create(this.form.getRawValue());
    this.router.navigate(['/booking']);
  }

  cancel(): void {
    this.router.navigate(['/booking']);
  }
}

