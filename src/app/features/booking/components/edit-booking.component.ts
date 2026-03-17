import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { BookingService } from '../../../shared/services/booking.service';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { Booking } from '../../../shared/models/booking.model';

@Component({
  selector: 'app-edit-booking',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, SelectModule],
  templateUrl: './edit-booking.component.html'
})
export class EditBookingComponent {
  private readonly bookingService = inject(BookingService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly fb = inject(FormBuilder);

  statusOptions = ['Pending', 'Confirmed', 'Cancelled'];
  model: Booking | null = null;

  readonly form = this.fb.nonNullable.group({
    code: ['', Validators.required],
    route: ['', Validators.required],
    date: ['', Validators.required],
    passengerName: ['', Validators.required],
    status: ['Pending' as 'Pending' | 'Confirmed' | 'Cancelled', Validators.required]
  });

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    const booking = this.bookingService.get(id);
    this.model = booking ? { ...booking } : null;
    if (this.model) {
      this.form.patchValue({
        code: this.model.code,
        route: this.model.route,
        date: this.model.date,
        passengerName: this.model.passengerName,
        status: this.model.status
      });
    }
  }

  save(): void {
    if (!this.model) return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.bookingService.update(this.model.id, this.form.getRawValue());
    this.router.navigate(['/booking']);
  }

  cancel(): void {
    this.router.navigate(['/booking']);
  }
}

