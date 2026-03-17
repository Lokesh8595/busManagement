import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login.component';
import { LayoutShellComponent } from './layout/layout-shell.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: 'auth',
    children: [
      {
        path: 'login',
        component: LoginComponent
      },
      {
        path: '**',
        redirectTo: 'login'
      }
    ]
  },
  {
    path: '',
    canActivate: [authGuard],
    component: LayoutShellComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'dashboard'
      },
      {
        path: 'dashboard',
        loadChildren: () =>
          import('./features/dashboard/dashboard.routes').then((m) => m.DASHBOARD_ROUTES)
      },
      {
        path: 'staff',
        loadChildren: () => import('./features/staff/staff.routes').then((m) => m.STAFF_ROUTES)
      },
      {
        path: 'passenger',
        loadChildren: () =>
          import('./features/passenger/passenger.routes').then((m) => m.PASSENGER_ROUTES)
      },
      {
        path: 'booking',
        loadChildren: () =>
          import('./features/booking/booking.routes').then((m) => m.BOOKING_ROUTES)
      },
      {
        path: 'plan',
        loadChildren: () => import('./features/plan/plan.routes').then((m) => m.PLAN_ROUTES)
      },
      {
        path: 'feedback',
        loadChildren: () =>
          import('./features/feedback/feedback.routes').then((m) => m.FEEDBACK_ROUTES)
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'auth/login'
  }
];
