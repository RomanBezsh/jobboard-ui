import { Component, input, output } from '@angular/core';
import { Job } from '../models/job';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-job-card',
  styleUrl: './job-card.css',
  templateUrl: './job-card.html',
})
export class JobCard {
  job = input.required<Job>();
  isFavorite = input(false);
  favorite = output<number>();

  toggleFavorite(): void {
    this.favorite.emit(this.job().id);
  }
}
