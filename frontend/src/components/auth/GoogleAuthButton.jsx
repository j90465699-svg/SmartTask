import { useEffect, useRef, useState } from 'react';
import './GoogleAuthButton.css';

const GOOGLE_CLIENT_ID = (import.meta.env.VITE_GOOGLE_CLIENT_ID || '').trim();
const GIS_SCRIPT_SRC = 'https://accounts.google.com/gsi/client';

function GoogleBrandMark() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-8.97Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

function GoogleAuthButton({
  mode = 'login',
  disabled = false,
  onCredential,
  onUnavailable,
}) {
  const gisContainerRef = useRef(null);
  const [gisFailed, setGisFailed] = useState(false);

  const buttonLabel =
    mode === 'register'
      ? 'Sign up with Google'
      : mode === 'link'
        ? 'Link Google Account'
        : 'Continue with Google';

  useEffect(() => {
    if (!GOOGLE_CLIENT_ID || !gisContainerRef.current) {
      return undefined;
    }

    let cancelled = false;

    const renderGisButton = () => {
      if (
        cancelled ||
        !gisContainerRef.current ||
        !window.google?.accounts?.id
      ) {
        return;
      }

      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: (response) => {
          if (response?.credential && onCredential) {
            onCredential(response.credential);
          }
        },
      });

      gisContainerRef.current.innerHTML = '';
      window.google.accounts.id.renderButton(gisContainerRef.current, {
        type: 'standard',
        theme: 'outline',
        size: 'large',
        text: mode === 'register' ? 'signup_with' : 'continue_with',
        shape: 'rectangular',
        logo_alignment: 'left',
        width: 360,
      });
    };

    if (window.google?.accounts?.id) {
      renderGisButton();
      return () => {
        cancelled = true;
      };
    }

    let script = document.querySelector(`script[src="${GIS_SCRIPT_SRC}"]`);
    if (!script) {
      script = document.createElement('script');
      script.src = GIS_SCRIPT_SRC;
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    }

    const handleLoad = () => renderGisButton();
    const handleError = () => {
      if (!cancelled) setGisFailed(true);
    };

    script.addEventListener('load', handleLoad);
    script.addEventListener('error', handleError);

    return () => {
      cancelled = true;
      script.removeEventListener('load', handleLoad);
      script.removeEventListener('error', handleError);
    };
  }, [mode, onCredential]);

  const handleFallbackClick = () => {
    if (onUnavailable) {
      onUnavailable(
        'Google Identity Services (VITE_GOOGLE_CLIENT_ID) and the Express /api/auth/google endpoint are not configured yet. No Google sign-in or session was created.',
      );
    }
  };

  return (
    <div className="st-google-auth">
      {GOOGLE_CLIENT_ID && !gisFailed ? (
        <div
          ref={gisContainerRef}
          className="st-google-auth__gis-slot"
          aria-label={buttonLabel}
        />
      ) : (
        <button
          type="button"
          className="st-google-auth__btn"
          onClick={handleFallbackClick}
          disabled={disabled}
        >
          <GoogleBrandMark />
          <span>{buttonLabel}</span>
        </button>
      )}

      <p className="st-google-auth__scope-note">
        Identity only via Google OpenID Connect (<code>openid</code>,{' '}
        <code>email</code>, <code>profile</code>). No Gmail inbox access.
      </p>
    </div>
  );
}

export default GoogleAuthButton;
