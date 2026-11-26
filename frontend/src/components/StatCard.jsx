import Icon from './Icon.jsx';
import './StatCard.css';

function StatCard({ label, value, caption, status = 'neutral', icon }) {
  return (
    <article className="st-stat-card">
      <div className="st-stat-card__header">
        <span className="st-stat-card__label">{label}</span>
        {icon ? (
          <span
            className={`st-stat-card__icon st-stat-card__icon--${status}`}
            aria-hidden="true"
          >
            <Icon name={icon} size={16} />
          </span>
        ) : null}
      </div>
      <div className="st-stat-card__value">{value}</div>
      {caption ? <p className="st-stat-card__caption">{caption}</p> : null}
    </article>
  );
}

export default StatCard;
