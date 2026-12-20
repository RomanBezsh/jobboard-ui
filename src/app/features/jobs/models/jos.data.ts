import { Job } from './job';

export const JOBS: Job[] = [
  {
    id: 1,
    title: '.NET Intern',
    company: 'SoftBridge',
    stack: ['C#', 'ASP.NET Core', 'PostgreSQL'],
    remote: true,
    status: 'open'
  },
  {
    id: 2,
    title: 'Junior Angular Developer',
    company: 'DevPoint',
    stack: ['Angular', 'TypeScript', 'RxJS'],
    remote: true,
    status: 'open'
  },
  {
    id: 3,
    title: 'Python Backend Developer',
    company: 'CodeLab',
    stack: ['Python', 'FastAPI', 'Redis'],
    remote: false,
    status: 'open'
  },
  {
    id: 4,
    title: 'Frontend Developer',
    company: 'PixelWorks',
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    remote: true,
    status: 'closed'
  },
  {
    id: 5,
    title: 'Junior Full Stack Developer',
    company: 'CloudForge',
    stack: ['Angular', 'C#', 'ASP.NET Core'],
    remote: false,
    status: 'open'
  },
  {
    id: 6,
    title: 'DevOps Intern',
    company: 'InfraByte',
    stack: ['Docker', 'Linux', 'Azure'],
    remote: true,
    status: 'open'
  },
  {
    id: 7,
    title: 'Go Backend Developer',
    company: 'NextCore',
    stack: ['Go', 'PostgreSQL', 'RabbitMQ'],
    remote: false,
    status: 'closed'
  },
  {
    id: 8,
    title: 'AI Engineering Intern',
    company: 'NeuralStack',
    stack: ['Python', 'FastAPI', 'LangChain'],
    remote: true,
    status: 'open'
  }
];