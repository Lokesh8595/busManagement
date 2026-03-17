import { Routes } from '@angular/router';
import { PassengerListComponent } from './components/passenger-list.component';
import { CreatePassengerComponent } from './components/create-passenger.component';
import { EditPassengerComponent } from './components/edit-passenger.component';
import { ViewPassengerComponent } from './components/view-passenger.component';

export const PASSENGER_ROUTES: Routes = [
  { path: '', component: PassengerListComponent },
  { path: 'create', component: CreatePassengerComponent },
  { path: ':id/edit', component: EditPassengerComponent },
  { path: ':id/view', component: ViewPassengerComponent }
];

