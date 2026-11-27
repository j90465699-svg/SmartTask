import Icon from '../Icon.jsx';
import './AuthAlert.css';

const VARIANT_ICONS = {
  blue: 'info',
  green: 'check',
  amber: 'risk',
  red: 'risk',
};

function AuthAlert({ variant = 'blue', title, children, role }) {
  const iconName = VARIANT_ICONS[variant] || 'info';
  const resolvedRole = role || (variant === 'red' ? 'alert' : 'status');

  return (
    <div className={`st-auth-alert st-auth-alert--${variant}`} role={resolvedRole}>
      <span className="st-auth-alert__icon" aria-hidden="true">
        <Icon name={iconName} size={15} />
      </span>
      <div className="st-auth-alert__body">
        {title ? <div className="st-auth-alert__title">{title}</div> : null}
        <div>{children}</div>
      </div>
    </div>
  );
}

export default AuthAlert;
