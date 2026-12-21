import { Routes } from '@angular/router';
import { authGuard } from './core/auth/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'jobs',
    pathMatch: 'full',
  },
  {
    path: 'jobs',
    loadComponent: () => import('./features/jobs/jobs-page/jobs-page').then((m) => m.JobsPage),
  },
  {
    path: 'jobs/:id',
    loadComponent: () =>
      import('./features/jobs/job-details/job-details').then((m) => m.JobDetails),
  },
  {
    path: 'favorites',
    loadComponent: () =>
      import('./features/favorites/favorites-page/favorites-page').then((m) => m.FavoritesPage),
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login-page/login-page').then((m) => m.LoginPage),
  },
  {
    path: 'profile',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/profile/profile-page/profile-page').then((m) => m.ProfilePage),
  },
  {
    path: 'applications',
    loadComponent: () =>
      import('./features/applications/application-list/application-list').then(
        (m) => m.ApplicationList,
      ),
  },
  {
    path: 'applications/new',
    loadComponent: () =>
      import('./features/applications/application-form/application-form').then(
        (m) => m.ApplicationForm,
      ),
  },
  {
    path: 'applications/:id/edit',
    loadComponent: () =>
      import('./features/applications/application-form/application-form').then(
        (m) => m.ApplicationForm,
      ),
  },
  {
    path: '**',
    loadComponent: () => import('./shared/not-found/not-found').then((m) => m.NotFound),
  },
];
