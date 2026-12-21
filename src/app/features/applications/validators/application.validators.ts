import { ValidatorFn } from "@angular/forms";
import { captureRejectionSymbol } from "events";

export const httpUrlValidator: ValidatorFn = control => {
  const value = control.value?.trim();

  if (!value) {
    return null;
  }

  try {
    const url = new URL(value);

    return ['http:', 'https:'].includes(url.protocol)
      ? null
      : { invalidUrl: true };
  } catch {
    return { invalidUrl: true };
  }
};

export const dateValidator: ValidatorFn = control => {
    const value = control.value;

  if (!value) {
    return null;
  }

  const date = new Date(value);

  return /^\d{4}-\d{2}-\d{2}$/.test(value)
  && !Number.isNaN(date.getTime())
  && date.toISOString().slice(0,10) === value
    ? null
    : {invalidDate: true};
}

export const allowedValueValidator = (
    values: readonly unknown[]
): ValidatorFn => {
    return control => 
        values.includes(control.value)
        ? null
        : { invalidValue: true};
}