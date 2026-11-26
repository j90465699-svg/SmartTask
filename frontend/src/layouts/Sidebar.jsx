import Icon from '../components/Icon.jsx';
import './Sidebar.css';

const NAV_GROUPS = [
  {
    label: 'Workspace',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: 'dashboard', active: true },
      { id: 'tasks', label: 'My Tasks', icon: 'tasks', comingSoon: true },
      { id: 'projects', label: 'Projects', icon: 'projects', comingSoon: true },
    ],
  },
  {
    label: 'Intelligence & Team',
    items: [
      {
        id: 'workload',
        label: 'Team Workload',
        icon: 'workload',
        comingSoon: true,
      },
      {
        id: 'risks',
        label: 'Deadline Risks',
        icon: 'risk',
        comingSoon: true,
      },
      {
        id: 'messages',
        label: 'Team Chat',
        icon: 'messages',
        comingSoon: true,
      },
      {
        id: 'calendar',
        label: 'Calendar Sync',
        icon: 'calendar',
        comingSoon: true,
      },
    ],
  },
];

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
        {NAV_GROUPS.map((group) => (
          <div key={group.label}>
            <div className="st-sidebar__group-label">{group.label}</div>
            <ul className="st-sidebar__list">
              {group.items.map((item) => {
                if (item.active) {
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        className="st-sidebar__item st-sidebar__item--active"
                        aria-current="page"
                        onClick={onClose}
                      >
                        <span className="st-sidebar__item-main">
                          <Icon name={item.icon} size={17} />
                          <span>{item.label}</span>
                        </span>
                      </button>
                    </li>
                  );
                }

                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      className="st-sidebar__item st-sidebar__item--disabled"
                      disabled
                      aria-disabled="true"
                      title={`${item.label} is planned for a later module`}
                    >
                      <span className="st-sidebar__item-main">
                        <Icon name={item.icon} size={17} />
                        <span>{item.label}</span>
                      </span>
                      {item.comingSoon ? (
                        <span className="st-sidebar__soon">Soon</span>
                      ) : null}
                    </button>
                  </li>
                );
              })}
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
