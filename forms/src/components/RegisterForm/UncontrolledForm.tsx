import styles from './RegisterForm.module.scss';
import { useRef, useState } from 'react';
import EyeIcon from '../EyeIcon/EyeIcon';
import CheckboxIcon from '../Checkbox/Checkbox';

type FormErrors = {
  username?: string;
  email?: string;
  password?: string;
  confirm?: string;
  terms?: string;
};

export default function UncontrolledForm() {
  const usernameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const confirmRef = useRef<HTMLInputElement>(null);
  const checkboxRef = useRef<HTMLInputElement>(null);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [checked, setChecked] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const validate = (): FormErrors => {
    const errs: FormErrors = {};

    if (!usernameRef.current?.value.trim()) {
      errs.username = 'Username is required.';
    }
    if (!emailRef.current?.value.trim()) {
      errs.email = 'Email is required.';
    } else if (!/\S+@\S+\.\S+/.test(emailRef.current.value)) {
      errs.email = 'Invalid email.';
    }
    if (!passwordRef.current?.value) {
      errs.password = 'Password is required.';
    }
    if (confirmRef.current?.value !== passwordRef.current?.value) {
      errs.confirm = 'Passwords do not match.';
    }
    if (!checkboxRef.current?.checked) {
      errs.terms = 'You must agree to the terms.';
    }

    return errs;
  };

  const handleSubmit = () => {
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      alert('Uncontrolled form submitted!');
    }
    console.log(checkboxRef.current?.checked);
  };

  return (
    <div className={styles.form_section}>
      <h2 className={styles.form_section_title}>Uncontrolled Components</h2>
      <form className={styles.form_card} onSubmit={handleSubmit}>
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
