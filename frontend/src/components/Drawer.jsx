import { useEffect, useId, useRef } from 'react';
import Icon from './Icon.jsx';
import './Drawer.css';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

function Drawer({
  isOpen,
  title,
  subtitle,
  size = 'md',
  closeOnBackdrop = true,
  onClose,
  footer,
  children,
}) {
  const titleId = useId();
  const subtitleId = useId();
  const drawerRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    previousFocusRef.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const drawerNode = drawerRef.current;
    if (drawerNode) {
      const focusable = drawerNode.querySelectorAll(FOCUSABLE_SELECTOR);
      if (focusable.length > 0) {
        focusable[0].focus();
      } else {
        drawerNode.focus();
      }
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose();
        return;
      }

      if (event.key === 'Tab' && drawerNode) {
        const focusable = Array.from(
          drawerNode.querySelectorAll(FOCUSABLE_SELECTOR),
        );
        if (focusable.length === 0) {
          event.preventDefault();
          return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousFocusRef.current instanceof HTMLElement) {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const handleBackdropClick = (event) => {
    if (closeOnBackdrop && event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="st-drawer-backdrop" onClick={handleBackdropClick}>
      <div
        ref={drawerRef}
        className={`st-drawer ${size === 'lg' ? 'st-drawer--lg' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={subtitle ? subtitleId : undefined}
        tabIndex={-1}
      >
        <header className="st-drawer__header">
          <div>
            <h2 id={titleId} className="st-drawer__title">
              {title}
            </h2>
            {subtitle ? (
              <p id={subtitleId} className="st-drawer__subtitle">
                {subtitle}
              </p>
            ) : null}
          </div>
          <button
            type="button"
            className="st-drawer__close"
            onClick={onClose}
            aria-label="Close drawer"
          >
            <Icon name="close" size={16} />
          </button>
        </header>

        <div className="st-drawer__body">{children}</div>

        {footer ? (
          <footer className="st-drawer__footer">{footer}</footer>
        ) : null}
      </div>
    </div>
  );
}

export default Drawer;
