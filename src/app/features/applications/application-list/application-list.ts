import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApplicationsStore } from '../applications-store';
import { JOBS } from '../../jobs/models/jos.data';

@Component({
  imports: [RouterLink],
  selector: 'app-application-list',
  styleUrl: './application-list.css',
  templateUrl: './application-list.html',
})
export class ApplicationList {
  private store = inject(ApplicationsStore)

  readonly applications = this.store.records;

  getJobTitle(id: number): string {
    return JOBS.find(job => job.id === id)?.title
      ?? "Unknown job";
  }

  deleteApplication(id: string): void {
    if (confirm('Delete this application?')) {
      this.store.delete(id);
    }
  }
}
