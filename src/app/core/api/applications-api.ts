import { HttpClient } from '@angular/common/http';
import { inject, Injectable, Service } from '@angular/core';
import { Application, ApplicationDto } from '../../features/applications/models/applications';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApplicationsApi {
  private readonly http = inject(HttpClient);

  list(): Observable<Application[]> {
    return this.http.get<Application[]>('/api/applications');
  }

  create(dto: ApplicationDto): Observable<Application> {
    return this.http.post<Application>('/api/applications', dto);
  }

  update(id: string, dto: Partial<ApplicationDto>): Observable<Application> {
    return this.http.patch<Application>(`/api/applications/${id}`, dto);
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`/api/applications/${id}`);
  }

  getById(id: string): Observable<Application> {
    return this.http.get<Application>(`/api/applications/${id}`);
  }
}
