import type { FormValues } from './formTypes';

export type FormErrors = Partial<Record<keyof FormValues, string>>;

export function validateRegisterForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.username.trim()) {
    errors.username = 'Username is required.';
  } else if (/[^a-zA-Z0-9]/.test(values.username)) {
    errors.username = 'Alphabets and number only';
  }

  if (!values.email.trim()) {
    errors.email = 'Email is required.';
  } else if (!/\S+@\S+\.\S+/.test(values.email)) {
    errors.email = 'Please enter a valid email address';
  }

  if (!values.password) {
    errors.password = 'Password is required.';
  }

  if (values.password.length < 8) {
    errors.password = 'Password must contain at least 8 symbols';
  }

  if (values.confirm !== values.password) {
    errors.confirm = 'Passwords do not match.';
  }

  if (!values.terms) {
    errors.terms = 'You must agree to the terms.';
  }

  return errors;
}
