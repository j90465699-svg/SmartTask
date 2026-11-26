import { Link } from 'react-router';
import Badge from '../components/Badge.jsx';
import Icon from '../components/Icon.jsx';
import SectionCard from '../components/SectionCard.jsx';
import './ModulePlaceholderPage.css';

function ModulePlaceholderPage({ module }) {
  return (
    <div className="st-placeholder">
      <div className="st-placeholder__header">
        <div>
          <h1 className="st-placeholder__title">{module.title}</h1>
          <p className="st-placeholder__subtitle">{module.summary}</p>
        </div>
        <Badge variant="blue" dot>
          {module.badgeText || 'Planned Module'}
        </Badge>
      </div>

      <div className="st-placeholder__notice" role="status">
        <span className="st-placeholder__notice-icon" aria-hidden="true">
          <Icon name="info" size={16} />
        </span>
        <div>
          <strong>Module Under Development:</strong> This route is active in
          SmartTask Frontend Navigation v1.0 as a structured placeholder. Backend
          APIs, database persistence, authentication, and ML prediction services
          are not connected yet.
        </div>
      </div>

      <SectionCard
        title={`Planned Scope: ${module.title}`}
        subtitle="Intended capabilities scheduled for implementation in upcoming phases"
        action={<Icon name={module.icon} size={18} />}
      >
        <div className="st-placeholder__card-body">
          <ul className="st-placeholder__scope-list">
            {module.plannedCapabilities.map((capability) => (
              <li key={capability} className="st-placeholder__scope-item">
                <span
                  className="st-placeholder__scope-dot"
                  aria-hidden="true"
                />
                <span>{capability}</span>
              </li>
            ))}
          </ul>

          <div className="st-placeholder__actions">
            <span className="st-placeholder__route-path">
              Route: {module.path}
            </span>
            <Link to="/dashboard" className="st-placeholder__back-link">
              Return to Dashboard
            </Link>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}

export default ModulePlaceholderPage;
