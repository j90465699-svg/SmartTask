import Badge from '../components/Badge.jsx';
import Icon from '../components/Icon.jsx';
import './Topbar.css';

function Topbar({
  title,
  breadcrumb,
  badgeText = 'Sample Data Preview',
  badgeVariant = 'blue',
  isMenuOpen,
  sidebarId,
  onOpenMenu,
}) {
  return (
    <header className="st-topbar">
      <div className="st-topbar__left">
        <button
          type="button"
          className="st-topbar__menu-btn"
          onClick={onOpenMenu}
          aria-label="Open navigation menu"
          aria-expanded={isMenuOpen}
          aria-controls={sidebarId}
        >
          <Icon name="menu" size={18} />
        </button>

        <div className="st-topbar__title-wrap">
          {breadcrumb ? (
            <div className="st-topbar__breadcrumb">{breadcrumb}</div>
          ) : null}
          <div className="st-topbar__title">{title}</div>
        </div>
      </div>

      <div className="st-topbar__right">
        {badgeText ? (
          <Badge
            variant={badgeVariant}
            dot
            className="st-topbar__preview-badge"
          >
            {badgeText}
          </Badge>
        ) : null}

        <div
          className="st-topbar__profile"
          title="Illustrative role view (authentication not yet connected)"
        >
          <span className="st-topbar__avatar" aria-hidden="true">
            TL
          </span>
          <div className="st-topbar__profile-text">
            <span className="st-topbar__user">Sample Workspace</span>
            <span className="st-topbar__role">Team Leader View</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Topbar;
