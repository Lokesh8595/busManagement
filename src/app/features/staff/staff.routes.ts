import { Routes } from '@angular/router';
import { StaffListComponent } from './components/staff-list.component';
import { CreateStaffComponent } from './components/create-staff.component';
import { EditStaffComponent } from './components/edit-staff.component';
import { ViewStaffComponent } from './components/view-staff.component';

export const STAFF_ROUTES: Routes = [
  {
    path: '',
    component: StaffListComponent
  },
  {
    path: 'create',
    component: CreateStaffComponent
  },
  {
    path: ':id/edit',
    component: EditStaffComponent
  },
  {
    path: ':id/view',
    component: ViewStaffComponent
  }
];

