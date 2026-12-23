import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { of, throwError, Subject } from 'rxjs';
import { vi } from 'vitest';

import { ApplicationForm } from './application-form';
import { ApplicationsStore } from '../applications-store';
import {
  Application,
  ApplicationDto
} from '../models/applications';

describe('ApplicationForm', () => {
  let component: ApplicationForm;
  let fixture: ComponentFixture<ApplicationForm>;
  let router: Router;

  const mockStore = {
    add: vi.fn(),
    update: vi.fn(),
    getById: vi.fn()
  };

  function fillValidForm(): ApplicationDto {
    const dto: ApplicationDto = {
      jobId: component.jobs[0].id,
      date: '2026-12-23',
      status: 'applied',
      note: 'Test application',
      link: 'https://example.com'
    };

    component.form.patchValue(dto);

    return dto;
  }

  beforeEach(async () => {
    vi.resetAllMocks();

    await TestBed.configureTestingModule({
      imports: [ApplicationForm],
      providers: [
        provideRouter([]),
        {
          provide: ApplicationsStore,
          useValue: mockStore
        }
      ]
    }).compileComponents();

    router = TestBed.inject(Router);

    vi.spyOn(router, 'navigate').mockResolvedValue(true);

    fixture = TestBed.createComponent(ApplicationForm);
    component = fixture.componentInstance;

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not submit an invalid form', () => {
    component.submit();

    expect(component.form.invalid).toBe(true);
    expect(component.form.touched).toBe(true);
    expect(mockStore.add).not.toHaveBeenCalled();
  });

  it('should reject notes longer than 500 characters', () => {
    component.form.controls.note.setValue('a'.repeat(501));

    expect(
      component.form.controls.note.hasError('maxlength')
    ).toBe(true);
  });

  it('should accept a valid HTTPS URL', () => {
    component.form.controls.link.setValue(
      'https://example.com'
    );

    expect(component.form.controls.link.valid).toBe(true);
  });

  it('should reject an unsafe URL', () => {
    component.form.controls.link.setValue(
      'javascript:alert(1)'
    );

    expect(
      component.form.controls.link.hasError('invalidUrl')
    ).toBe(true);
  });

  it('should reject an invalid date', () => {
    component.form.controls.date.setValue('2026-02-30');

    expect(
      component.form.controls.date.hasError('invalidDate')
    ).toBe(true);
  });

  it('should accept a valid form', () => {
    fillValidForm();

    expect(component.form.valid).toBe(true);
  });

  it('should submit a valid application', () => {
    const dto = fillValidForm();

    mockStore.add.mockReturnValue(
      of({ id: '1', ...dto })
    );

    component.submit();

    expect(mockStore.add).toHaveBeenCalledWith(dto);
    expect(mockStore.add).toHaveBeenCalledTimes(1);
    expect(router.navigate).toHaveBeenCalledWith([
      '/applications'
    ]);
    expect(router.navigate).toHaveBeenCalledTimes(1);
    expect(component.submitting()).toBe(false);
  });

  it('should handle server error without losing form data', () => {
    const dto = fillValidForm();

    mockStore.add.mockReturnValue(
      throwError(() => new Error('Server error'))
    );

    component.submit();

    expect(component.error()).toBe(
      'Failed to save application'
    );

    expect(component.submitting()).toBe(false);
    expect(component.form.getRawValue()).toEqual(dto);
    expect(router.navigate).not.toHaveBeenCalled();
  });

  it('should prevent duplicate submissions', () => {
    const dto = fillValidForm();
    const response$ = new Subject<Application>();

    mockStore.add.mockReturnValue(response$);

    component.submit();
    component.submit();

    expect(mockStore.add).toHaveBeenCalledTimes(1);
    expect(component.submitting()).toBe(true);

    response$.next({ id: '1', ...dto });
    response$.complete();

    expect(component.submitting()).toBe(false);
  });
});