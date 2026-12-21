import { Injectable, Service, signal } from '@angular/core';
import { sign } from 'crypto';
import { Application, ApplicationDto } from './models/applications';

@Injectable({ providedIn: 'root'})
export class ApplicationsStore {
    private applications = signal<Application[]>([])

    readonly records = this.applications.asReadonly();

    add(dto: ApplicationDto): void {
        const application: Application = {
            ...dto,
            id: crypto.randomUUID()
        }

        this.applications.update(item => [
            ...item,
            application
        ]);
    }

    update(id: string, dto: ApplicationDto): void {
        this.applications.update(items => 
            items.map(item => 
                item.id === id
                ? {...item, ...dto}
                : item
            )
        );
    }

    delete(id: string): void {
        this.applications.update(items => 
            items.filter(item => item.id !== id)
        )
    }

    getById(id: string): Application | undefined {
        return this.records().find(item => item.id === id);
    }
}
