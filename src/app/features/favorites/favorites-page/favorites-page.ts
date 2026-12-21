import { Component, computed, inject } from '@angular/core';
import { FavoritesStore } from '../../jobs/favorites-store';
import { JOBS } from '../../jobs/models/jos.data';
import { JobCard } from '../../jobs/job-card/job-card';

@Component({
  imports: [JobCard],
  selector: 'app-favorites-page',
  styleUrl: './favorites-page.css',
  templateUrl: './favorites-page.html',
})
export class FavoritesPage {
  readonly favorites = inject(FavoritesStore)

  readonly jobs = computed(() => 
    JOBS.filter(job => this.favorites.selected().includes(job.id))
  );
}
