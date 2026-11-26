import './SectionCard.css';

function SectionCard({
  title,
  subtitle,
  action,
  flushBody = false,
  className = '',
  children,
}) {
  const cardClasses = ['st-section-card', className].filter(Boolean).join(' ');
  const bodyClasses = [
    'st-section-card__body',
    flushBody ? 'st-section-card__body--flush' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section className={cardClasses}>
      <header className="st-section-card__header">
        <div className="st-section-card__heading">
          <h2 className="st-section-card__title">{title}</h2>
          {subtitle ? (
            <p className="st-section-card__subtitle">{subtitle}</p>
          ) : null}
        </div>
        {action ? (
          <div className="st-section-card__action">{action}</div>
        ) : null}
      </header>
      <div className={bodyClasses}>{children}</div>
    </section>
  );
}

export default SectionCard;
