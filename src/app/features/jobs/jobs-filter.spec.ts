import { filterJobs, JobFilter } from './jobs-filter';
import { Job } from './models/job';

describe('filterJobs', () => {
  const jobs: Job[] = [
    {
      id: 1,
      title: '.NET Developer',
      company: 'Microsoft',
      stack: ['C#', '.NET'],
      remote: true,
      status: 'open'
    },
    {
      id: 2,
      title: 'Angular Developer',
      company: 'Google',
      stack: ['TypeScript', 'Angular'],
      remote: false,
      status: 'open'
    },
    {
      id: 3,
      title: 'Python Developer',
      company: 'Test Company',
      stack: ['Python', 'FastAPI'],
      remote: true,
      status: 'open'
    }
  ];

  const defaultFilters: JobFilter = {
    query: '',
    stack: 'all',
    remoteOnly: false
  };

  it('should return all jobs without filters', () => {
    const result = filterJobs(jobs, defaultFilters);

    expect(result).toEqual(jobs);
  });

  it('should filter jobs by title', () => {
    const result = filterJobs(jobs, {
      ...defaultFilters,
      query: 'Angular'
    });

    expect(result).toEqual([jobs[1]]);
  });

  it('should ignore letter case and whitespace', () => {
    const result = filterJobs(jobs, {
      ...defaultFilters,
      query: '  ANGULAR  '
    });

    expect(result).toEqual([jobs[1]]);
  });

  it('should filter jobs by company', () => {
    const result = filterJobs(jobs, {
      ...defaultFilters,
      query: 'Microsoft'
    });

    expect(result).toEqual([jobs[0]]);
  });

  it('should filter jobs by stack', () => {
    const result = filterJobs(jobs, {
      ...defaultFilters,
      stack: 'Python'
    });

    expect(result).toEqual([jobs[2]]);
  });

  it('should return only remote jobs', () => {
    const result = filterJobs(jobs, {
      ...defaultFilters,
      remoteOnly: true
    });

    expect(result).toEqual([jobs[0], jobs[2]]);
  });

  it('should combine multiple filters', () => {
    const result = filterJobs(jobs, {
      query: 'Developer',
      stack: '.NET',
      remoteOnly: true
    });

    expect(result).toEqual([jobs[0]]);
  });

  it('should return an empty array when no jobs match', () => {
    const result = filterJobs(jobs, {
      ...defaultFilters,
      query: 'Java Developer'
    });

    expect(result).toEqual([]);
  });
});