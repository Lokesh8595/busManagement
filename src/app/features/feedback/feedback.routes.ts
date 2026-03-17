import { Routes } from '@angular/router';
import { FeedbackListComponent } from './components/feedback-list.component';
import { CreateFeedbackComponent } from './components/create-feedback.component';
import { EditFeedbackComponent } from './components/edit-feedback.component';
import { ViewFeedbackComponent } from './components/view-feedback.component';

export const FEEDBACK_ROUTES: Routes = [
  { path: '', component: FeedbackListComponent },
  { path: 'create', component: CreateFeedbackComponent },
  { path: ':id/edit', component: EditFeedbackComponent },
  { path: ':id/view', component: ViewFeedbackComponent }
];

