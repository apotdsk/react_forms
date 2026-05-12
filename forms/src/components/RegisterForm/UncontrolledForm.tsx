import styles from './RegisterForm.module.scss';
import { useRef, useState } from 'react';
import EyeIcon from '../EyeIcon/EyeIcon';
import CheckboxIcon from '../Checkbox/Checkbox';
import { validateRegisterForm, type FormErrors } from './formValidate';

export default function UncontrolledForm() {
  const usernameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const confirmRef = useRef<HTMLInputElement>(null);
  const checkboxRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [checked, setChecked] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const values = {
      username: usernameRef.current?.value ?? '',
      email: emailRef.current?.value ?? '',
      password: passwordRef.current?.value ?? '',
      confirm: confirmRef.current?.value ?? '',
      terms: checkboxRef.current?.checked ?? false,
    };

    const errs = validateRegisterForm(values);
    setErrors(errs);

    if (Object.keys(errs).length > 0) {
      return;
    }

    alert('Registration successful!');

    formRef.current?.reset();

    setChecked(false);
    setErrors({});
  };

  return (
    <div className={styles.form_section}>
      <h2 className={styles.form_section_title}>Uncontrolled Components</h2>
      <form className={styles.form_card} onSubmit={handleSubmit} ref={formRef}>
        <div className={styles.form_field}>
          <label className={styles.form_field_label} htmlFor="name">
            Username*
          </label>
          <div className={styles.form_field_wrap}>
            <input
              ref={usernameRef}
              className={`${styles.form_field_input} ${errors.username ? styles.form_field_input_error : ''}`}
              type="text"
              placeholder="Enter your username"
              id="name"
            />
          </div>
          {errors.username && (
            <span className={styles.form_field_error}>{errors.username}</span>
          )}
        </div>

        <div className={styles.form_field}>
          <label className={styles.form_field_label} htmlFor="email">
            Email*
          </label>
          <div className={styles.form_field_wrap}>
            <input
              ref={emailRef}
              className={`${styles.form_field_input} ${errors.email ? styles.form_field_input_error : ''}`}
              type="email"
              placeholder="Enter your email"
              id="email"
            />
          </div>
          {errors.email && (
            <span className={styles.form_field_error}>{errors.email}</span>
          )}
        </div>

        <div className={styles.form_field}>
          <label className={styles.form_field_label} htmlFor="password">
            Password*
          </label>
          <div className={styles.form_field_wrap}>
            <input
              ref={passwordRef}
              className={`${styles.form_field_input} ${errors.password ? styles.form_field_input_error : ''}`}
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              id="password"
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
          <label className={styles.form_field_label} htmlFor="confirm">
            Confirm password*
          </label>
          <div className={styles.form_field_wrap}>
            <input
              ref={confirmRef}
              className={`${styles.form_field_input} ${errors.confirm ? styles.form_field_input_error : ''}`}
              type={showConfirm ? 'text' : 'password'}
              placeholder="Enter your password"
              id="confirm"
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
            ref={checkboxRef}
            type="checkbox"
            style={{ display: 'none' }}
            onChange={() => setChecked((v) => !v)}
          />
          <CheckboxIcon checked={checked} />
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
