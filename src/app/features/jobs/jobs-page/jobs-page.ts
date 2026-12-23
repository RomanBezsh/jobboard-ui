import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { JobCard } from '../job-card/job-card';
import { FavoritesStore } from '../favorites-store';
import { JobsApi } from '../../../core/api/jobs-api';
import { Job } from '../models/job';
import {
  catchError,
  debounce,
  debounceTime,
  distinctUntilChanged,
  finalize,
  map,
  merge,
  of,
  startWith,
  Subject,
  switchMap,
  takeUntil,
} from 'rxjs';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-jobs-page',
  imports: [JobCard, ReactiveFormsModule],
  templateUrl: './jobs-page.html',
  styleUrl: './jobs-page.css',
})
export class JobsPage {
  readonly favorites = inject(FavoritesStore);
  private readonly jobsApi = inject(JobsApi);
  readonly searchControl = new FormControl('', {
    nonNullable: true,
  });
  private readonly destroyRef = inject(DestroyRef);
  private readonly retry$ = new Subject<void>();

  jobs = signal<Job[]>([]);
  loading = signal(true);
  error = signal('');
  query = signal('');
  stack = signal('all');
  remoteOnly = signal(false);

  ngOnInit(): void {
    merge(
      this.searchControl.valueChanges.pipe(debounceTime(300), distinctUntilChanged()),
      this.retry$.pipe(map(() => this.searchControl.value)),
    )
      .pipe(
        startWith(''),
        switchMap((query) => {
          (this.loading.set(true), this.error.set(''));

          return this.jobsApi.list(query).pipe(
            catchError(() => {
              this.error.set('Failed to load jobs');
              return of([]);
            }),
            finalize(() => this.loading.set(false)),
          );
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((jobs) => this.jobs.set(jobs));
  }

  filteredJobs = computed(() => {
    const query = this.query().trim().toLowerCase();

    return this.jobs().filter((jobs) => {
      const matchesQuery =
        jobs.title.toLowerCase().includes(query) || jobs.company.toLowerCase().includes(query);

      const matchesStack = this.stack() === 'all' || jobs.stack.includes(this.stack());

      const matchesRemote = !this.remoteOnly() || jobs.remote;

      return matchesQuery && matchesStack && matchesRemote;
    });
  });

  loadJobs(): void {
    this.retry$.next();
  }
}
