import { Routes } from '@angular/router';
import { JobsPage } from './features/jobs/jobs-page/jobs-page';

export const routes: Routes = [
  { path: '', redirectTo: 'jobs', pathMatch: 'full' },
  { path: 'jobs', component: JobsPage },
];
