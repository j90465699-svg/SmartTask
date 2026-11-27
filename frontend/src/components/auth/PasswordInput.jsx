import { useState } from 'react';
import {
  getPasswordGuidance,
  PASSWORD_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
} from '../../utils/authValidation.js';
import Badge from '../Badge.jsx';
import Icon from '../Icon.jsx';
import FormField from './FormField.jsx';
import './PasswordInput.css';

function PasswordInput({
  id,
  name,
  label,
  value,
  onChange,
  onBlur,
  autoComplete,
  placeholder,
  required = true,
  labelAction,
  error,
  hint,
  showGuidance = false,
  disabled = false,
}) {
  const [isVisible, setIsVisible] = useState(false);
  const guidance = showGuidance ? getPasswordGuidance(value) : null;

  const describedBy = [
    error ? `${id}-error` : hint ? `${id}-hint` : '',
    showGuidance ? `${id}-guidance` : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <FormField
      id={id}
      label={label}
      required={required}
      labelAction={labelAction}
      hint={hint}
      error={error}
    >
      <div className="st-password-input__wrap">
        <input
          id={id}
          name={name || id}
          type={isVisible ? 'text' : 'password'}
          className={`st-form-field__input st-password-input__control ${
            error ? 'st-form-field__input--error' : ''
          }`}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          autoComplete={autoComplete}
          placeholder={placeholder}
          maxLength={PASSWORD_MAX_LENGTH}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={describedBy || undefined}
          disabled={disabled}
        />

        <button
          type="button"
          className="st-password-input__toggle"
          onClick={() => setIsVisible((prev) => !prev)}
          aria-label={isVisible ? 'Hide password' : 'Show password'}
          aria-pressed={isVisible}
          disabled={disabled}
        >
          <Icon name={isVisible ? 'eyeOff' : 'eye'} size={16} />
        </button>
      </div>

      {showGuidance && guidance ? (
        <div id={`${id}-guidance`} className="st-password-guidance">
          <div className="st-password-guidance__top">
            <Badge variant={guidance.strengthVariant} dot>
              {guidance.strengthLabel}
            </Badge>
            <span className="st-password-guidance__count">
              {guidance.length} / {PASSWORD_MIN_LENGTH}+ chars (max{' '}
              {PASSWORD_MAX_LENGTH})
            </span>
          </div>
          <p className="st-password-guidance__note">
            Use a unique passphrase of at least {PASSWORD_MIN_LENGTH} characters
            (up to {PASSWORD_MAX_LENGTH}). No symbol or case rules are required;
            commonly used or compromised passwords are rejected by backend
            validation.
          </p>
        </div>
      ) : null}
    </FormField>
  );
}

export default PasswordInput;
