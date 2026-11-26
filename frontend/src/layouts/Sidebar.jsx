import { NavLink } from 'react-router';
import Icon from '../components/Icon.jsx';
import { NAVIGATION_GROUPS } from '../utils/navigationConfig.js';
import './Sidebar.css';

function Sidebar({ id = 'primary-sidebar', onClose }) {
  return (
    <aside id={id} className="st-sidebar" aria-label="Primary navigation">
      <div className="st-sidebar__brand">
        <div className="st-sidebar__brand-group">
          <span className="st-sidebar__logo" aria-hidden="true">
            ST
          </span>
          <div className="st-sidebar__brand-text">
            <span className="st-sidebar__name">SmartTask</span>
            <span className="st-sidebar__tagline">Workload & Risk Suite</span>
          </div>
        </div>
        {onClose ? (
          <button
            type="button"
            className="st-sidebar__close"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <Icon name="close" size={16} />
          </button>
        ) : null}
      </div>

      <nav className="st-sidebar__nav">
        {NAVIGATION_GROUPS.map((group) => (
          <div key={group.label}>
            <div className="st-sidebar__group-label">{group.label}</div>
            <ul className="st-sidebar__list">
              {group.items.map((item) => (
                <li key={item.id}>
                  <NavLink
                    to={item.path}
                    end={item.path === '/dashboard'}
                    onClick={onClose}
                    className={({ isActive }) =>
                      [
                        'st-sidebar__item',
                        isActive ? 'st-sidebar__item--active' : '',
                      ]
                        .filter(Boolean)
                        .join(' ')
                    }
                  >
                    <span className="st-sidebar__item-main">
                      <Icon name={item.icon} size={17} />
                      <span>{item.title}</span>
                    </span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <div className="st-sidebar__footer">
        <div className="st-sidebar__workspace-label">Foundation Preview</div>
        <div className="st-sidebar__workspace-name">Product Delivery Team</div>
        <div className="st-sidebar__workspace-meta">
          Static UI shell · No live backend
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
