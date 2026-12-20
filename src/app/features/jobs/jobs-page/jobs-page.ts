import { Component, signal } from '@angular/core';
import { JobCard } from '../job-card/job-card';
import { JOBS } from '../models/jos.data';

@Component({
  selector: 'app-jobs-page',
  imports: [JobCard],
  templateUrl: './jobs-page.html',
  styleUrl: './jobs-page.css'
})
export class JobsPage {
  jobs = JOBS;
  favorites = signal<number[]>([]);

  toggleFavorite(id: number): void {
    this.favorites.update(ids =>
      ids.includes(id)
        ? ids.filter(item => item !== id)
        : [...ids, id]
    );
  }
}