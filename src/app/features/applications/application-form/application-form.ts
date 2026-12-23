import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApplicationsStore } from '../applications-store';
import { Router } from '@angular/router';
import { JOBS } from '../../jobs/models/jos.data';
import { ActivatedRoute } from '@angular/router';
import { ApplicationStatus } from '../models/applications';
import {
  allowedValueValidator,
  dateValidator,
  httpUrlValidator,
} from '../validators/application.validators';
import { finalize } from 'rxjs';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-application-form',
  styleUrl: './application-form.css',
  templateUrl: './application-form.html',
})
export class ApplicationForm {
  private store = inject(ApplicationsStore);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  private editingId: string | null = null;

  notFound = false;
  errorMessage = '';

  readonly jobs = JOBS;

  readonly form = new FormGroup({
    jobId: new FormControl<number | null>(null, [
      Validators.required,
      allowedValueValidator(JOBS.map((job) => job.id)),
    ]),

    date: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, dateValidator],
    }),

    status: new FormControl<ApplicationStatus>('applied', {
      nonNullable: true,
      validators: [allowedValueValidator(['applied', 'interview', 'reject', 'offer'])],
    }),

    note: new FormControl('', {
      nonNullable: true,
      validators: [Validators.maxLength(500)],
    }),

    link: new FormControl('', {
      nonNullable: true,
      validators: [httpUrlValidator],
    }),
  });

  readonly submitting = signal(false);
  readonly error = signal('');

  submit(): void {
    if (this.form.invalid || this.submitting()) {
      return;
    }

    this.form.markAllAsTouched();
    this.errorMessage = '';

    if (this.notFound || this.form.invalid) {
      return;
    }

    const { jobId, ...data } = this.form.getRawValue();

    if (jobId === null) {
      return;
    }

    const dto = {
      ...data,
      jobId,
    };

    try {
      if (this.editingId) {
        this.store.update(this.editingId, dto);
      } else {
        this.submitting.set(true);
        this.error.set('');

        this.store
          .add(dto)
          .pipe(finalize(() => this.submitting.set(false)))
          .subscribe({
            next: () => {
              this.router.navigate(['/applications']);
            },
            error: () => {
              this.error.set('Failed to create application');
            },
          });
      }

      this.router.navigate(['/applications']);
    } catch {
      this.errorMessage = 'Failed to save application.';
    }
  }

  ngOnInit(): void {
    this.editingId = this.route.snapshot.paramMap.get('id');

    if (this.editingId) {
      const application = this.store.getById(this.editingId);

      if (!application) {
        this.notFound = true;
        return;
      }

      this.form.patchValue({
        ...application,
        link: application.link ?? '',
      });

      return;
    }

    const param = this.route.snapshot.queryParamMap.get('jobId');

    if (param !== null) {
      const jobId = Number(param);

      if (this.jobs.some((job) => job.id === jobId)) {
        this.form.patchValue({ jobId });
      }
    }
  }
}
