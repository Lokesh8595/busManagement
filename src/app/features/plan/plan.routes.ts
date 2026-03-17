import { Routes } from '@angular/router';
import { PlanListComponent } from './components/plan-list.component';
import { CreatePlanComponent } from './components/create-plan.component';
import { EditPlanComponent } from './components/edit-plan.component';
import { ViewPlanComponent } from './components/view-plan.component';

export const PLAN_ROUTES: Routes = [
  { path: '', component: PlanListComponent },
  { path: 'create', component: CreatePlanComponent },
  { path: ':id/edit', component: EditPlanComponent },
  { path: ':id/view', component: ViewPlanComponent }
];

