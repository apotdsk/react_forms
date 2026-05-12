import styles from './RegisterForm.module.scss';
import { useState } from 'react';
import EyeIcon from '../EyeIcon/EyeIcon';
import CheckboxIcon from '../Checkbox/Checkbox';
import { validateRegisterForm, type FormErrors } from './formValidate';
import { type FormValues } from './formTypes';

const initialValues: FormValues = {
  username: '',
  email: '',
  password: '',
  confirm: '',
  terms: false,
};

export default function ControlledForm() {
  const [values, setValues] = useState<FormValues>(initialValues);

  const [errors, setErrors] = useState<FormErrors>({});

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, checked, type } = e.target;

    const updatedValues = {
      ...values,
      [name]: type === 'checkbox' ? checked : value,
    };

    setValues(updatedValues);

    const errs = validateRegisterForm(updatedValues);

    setErrors(errs);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (Object.keys(errors).length > 0) {
      return;
    }

    alert('Registration successful!');

    setValues(initialValues);
    setErrors({});
  };

  return (
    <div className={styles.form_section}>
      <h2 className={styles.form_section_title}>Controlled Components</h2>

      <form className={styles.form_card} onSubmit={handleSubmit}>
        <div className={styles.form_field}>
          <label className={styles.form_field_label} htmlFor="controlled-name">
            Username*
          </label>

          <div className={styles.form_field_wrap}>
            <input
              className={`${styles.form_field_input} ${
                errors.username ? styles.form_field_input_error : ''
              }`}
              type="text"
              placeholder="Enter your username"
              id="controlled-name"
              name="username"
              value={values.username}
              onChange={handleChange}
            />
          </div>

          {errors.username && (
            <span className={styles.form_field_error}>{errors.username}</span>
          )}
        </div>

        <div className={styles.form_field}>
          <label className={styles.form_field_label} htmlFor="controlled-email">
            Email*
          </label>

          <div className={styles.form_field_wrap}>
            <input
              className={`${styles.form_field_input} ${
                errors.email ? styles.form_field_input_error : ''
              }`}
              type="email"
              placeholder="Enter your email"
              id="controlled-email"
              name="email"
              value={values.email}
              onChange={handleChange}
            />
          </div>

          {errors.email && (
            <span className={styles.form_field_error}>{errors.email}</span>
          )}
        </div>

        <div className={styles.form_field}>
          <label
            className={styles.form_field_label}
            htmlFor="controlled-password"
          >
            Password*
          </label>

          <div className={styles.form_field_wrap}>
            <input
              className={`${styles.form_field_input} ${
                errors.password ? styles.form_field_input_error : ''
              }`}
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              id="controlled-password"
              name="password"
              value={values.password}
              onChange={handleChange}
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
            <span className={styles.form_field_error}>{errors.password}</span>
          )}
        </div>

        <div className={styles.form_field}>
          <label
            className={styles.form_field_label}
            htmlFor="controlled-confirm"
          >
            Confirm password*
          </label>

          <div className={styles.form_field_wrap}>
            <input
              className={`${styles.form_field_input} ${
                errors.confirm ? styles.form_field_input_error : ''
              }`}
              type={showConfirm ? 'text' : 'password'}
              placeholder="Confirm your password"
              id="controlled-confirm"
              name="confirm"
              value={values.confirm}
              onChange={handleChange}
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
            <span className={styles.form_field_error}>{errors.confirm}</span>
          )}
        </div>

        <label className={styles.form_checkbox}>
          <input
            type="checkbox"
            name="terms"
            checked={values.terms}
            onChange={handleChange}
            style={{ display: 'none' }}
          />

          <CheckboxIcon checked={values.terms} />

          <span className={styles.form_checkbox_label}>
            I agree to the terms and conditions.
          </span>
        </label>

        {errors.terms && (
          <span className={styles.form_field_error}>{errors.terms}</span>
        )}

        <button type="submit" className={styles.form_submit}>
          Register
        </button>

        <span className={styles.form_required_note}>*Required field</span>
      </form>
    </div>
  );
}
