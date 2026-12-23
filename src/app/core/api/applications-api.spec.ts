import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { firstValueFrom } from 'rxjs';
import { ApplicationsApi } from './applications-api';
import { Application, ApplicationDto } from '../../features/applications/models/applications';

describe('ApplicationsApi', () => {
  let api: ApplicationsApi;
  let httpMock: HttpTestingController;

  const dto: ApplicationDto = {
    jobId: 1,
    date: '2026-12-23',
    status: 'applied',
    note: 'Test application',
    link: 'https://example.com',
  };

  const application: Application = {
    id: '1',
    ...dto,
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ApplicationsApi, provideHttpClient(), provideHttpClientTesting()],
    });

    api = TestBed.inject(ApplicationsApi);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(api).toBeTruthy();
  });

  it('should return all applications', async () => {
    const result = firstValueFrom(api.list());

    const req = httpMock.expectOne('/api/applications');

    expect(req.request.method).toBe('GET');

    req.flush([]);

    expect(await result).toEqual([]);
  });

  it('should create an application', async () => {
    const result = firstValueFrom(api.create(dto));

    const req = httpMock.expectOne('/api/applications');

    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(dto);

    req.flush(application);

    expect(await result).toEqual(application);
  });

  it('should return an application by id', async () => {
    const result = firstValueFrom(api.getById('1'));

    const req = httpMock.expectOne('/api/applications/1');

    expect(req.request.method).toBe('GET');

    req.flush(application);

    expect(await result).toEqual(application);
  });

  it('should update application status', async () => {
    const updateDto: Partial<ApplicationDto> = {
      status: 'interview',
    };

    const result = firstValueFrom(api.update('1', updateDto));

    const req = httpMock.expectOne('/api/applications/1');

    expect(req.request.method).toBe('PATCH');
    expect(req.request.body).toEqual(updateDto);

    const updated = {
      ...application,
      ...updateDto,
    };

    req.flush(updated);

    expect(await result).toEqual(updated);
  });

  it('should delete an application', async () => {
    const result = firstValueFrom(api.delete('1'));

    const req = httpMock.expectOne('/api/applications/1');

    expect(req.request.method).toBe('DELETE');

    req.flush(null, {
      status: 204,
      statusText: 'No Content',
    });

    await result;
  });

  it('should handle server error when creating', async () => {
    const result = firstValueFrom(api.create(dto));

    const req = httpMock.expectOne('/api/applications');

    req.flush('Server error', {
      status: 500,
      statusText: 'Internal Server Error',
    });

    await expect(result).rejects.toMatchObject({
      status: 500,
    });
  });
});
