import { Link, useLocation } from 'react-router';
import Icon from '../components/Icon.jsx';
import SectionCard from '../components/SectionCard.jsx';
import './NotFoundPage.css';

function NotFoundPage() {
  const location = useLocation();

  return (
    <div className="st-not-found">
      <SectionCard
        title="Page Not Found"
        subtitle="The requested route does not exist in SmartTask."
        action={<Icon name="risk" size={18} />}
      >
        <div className="st-not-found__body">
          <span className="st-not-found__code">404</span>
          <p className="st-not-found__message">
            No workspace view is registered at{' '}
            <code className="st-not-found__path">{location.pathname}</code>. Use
            the sidebar navigation or return to the Dashboard overview.
          </p>
          <div className="st-not-found__actions">
            <Link to="/dashboard" className="st-not-found__link">
              Go to Dashboard
            </Link>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}

export default NotFoundPage;
