import './FormField.css';

function FormField({
  id,
  label,
  required = false,
  labelAction,
  hint,
  error,
  children,
}) {
  return (
    <div className="st-form-field">
      <div className="st-form-field__label-row">
        <label htmlFor={id} className="st-form-field__label">
          {label}
          {required ? (
            <span className="st-form-field__required" aria-hidden="true">
              *
            </span>
          ) : null}
        </label>
        {labelAction ? (
          <div className="st-form-field__label-action">{labelAction}</div>
        ) : null}
      </div>

      {children}

      {error ? (
        <p id={`${id}-error`} className="st-form-field__error" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="st-form-field__hint">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export default FormField;
