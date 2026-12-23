import { TestBed } from '@angular/core/testing';
import { FavoritesStore } from './favorites-store';

describe('FavoritesStore', () => {
  let store: FavoritesStore;

  beforeEach(() => {
    localStorage.removeItem('selected');

    TestBed.configureTestingModule({});
    store = TestBed.inject(FavoritesStore);
  });

  afterEach(() => {
    localStorage.removeItem('selected');
  });

  it('should be created', () => {
    expect(store).toBeTruthy();
  });

  it('should add a job to favorites', () => {
    const jobId = 1;

    store.toggle(jobId);

    expect(store.selected()).toContain(jobId);
    expect(store.count()).toBe(1);
  });

  it('should remove a job from favorites', () => {
    const jobId = 1;
    store.toggle(jobId);

    store.toggle(jobId);

    expect(store.selected()).not.toContain(jobId);
    expect(store.count()).toBe(0);
  });

  it('should add multiple jobs to favorites', () => {
    store.toggle(1);
    store.toggle(2);

    expect(store.selected()).toEqual([1, 2]);
    expect(store.count()).toBe(2);
  });

  it('should update count after removing a job', () => {
    store.toggle(1);
    store.toggle(2);

    store.toggle(1);

    expect(store.selected()).toEqual([2]);
    expect(store.count()).toBe(1);
  });

  it('should save favorites to localStorage', () => {
    store.toggle(1);
    store.toggle(2);

    const saved = JSON.parse(localStorage.getItem('selected') ?? '[]');

    expect(saved).toEqual([1, 2]);
  });
});
