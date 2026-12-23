import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Job } from '../../features/jobs/models/job';

@Injectable({providedIn: 'root'})
export class JobsApi {
    private readonly http = inject(HttpClient);

    list(query: string = ''): Observable<Job[]> {
        return this.http.get<Job[]>('/api/jobs', {
            params: query ? {'title:contains': query} : {}
        });
    }

    getById(id: number): Observable<Job> {
        return this.http.get<Job>(`/api/jobs/${id}`);
    }
}
