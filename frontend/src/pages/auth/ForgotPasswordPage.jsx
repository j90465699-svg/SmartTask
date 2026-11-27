import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import AuthAlert from '../../components/auth/AuthAlert.jsx';
import FormField from '../../components/auth/FormField.jsx';
import Button from '../../components/Button.jsx';
import { requestPasswordReset } from '../../services/authService.js';
import { validateEmail } from '../../utils/authValidation.js';
import './AuthPages.css';

const RESET_COOLDOWN_SECONDS = 60;

function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [touched, setTouched] = useState(false);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [cooldownSeconds, setCooldownSeconds] = useState(0);

  useEffect(() => {
    if (cooldownSeconds <= 0) return undefined;

    const timer = window.setInterval(() => {
      setCooldownSeconds((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [cooldownSeconds]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextError = validateEmail(email);
    setTouched(true);
    setError(nextError);
    setFeedback(null);

    if (nextError || cooldownSeconds > 0) {
      return;
    }

    setIsSubmitting(true);
    const result = await requestPasswordReset({ email });
    setIsSubmitting(false);

    if (result.ok) {
      setCooldownSeconds(RESET_COOLDOWN_SECONDS);
      setFeedback({
        variant: 'green',
        title: 'Reset Request Submitted',
        message:
          'If an email/password account exists for that address, a single-use, expiring password reset link has been sent.',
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

    if (result.status === 429) {
      setCooldownSeconds(result.retryAfterSeconds || RESET_COOLDOWN_SECONDS);
    }

    setFeedback({
      variant: result.status === 429 ? 'amber' : 'red',
      title:
        result.status === 429
          ? 'Rate Limit Reached'
          : 'Reset Request Failed',
      message: result.message,
    });
  };

  return (
    <div className="st-auth-page">
      <div className="st-auth-page__header">
        <h1 className="st-auth-page__title">Reset your password</h1>
        <p className="st-auth-page__subtitle">
          Enter your email address to request a single-use, expiring password
          reset link.
        </p>
      </div>

      {feedback ? (
        <AuthAlert variant={feedback.variant} title={feedback.title}>
          {feedback.message}
        </AuthAlert>
      ) : null}

      <form className="st-auth-form" onSubmit={handleSubmit} noValidate>
        <FormField
          id="forgot-email"
          label="Email address"
          required
          hint="Reset requests are rate-limited and tokens expire after a single use."
          error={touched ? error : ''}
        >
          <input
            id="forgot-email"
            name="email"
            type="email"
            autoComplete="email"
            className={`st-form-field__input ${
              touched && error ? 'st-form-field__input--error' : ''
            }`}
            placeholder="name@example.com"
            value={email}
            onChange={(event) => {
              const val = event.target.value;
              setEmail(val);
              if (touched) setError(validateEmail(val));
            }}
            onBlur={() => {
              setTouched(true);
              setError(validateEmail(email));
            }}
            aria-invalid={touched && error ? 'true' : 'false'}
            aria-describedby={
              touched && error ? 'forgot-email-error' : 'forgot-email-hint'
            }
            disabled={isSubmitting}
          />
        </FormField>

        <Button
          type="submit"
          variant="primary"
          className="st-auth-form__submit"
          disabled={isSubmitting || cooldownSeconds > 0}
        >
          {isSubmitting
            ? 'Sending Request...'
            : cooldownSeconds > 0
              ? `Try again in ${cooldownSeconds}s`
              : 'Send Password Reset Link'}
        </Button>
      </form>

      <div className="st-auth-page__footer-links">
        <Link to="/login">Back to Sign In</Link>
        <span>·</span>
        <Link to="/reset-password">Have a reset token?</Link>
      </div>
    </div>
  );
}

export default ForgotPasswordPage;
