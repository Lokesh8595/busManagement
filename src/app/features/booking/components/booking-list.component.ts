import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { BookingService } from '../../../shared/services/booking.service';
import { PCustomTableComponent, CustomTableColumn } from '../../../shared/components/p-custom-table/p-custom-table.component';

@Component({
  selector: 'app-booking-list',
  standalone: true,
  imports: [CommonModule, ButtonModule, PCustomTableComponent],
  templateUrl: './booking-list.component.html'
})
export class BookingListComponent {
  private readonly bookingService = inject(BookingService);
  private readonly router = inject(Router);

  columns: CustomTableColumn[] = [
    { field: 'code', header: 'Code' },
    { field: 'route', header: 'Route' },
    { field: 'date', header: 'Date' },
    { field: 'passengerName', header: 'Passenger' },
    { field: 'status', header: 'Status' }
  ];

  get tableData() {
    return this.bookingService.list();
  }

  addBooking(): void {
    this.router.navigate(['booking', 'create']);
  }

  onView(row: any): void {
    this.router.navigate(['booking', row.id, 'view']);
  }

  onEdit(row: any): void {
    this.router.navigate(['booking', row.id, 'edit']);
  }

  onDelete(row: any): void {
    this.bookingService.delete(row.id);
  }
}

