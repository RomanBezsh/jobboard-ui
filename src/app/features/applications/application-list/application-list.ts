import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApplicationsStore } from '../applications-store';
import { JOBS } from '../../jobs/models/jos.data';
import { Application } from '../models/applications';
import { ApplicationStatus } from '../models/applications';

@Component({
  imports: [RouterLink],
  selector: 'app-application-list',
  styleUrl: './application-list.css',
  templateUrl: './application-list.html',
})
export class ApplicationList {
  private store = inject(ApplicationsStore);

  readonly applications = this.store.applications;
  readonly loading = this.store.loading;
  readonly error = this.store.error;

  ngOnInit() {
    this.store.loadApplications();
  }

  getJobTitle(id: number): string {
    return JOBS.find((job) => job.id === id)?.title ?? 'Unknown job';
  }

  updateStatus(id: string, status: Application['status']): void {
    this.error.set('');

    this.store.update(id, { status }).subscribe({
      error: () => {
        this.error.set('Failed to update status');
      },
    });
  }

  deleteApplication(id: string): void {
    this.error.set('');

    this.store.delete(id).subscribe({
      error: () => {
        this.error.set('Failed to delete application');
      },
    });
  }
}
