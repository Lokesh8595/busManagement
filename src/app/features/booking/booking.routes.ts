import { Routes } from '@angular/router';
import { BookingListComponent } from './components/booking-list.component';
import { CreateBookingComponent } from './components/create-booking.component';
import { EditBookingComponent } from './components/edit-booking.component';
import { ViewBookingComponent } from './components/view-booking.component';

export const BOOKING_ROUTES: Routes = [
  { path: '', component: BookingListComponent },
  { path: 'create', component: CreateBookingComponent },
  { path: ':id/edit', component: EditBookingComponent },
  { path: ':id/view', component: ViewBookingComponent }
];

