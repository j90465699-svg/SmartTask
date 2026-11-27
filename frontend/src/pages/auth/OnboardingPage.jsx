import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import AuthAlert from '../../components/auth/AuthAlert.jsx';
import FormField from '../../components/auth/FormField.jsx';
import Button from '../../components/Button.jsx';
import { submitOnboarding } from '../../services/authService.js';
import { validateFullName } from '../../utils/authValidation.js';
import './AuthPages.css';

function getDefaultTimezone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  } catch {
    return 'UTC';
  }
}

const TIMEZONE_OPTIONS = [
  'UTC',
  'Asia/Manila',
  'Asia/Singapore',
  'America/New_York',
  'America/Los_Angeles',
  'Europe/London',
];

function OnboardingPage() {
  const navigate = useNavigate();
  const detectedTimezone = getDefaultTimezone();
  const timezoneChoices = TIMEZONE_OPTIONS.includes(detectedTimezone)
    ? TIMEZONE_OPTIONS
    : [detectedTimezone, ...TIMEZONE_OPTIONS];

  const [displayName, setDisplayName] = useState('');
  const [soloWorkspaceName, setSoloWorkspaceName] = useState(
    'My Solo Workspace',
  );
  const [roleTitle, setRoleTitle] = useState('');
  const [timezone, setTimezone] = useState(detectedTimezone);
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateOnboarding = (
    vals = { displayName, soloWorkspaceName },
  ) => ({
    displayName: validateFullName(vals.displayName, 'Display name'),
    soloWorkspaceName: validateFullName(
      vals.soloWorkspaceName,
      'Solo Workspace name',
    ),
  });

  const handleOnboardingSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validateOnboarding();
    setTouched({ displayName: true, soloWorkspaceName: true });
    setErrors(nextErrors);
    setFeedback(null);

    if (nextErrors.displayName || nextErrors.soloWorkspaceName) {
      return;
    }

    setIsSubmitting(true);
    const result = await submitOnboarding({
      displayName,
      soloWorkspaceName,
      roleTitle,
      timezone,
    });
    setIsSubmitting(false);

    if (result.ok) {
      navigate('/dashboard');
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
      variant: 'red',
      title: 'Onboarding Could Not Be Saved',
      message: result.message,
    });
  };

  return (
    <div className="st-auth-page">
      <div className="st-auth-page__header">
        <h1 className="st-auth-page__title">
          Complete your profile & Solo Workspace
        </h1>
        <p className="st-auth-page__subtitle">
          Confirm your initial profile details and personal Solo Workspace
          before entering SmartTask.
        </p>
      </div>

      <AuthAlert variant="blue" title="Automatic Private Solo Workspace">
        Every newly activated SmartTask user receives a private Solo Workspace
        automatically. Team and Project workspaces become available later only
        when you accept an invitation or receive an authorized assignment.
      </AuthAlert>

      {feedback ? (
        <AuthAlert variant={feedback.variant} title={feedback.title}>
          {feedback.message}
        </AuthAlert>
      ) : null}

      <form
        className="st-auth-form"
        onSubmit={handleOnboardingSubmit}
        noValidate
      >
        <FormField
          id="onboarding-display-name"
          label="Display name"
          required
          error={touched.displayName ? errors.displayName : ''}
        >
          <input
            id="onboarding-display-name"
            name="displayName"
            type="text"
            autoComplete="name"
            className={`st-form-field__input ${
              touched.displayName && errors.displayName
                ? 'st-form-field__input--error'
                : ''
            }`}
            placeholder="Alex Rivera"
            value={displayName}
            onChange={(event) => {
              const val = event.target.value;
              setDisplayName(val);
              if (touched.displayName) {
                setErrors((prev) => ({
                  ...prev,
                  displayName: validateFullName(val, 'Display name'),
                }));
              }
            }}
            onBlur={() => {
              setTouched((prev) => ({ ...prev, displayName: true }));
              setErrors(validateOnboarding());
            }}
            aria-invalid={
              touched.displayName && errors.displayName ? 'true' : 'false'
            }
            aria-describedby={
              touched.displayName && errors.displayName
                ? 'onboarding-display-name-error'
                : undefined
            }
            disabled={isSubmitting}
          />
        </FormField>

        <FormField
          id="onboarding-workspace-name"
          label="Private Solo Workspace name"
          required
          hint="Only you can view and manage tasks inside your Solo Workspace."
          error={touched.soloWorkspaceName ? errors.soloWorkspaceName : ''}
        >
          <input
            id="onboarding-workspace-name"
            name="soloWorkspaceName"
            type="text"
            className={`st-form-field__input ${
              touched.soloWorkspaceName && errors.soloWorkspaceName
                ? 'st-form-field__input--error'
                : ''
            }`}
            value={soloWorkspaceName}
            onChange={(event) => {
              const val = event.target.value;
              setSoloWorkspaceName(val);
              if (touched.soloWorkspaceName) {
                setErrors((prev) => ({
                  ...prev,
                  soloWorkspaceName: validateFullName(
                    val,
                    'Solo Workspace name',
                  ),
                }));
              }
            }}
            onBlur={() => {
              setTouched((prev) => ({ ...prev, soloWorkspaceName: true }));
              setErrors(validateOnboarding());
            }}
            aria-invalid={
              touched.soloWorkspaceName && errors.soloWorkspaceName
                ? 'true'
                : 'false'
            }
            aria-describedby={
              touched.soloWorkspaceName && errors.soloWorkspaceName
                ? 'onboarding-workspace-name-error'
                : 'onboarding-workspace-name-hint'
            }
            disabled={isSubmitting}
          />
        </FormField>

        <FormField
          id="onboarding-role-title"
          label="Descriptive job or study title (optional)"
          hint="Display label only — does not grant team, project, or admin permissions."
        >
          <input
            id="onboarding-role-title"
            name="roleTitle"
            type="text"
            className="st-form-field__input"
            placeholder="e.g., Product Designer or Capstone Student"
            value={roleTitle}
            onChange={(event) => setRoleTitle(event.target.value)}
            maxLength={80}
            aria-describedby="onboarding-role-title-hint"
            disabled={isSubmitting}
          />
        </FormField>

        <FormField
          id="onboarding-timezone"
          label="Preferred timezone"
          hint="Used for formatting task due dates and reminders."
        >
          <select
            id="onboarding-timezone"
            name="timezone"
            className="st-auth-form__select"
            value={timezone}
            onChange={(event) => setTimezone(event.target.value)}
            aria-describedby="onboarding-timezone-hint"
            disabled={isSubmitting}
          >
            {timezoneChoices.map((tz) => (
              <option key={tz} value={tz}>
                {tz}
              </option>
            ))}
          </select>
        </FormField>

        <Button
          type="submit"
          variant="primary"
          className="st-auth-form__submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Saving Profile...' : 'Save & Continue to Workspace'}
        </Button>
      </form>

      <div className="st-auth-page__footer-links">
        <Link to="/login">Return to Sign In</Link>
        <span>·</span>
        <Link to="/dashboard">Go to Preview Dashboard</Link>
      </div>
    </div>
  );
}

export default OnboardingPage;
