import { Job } from "./models/job";

export interface JobFilter {
    query:  string;
    stack: string;
    remoteOnly: boolean;
}

export function filterJobs(
    jobs: Job[],
    filter: JobFilter
): Job[] {
    const query = filter.query.trim().toLowerCase();

    return jobs.filter(job => {
        const matchesQuery = 
            job.title.toLowerCase().includes(query) || 
            job.company.toLowerCase().includes(query);
        
    const matchesStack = 
            filter.stack === 'all' ||
            job.stack.includes(filter.stack);

        const matchesRemote = 
            !filter.remoteOnly || job.remote;

        return matchesQuery && matchesStack && matchesRemote;
    })
}