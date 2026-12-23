import { ComponentFixture, TestBed } from '@angular/core/testing';
import { JobCard } from './job-card';
import { provideRouter } from '@angular/router';

describe('JobCard', () => {
  let component: JobCard;
  let fixture: ComponentFixture<JobCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JobCard],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(JobCard);
    fixture.componentRef.setInput('job', {
      id: 1,
      title: '.NET Developer',
      company: 'Test Company',
      stack: ['C#', '.NET'],
      remote: true,
      status: 'open',
    });
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
