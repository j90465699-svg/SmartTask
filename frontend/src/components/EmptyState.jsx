import Icon from './Icon.jsx';
import './EmptyState.css';

function EmptyState({ icon = 'tasks', title, description, action }) {
  return (
    <div className="st-empty-state">
      <span className="st-empty-state__icon" aria-hidden="true">
        <Icon name={icon} size={20} />
      </span>
      <h3 className="st-empty-state__title">{title}</h3>
      {description ? (
        <p className="st-empty-state__description">{description}</p>
      ) : null}
      {action ? <div className="st-empty-state__action">{action}</div> : null}
    </div>
  );
}

export default EmptyState;
