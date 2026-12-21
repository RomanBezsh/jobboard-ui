export type ApplicationStatus = 
    | 'applied'
    | 'interview'
    | 'rejected'
    | 'offer';

export interface Application {
    id: string,
    jobId: number,
    date: string,
    status: ApplicationStatus,
    note: string,
    link?: string,
}

export type ApplicationDto = Omit<Application, 'id'>;
