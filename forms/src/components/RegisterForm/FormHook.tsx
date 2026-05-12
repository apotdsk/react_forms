import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import styles from './RegisterForm.module.scss';
import EyeIcon from '../EyeIcon/EyeIcon';
import CheckboxIcon from '../Checkbox/Checkbox';
import { type FormValues } from './formTypes';

export default function ReactHookForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      username: '',
      email: '',
      password: '',
      confirm: '',
      terms: false,
    },
  });

  const password = useWatch({
    control,
    name: 'password',
  });

  const terms = useWatch({
    control,
    name: 'terms',
  });

  const onSubmit = (values: FormValues) => {
    alert('Registration successful!');
    console.log(values);
    reset();
  };

  return (
    <div className={styles.form_section}>
      <h2 className={styles.form_section_title}>React Hook Form</h2>

      <form className={styles.form_card} onSubmit={handleSubmit(onSubmit)}>
        <div className={styles.form_field}>
          <label className={styles.form_field_label} htmlFor="rhf-name">
            Username*
          </label>

          <div className={styles.form_field_wrap}>
            <input
              className={`${styles.form_field_input} ${
                errors.username ? styles.form_field_input_error : ''
              }`}
              type="text"
              placeholder="Enter your username"
              id="rhf-name"
              {...register('username', {
                required: 'Username is required.',
              })}
            />
          </div>

          {errors.username && (
            <span className={styles.form_field_error}>
              {errors.username.message}
            </span>
          )}
        </div>

        <div className={styles.form_field}>
          <label className={styles.form_field_label} htmlFor="rhf-email">
            Email*
          </label>

          <div className={styles.form_field_wrap}>
            <input
              className={`${styles.form_field_input} ${
                errors.email ? styles.form_field_input_error : ''
              }`}
              type="email"
              placeholder="Enter your email"
              id="rhf-email"
              {...register('email', {
                required: 'Email is required.',
                pattern: {
                  value: /\S+@\S+\.\S+/,
                  message: 'Invalid email.',
                },
              })}
            />
          </div>

          {errors.email && (
            <span className={styles.form_field_error}>
              {errors.email.message}
            </span>
          )}
        </div>

        <div className={styles.form_field}>
          <label className={styles.form_field_label} htmlFor="rhf-password">
            Password*
          </label>

          <div className={styles.form_field_wrap}>
            <input
              className={`${styles.form_field_input} ${
                errors.password ? styles.form_field_input_error : ''
              }`}
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              id="rhf-password"
              {...register('password', {
                required: 'Password is required.',
              })}
            />

            <button
              type="button"
              className={styles.form_field_eye}
              onClick={() => setShowPassword((v) => !v)}
              aria-label="Toggle password visibility"
            >
              <EyeIcon visible={showPassword} />
            </button>
          </div>

          {errors.password && (
            <span className={styles.form_field_error}>
              {errors.password.message}
            </span>
          )}
        </div>

        <div className={styles.form_field}>
          <label className={styles.form_field_label} htmlFor="rhf-confirm">
            Confirm password*
          </label>

          <div className={styles.form_field_wrap}>
            <input
              className={`${styles.form_field_input} ${
                errors.confirm ? styles.form_field_input_error : ''
              }`}
              type={showConfirm ? 'text' : 'password'}
              placeholder="Enter your password"
              id="rhf-confirm"
              {...register('confirm', {
                validate: (value) =>
                  value === password || 'Passwords do not match.',
              })}
            />

            <button
              type="button"
              className={styles.form_field_eye}
              onClick={() => setShowConfirm((v) => !v)}
              aria-label="Toggle confirm password visibility"
            >
              <EyeIcon visible={showConfirm} />
            </button>
          </div>

          {errors.confirm && (
            <span className={styles.form_field_error}>
              {errors.confirm.message}
            </span>
          )}
        </div>

        <label className={styles.form_checkbox}>
          <input
            type="checkbox"
            style={{ display: 'none' }}
            {...register('terms', {
              required: 'You must agree to the terms.',
            })}
          />

          <CheckboxIcon checked={Boolean(terms)} />

          <span className={styles.form_checkbox_label}>
            I agree to the terms and conditions.
          </span>
        </label>

        {errors.terms && (
          <span className={styles.form_field_error}>
            {errors.terms.message}
          </span>
        )}

        <button type="submit" className={styles.form_submit}>
          Register
        </button>

        <span className={styles.form_required_note}>*Required field</span>
      </form>
    </div>
  );
}
