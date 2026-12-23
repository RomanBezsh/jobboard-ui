import { inject, Injectable, Service, signal } from '@angular/core';
import { sign } from 'crypto';
import { Application, ApplicationDto } from './models/applications';
import { ApplicationsApi } from '../../core/api/applications-api';
import { finalize, Observable, tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApplicationsStore {
  private readonly items = signal<Application[]>([]);
  readonly applications = this.items.asReadonly();
  private readonly api = inject(ApplicationsApi);

  readonly loading = signal(false);
  readonly error = signal('');

  loadApplications(): void {
    this.loading.set(true);
    this.error.set('');

    this.api
      .list()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (items) => this.items.set(items),
        error: () => this.error.set('Failed to load applications'),
      });
  }

  add(dto: ApplicationDto): Observable<Application> {
    return this.api.create(dto).pipe(
      tap((application) => {
        this.items.update((items) => [...items, application]);
      }),
    );
  }

  update(id: string, dto: Partial<ApplicationDto>): Observable<Application> {
    return this.api.update(id, dto).pipe(
      tap((updated) => {
        this.items.update((items) => items.map((item) => (item.id === id ? updated : item)));
      }),
    );
  }

  delete(id: string): Observable<void> {
    return this.api.delete(id).pipe(
      tap(() => {
        this.items.update((items) => items.filter((item) => item.id !== id));
      }),
    );
  }

  getById(id: string): Application | undefined {
    return this.items().find((item) => item.id === id);
  }
}
