import { useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router';
import Icon from '../components/Icon.jsx';
import './AuthLayout.css';

const AUTH_ROUTE_TITLES = {
  '/login': 'Sign In',
  '/register': 'Create Account',
  '/verify-email': 'Verify Email',
  '/forgot-password': 'Forgot Password',
  '/reset-password': 'Reset Password',
  '/onboarding': 'Account Onboarding',
};

function AuthLayout() {
  const location = useLocation();
  const isOnboarding = location.pathname === '/onboarding';
  const pageTitle = AUTH_ROUTE_TITLES[location.pathname] || 'Authentication';

  useEffect(() => {
    document.title = `${pageTitle} — SmartTask`;
  }, [pageTitle]);

  return (
    <div className="st-auth-layout">
      <div
        className={`st-auth-layout__top-bar ${
          isOnboarding ? 'st-auth-layout__top-bar--wide' : ''
        }`}
      >
        <Link to="/login" className="st-auth-layout__brand">
          <span className="st-auth-layout__logo" aria-hidden="true">
            ST
          </span>
          <span className="st-auth-layout__brand-name">SmartTask</span>
        </Link>

        <Link to="/dashboard" className="st-auth-layout__preview-link">
          <Icon name="arrowLeft" size={14} />
          <span>Back to Preview App</span>
        </Link>
      </div>

      <main
        className={`st-auth-layout__card ${
          isOnboarding ? 'st-auth-layout__card--wide' : ''
        }`}
      >
        <div className="st-auth-layout__env-banner" role="status">
          <span className="st-auth-layout__env-icon" aria-hidden="true">
            <Icon name="info" size={14} />
          </span>
          <span>
            <strong>Frontend UI Preview:</strong> Backend authentication and
            sessions are not connected yet. Form submissions do not create
            accounts or active sessions.
          </span>
        </div>

        <Outlet />
      </main>

      <footer
        className={`st-auth-layout__footer ${
          isOnboarding ? 'st-auth-layout__footer--wide' : ''
        }`}
      >
        SmartTask uses backend-enforced authentication and Google OpenID Connect
        identity scopes only (`openid`, `email`, `profile`). No Gmail inbox
        access is ever requested.
      </footer>
    </div>
  );
}

export default AuthLayout;
