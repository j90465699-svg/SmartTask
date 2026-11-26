import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router';
import { getRouteMeta } from '../utils/navigationConfig.js';
import Sidebar from './Sidebar.jsx';
import Topbar from './Topbar.jsx';
import './AppLayout.css';

const SIDEBAR_ID = 'smarttask-primary-sidebar';

function AppLayout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const routeMeta = getRouteMeta(location.pathname);

  useEffect(() => {
    document.title = `${routeMeta.title} — SmartTask`;
  }, [routeMeta.title]);

  useEffect(() => {
    if (!isMobileMenuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <div className="st-layout">
      <a className="st-skip-link" href="#main-content">
        Skip to main content
      </a>

      <button
        type="button"
        className={`st-layout__backdrop ${
          isMobileMenuOpen ? 'st-layout__backdrop--visible' : ''
        }`}
        aria-label="Close navigation overlay"
        tabIndex={isMobileMenuOpen ? 0 : -1}
        onClick={closeMenu}
      />

      <div
        className={`st-layout__sidebar-slot ${
          isMobileMenuOpen ? 'st-layout__sidebar-slot--open' : ''
        }`}
      >
        <Sidebar id={SIDEBAR_ID} onClose={closeMenu} />
      </div>

      <div className="st-layout__main-column">
        <Topbar
          title={routeMeta.title}
          breadcrumb={routeMeta.breadcrumb}
          badgeText={routeMeta.badgeText}
          badgeVariant={routeMeta.isNotFound ? 'red' : 'blue'}
          isMenuOpen={isMobileMenuOpen}
          sidebarId={SIDEBAR_ID}
          onOpenMenu={() => setIsMobileMenuOpen(true)}
        />
        <main id="main-content" className="st-layout__content" tabIndex={-1}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AppLayout;
