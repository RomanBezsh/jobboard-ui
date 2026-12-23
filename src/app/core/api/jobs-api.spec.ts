import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting
} from '@angular/common/http/testing';
import { firstValueFrom } from 'rxjs';
import { JobsApi } from './jobs-api';

describe('JobsApi', () => {
  let api: JobsApi;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        JobsApi,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });

    api = TestBed.inject(JobsApi);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(api).toBeTruthy();
  });

  it('should return jobs from API', async () => {
    const jobs = [
      {
        id: 1,
        title: '.NET Developer',
        company: 'Test Company',
        stack: ['C#', '.NET'],
        remote: true,
        status: 'open'
      }
    ];

    const result = firstValueFrom(api.list());

    const req = httpMock.expectOne(
      req => req.url === '/api/jobs'
    );

    expect(req.request.method).toBe('GET');

    req.flush(jobs);

    expect(await result).toEqual(jobs);
  });

  it('should return an empty list', async () => {
    const result = firstValueFrom(api.list());

    const req = httpMock.expectOne(
      req => req.url === '/api/jobs'
    );

    req.flush([]);

    expect(await result).toEqual([]);
  });

  it('should handle server error', async () => {
    const result = firstValueFrom(api.list());

    const req = httpMock.expectOne(
      req => req.url === '/api/jobs'
    );

    req.flush('Server error', {
      status: 500,
      statusText: 'Internal Server Error'
    });

    await expect(result).rejects.toMatchObject({
      status: 500
    });
  });
});