import { Component, computed, inject, signal } from '@angular/core';
import { JobCard } from '../job-card/job-card';
import { JOBS } from '../models/jos.data';
import { FavoritesStore } from '../favorites-store';

@Component({
  selector: 'app-jobs-page',
  imports: [JobCard],
  templateUrl: './jobs-page.html',
  styleUrl: './jobs-page.css'
})
export class JobsPage {
  readonly favorites = inject(FavoritesStore);

  jobs = signal(JOBS);
  query = signal('');
  stack = signal('all');
  remoteOnly = signal(false);

  filteredJobs = computed(() => {
    const query = this.query().trim().toLowerCase();

    return this.jobs().filter(jobs => {
      const matchesQuery = 
        jobs.title.toLowerCase().includes(query) ||
        jobs.company.toLowerCase().includes(query);

      const matchesStack = 
        this.stack() === 'all' ||
        jobs.stack.includes(this.stack())

      const matchesRemote = 
        !this.remoteOnly() || jobs.remote;

      return matchesQuery && matchesStack && matchesRemote
    })
  })
}