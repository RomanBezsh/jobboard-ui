import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { JOBS } from '../models/jos.data';

@Component({
  selector: 'app-job-details',
  imports: [RouterLink],
  templateUrl: './job-details.html',
  styleUrl: './job-details.css'
})
export class JobDetails {
  private route = inject(ActivatedRoute);

  private params = toSignal(this.route.paramMap, {
    initialValue: this.route.snapshot.paramMap
  });

  readonly job = computed(() => {
    const id = Number(this.params().get('id'));

    if (!Number.isInteger(id) || id <= 0) {
      return undefined;
    }

    return JOBS.find(job => job.id === id);
  });
}