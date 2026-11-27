
import { useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import AuthAlert from '../../components/auth/AuthAlert.jsx';
import PasswordInput from '../../components/auth/PasswordInput.jsx';
import Button from '../../components/Button.jsx';
import { resetPassword } from '../../services/authService.js';
import {
  validateNewPassword,
  validatePasswordConfirmation,
} from '../../utils/authValidation.js';
import './AuthPages.css';

function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const token = (searchParams.get('token') || '').trim();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isResetComplete, setIsResetComplete] = useState(false);

  const validateAll = (vals = { password, confirmPassword }) => ({
    password: validateNewPassword(vals.password),
    confirmPassword: validatePasswordConfirmation(
      vals.password,
      vals.confirmPassword,
    ),
  });

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validateAll());
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!token) {
      return;
    }

    const nextErrors = validateAll();
    setTouched({ password: true, confirmPassword: true });
    setErrors(nextErrors);
    setFeedback(null);

    if (nextErrors.password || nextErrors.confirmPassword) {
      return;
    }

    setIsSubmitting(true);
    const result = await resetPassword({ token, password });
    setIsSubmitting(false);

    if (result.ok) {
      setIsResetComplete(true);
      setFeedback({
        variant: 'green',
        title: 'Password Updated',
        message:
          'Your password has been reset and this single-use token has been invalidated. You may now sign in.',
      });
      return;
    }

    if (result.unavailable) {
      setFeedback({
        variant: 'blue',
        title: 'Backend Not Connected',
        message: result.message,
      });
      return;
    }

    setFeedback({
      variant: result.status === 429 ? 'amber' : 'red',
      title:
        result.status === 429
          ? 'Too Many Attempts'
          : 'Password Reset Failed',
      message: result.message,
    });
  };

  return (
    <div className="st-auth-page">
      <div className="st-auth-page__header">
        <h1 className="st-auth-page__title">Choose a new password</h1>
        <p className="st-auth-page__subtitle">
          {token
            ? 'Enter a new passphrase of at least 15 characters. Your reset token will be validated by the backend for expiry and single-use status on submission.'
            : 'A valid single-use password reset link is required before you can set a new password.'}
        </p>
      </div>

      {!token ? (
        <>
          <AuthAlert variant="amber" title="Reset Token Missing">
            A valid single-use reset token in the URL (<code>?token=...</code>)
            is required to set a new password. Request a fresh link if yours is
            missing or expired.
          </AuthAlert>

          <div className="st-auth-page__actions">
            <Link to="/forgot-password" className="st-auth-page__action-link">
              Request a Password Reset Link
            </Link>
          </div>
        </>
      ) : (
        <>
          {feedback ? (
            <AuthAlert variant={feedback.variant} title={feedback.title}>
              {feedback.message}
            </AuthAlert>
          ) : null}

          {isResetComplete ? (
            <div className="st-auth-page__actions">
              <Link to="/login" className="st-auth-page__action-link">
                Continue to Sign In
              </Link>
            </div>
          ) : (
            <form className="st-auth-form" onSubmit={handleSubmit} noValidate>
              <PasswordInput
                id="reset-new-password"
                name="password"
                label="New password"
                value={password}
                onChange={(event) => {
                  const val = event.target.value;
                  setPassword(val);
                  if (touched.password || touched.confirmPassword) {
                    setErrors((prev) => ({
                      ...prev,
                      password: touched.password
                        ? validateNewPassword(val)
                        : prev.password,
                      confirmPassword: touched.confirmPassword
                        ? validatePasswordConfirmation(val, confirmPassword)
                        : prev.confirmPassword,
                    }));
                  }
                }}
                onBlur={() => handleBlur('password')}
                autoComplete="new-password"
                placeholder="At least 15 characters"
                error={touched.password ? errors.password : ''}
                showGuidance
                disabled={isSubmitting}
              />

              <PasswordInput
                id="reset-confirm-password"
                name="confirmPassword"
                label="Confirm new password"
                value={confirmPassword}
                onChange={(event) => {
                  const val = event.target.value;
                  setConfirmPassword(val);
                  if (touched.confirmPassword) {
                    setErrors((prev) => ({
                      ...prev,
                      confirmPassword: validatePasswordConfirmation(
                        password,
                        val,
                      ),
                    }));
                  }
                }}
                onBlur={() => handleBlur('confirmPassword')}
                autoComplete="new-password"
                placeholder="Re-enter your new password"
                error={touched.confirmPassword ? errors.confirmPassword : ''}
                disabled={isSubmitting}
              />

              <Button
                type="submit"
                variant="primary"
                className="st-auth-form__submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Updating Password...' : 'Reset Password'}
              </Button>
            </form>
          )}
        </>
      )}

      <div className="st-auth-page__footer-links">
        <Link to="/login">Back to Sign In</Link>
      </div>
    </div>
  );
}

export default ResetPasswordPage;
