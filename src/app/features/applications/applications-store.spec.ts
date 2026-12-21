import { TestBed } from '@angular/core/testing';
import { ApplicationsStore } from './applications-store';

describe('ApplicationsStore', () => {
  let service: ApplicationsStore;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ApplicationsStore);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
