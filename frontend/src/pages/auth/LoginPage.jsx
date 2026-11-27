import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import AuthAlert from '../../components/auth/AuthAlert.jsx';
import AuthDivider from '../../components/auth/AuthDivider.jsx';
import FormField from '../../components/auth/FormField.jsx';
import GoogleAuthButton from '../../components/auth/GoogleAuthButton.jsx';
import PasswordInput from '../../components/auth/PasswordInput.jsx';
import Button from '../../components/Button.jsx';
import { loginWithEmail, loginWithGoogle } from '../../services/authService.js';
import {
  validateEmail,
  validateLoginPassword,
} from '../../utils/authValidation.js';
import './AuthPages.css';

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateFields = (nextEmail = email, nextPassword = password) => ({
    email: validateEmail(nextEmail),
    password: validateLoginPassword(nextPassword),
  });

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validateFields());
  };

  const handleEmailLogin = async (event) => {
    event.preventDefault();
    const nextErrors = validateFields();
    setTouched({ email: true, password: true });
    setErrors(nextErrors);
    setFeedback(null);

    if (nextErrors.email || nextErrors.password) {
      return;
    }

    setIsSubmitting(true);
    const result = await loginWithEmail({ email, password });
    setIsSubmitting(false);

    if (result.ok) {
      if (result.data?.needsOnboarding) {
        navigate('/onboarding');
      } else {
        navigate('/dashboard');
      }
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

    if (result.code === 'EMAIL_NOT_VERIFIED') {
      setFeedback({
        variant: 'amber',
        title: 'Email Verification Required',
        message:
          'Verify your email address before signing in. You can request a new verification link below.',
        actionLink: {
          to: '/verify-email',
          state: { email: email.trim() },
          label: 'Go to Email Verification',
        },
      });
      return;
    }

    setFeedback({
      variant: result.status === 429 ? 'amber' : 'red',
      title: result.status === 429 ? 'Too Many Attempts' : 'Sign-In Failed',
      message: result.message,
    });
  };

  const handleGoogleCredential = async (credential) => {
    setFeedback(null);
    setIsSubmitting(true);
    const result = await loginWithGoogle({ credential });
    setIsSubmitting(false);

    if (result.ok) {
      if (result.data?.needsOnboarding) {
        navigate('/onboarding');
      } else {
        navigate('/dashboard');
      }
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

    if (result.code === 'ACCOUNT_LINK_REQUIRED') {
      setFeedback({
        variant: 'amber',
        title: 'Account Linking Required',
        message:
          'An existing SmartTask account uses this email. For security, SmartTask never merges accounts automatically by email. Sign in with your email and password first, then link Google after reauthentication.',
      });
      return;
    }

    setFeedback({
      variant: 'red',
      title: 'Google Sign-In Failed',
      message: result.message,
    });
  };

  return (
    <div className="st-auth-page">
      <div className="st-auth-page__header">
        <h1 className="st-auth-page__title">Sign in to SmartTask</h1>
        <p className="st-auth-page__subtitle">
          Access your Solo Workspace, team tasks, and deadline risk insights.
        </p>
      </div>

      {feedback ? (
        <AuthAlert variant={feedback.variant} title={feedback.title}>
          <p>{feedback.message}</p>
          {feedback.actionLink ? (
            <p>
              <Link
                to={feedback.actionLink.to}
                state={feedback.actionLink.state}
                className="st-auth-page__inline-link"
              >
                {feedback.actionLink.label}
              </Link>
            </p>
          ) : null}
        </AuthAlert>
      ) : null}

      <GoogleAuthButton
        mode="login"
        disabled={isSubmitting}
        onCredential={handleGoogleCredential}
        onUnavailable={(message) =>
          setFeedback({
            variant: 'blue',
            title: 'Google Sign-In Not Configured',
            message,
          })
        }
      />

      <AuthDivider label="or sign in with email" />

      <form className="st-auth-form" onSubmit={handleEmailLogin} noValidate>
        <FormField
          id="login-email"
          label="Email address"
          required
          error={touched.email ? errors.email : ''}
        >
          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            className={`st-form-field__input ${
              touched.email && errors.email ? 'st-form-field__input--error' : ''
            }`}
            placeholder="name@example.com"
            value={email}
            onChange={(event) => {
              const val = event.target.value;
              setEmail(val);
              if (touched.email) {
                setErrors((prev) => ({ ...prev, email: validateEmail(val) }));
              }
            }}
            onBlur={() => handleBlur('email')}
            aria-invalid={touched.email && errors.email ? 'true' : 'false'}
            aria-describedby={
              touched.email && errors.email ? 'login-email-error' : undefined
            }
            disabled={isSubmitting}
          />
        </FormField>

        <PasswordInput
          id="login-password"
          name="password"
          label="Password"
          value={password}
          onChange={(event) => {
            const val = event.target.value;
            setPassword(val);
            if (touched.password) {
              setErrors((prev) => ({
                ...prev,
                password: validateLoginPassword(val),
              }));
            }
          }}
          onBlur={() => handleBlur('password')}
          autoComplete="current-password"
          placeholder="Enter your password"
          error={touched.password ? errors.password : ''}
          labelAction={
            <Link to="/forgot-password">Forgot password?</Link>
          }
          disabled={isSubmitting}
        />

        <Button
          type="submit"
          variant="primary"
          className="st-auth-form__submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Signing in...' : 'Sign In'}
        </Button>
      </form>

      <div className="st-auth-page__footer-links">
        <span>New to SmartTask?</span>
        <Link to="/register">Create an account</Link>
        <span>·</span>
        <Link to="/verify-email">Verify email</Link>
      </div>
    </div>
  );
}

export default LoginPage;
