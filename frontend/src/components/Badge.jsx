import './Badge.css';

function Badge({ variant = 'neutral', dot = false, className = '', children }) {
  const classes = ['st-badge', `st-badge--${variant}`, className]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={classes}>
      {dot ? <span className="st-badge__dot" aria-hidden="true" /> : null}
      <span>{children}</span>
    </span>
  );
}

export default Badge;
