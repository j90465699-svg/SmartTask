/*
 * SmartTask Authentication API Integration Layer
 *
 * Connects the React frontend to future Express authentication endpoints
 * using HttpOnly session cookies (`credentials: 'include'`).
 *
 * When the Express backend is unavailable or unconfigured (e.g., Vite serving
 * index.html or network connection failure), requests fail safely and return
 * an explicit `unavailable: true` result confirming no account or session was
 * created. Never simulates fake authentication or fake sessions.
 */

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(
  /\/+$/,
  '',
);

const BACKEND_UNAVAILABLE_MESSAGE =
  'Authentication backend is not connected yet. No account, verification, or session was created.';

async function requestAuthEndpoint(path, { method = 'POST', body } = {}) {
  const url = `${API_BASE_URL}${path}`;

  try {
    const response = await fetch(url, {
      method,
      credentials: 'include',
      headers: {
        Accept: 'application/json',
        ...(body ? { 'Content-Type': 'application/json' } : {}),
      },
      ...(body ? { body: JSON.stringify(body) } : {}),
    });

    const contentType = response.headers.get('content-type') || '';
    const isJson = contentType.includes('application/json');

    // In Vite dev preview without an Express proxy, unknown /api routes may
    // serve HTML (index.html) or 404/502/503. Treat non-JSON or gateway/missing
    // responses honestly as backend-unavailable rather than faking success.
    if (!isJson) {
      return {
        ok: false,
        unavailable: true,
        status: response.status,
        message: BACKEND_UNAVAILABLE_MESSAGE,
      };
    }

    const data = await response.json();

    if (!response.ok) {
      return {
        ok: false,
        unavailable: false,
        status: response.status,
        code: data.code || null,
        retryAfterSeconds: data.retryAfterSeconds || null,
        message:
          data.message || 'Authentication request could not be completed.',
      };
    }

    return {
      ok: true,
      unavailable: false,
      status: response.status,
      data,
    };
  } catch {
    return {
      ok: false,
      unavailable: true,
      status: 0,
      message: BACKEND_UNAVAILABLE_MESSAGE,
    };
  }
}

export function getSession() {
  return requestAuthEndpoint('/api/auth/me', { method: 'GET' });
}

export function registerWithEmail({ fullName, email, password }) {
  return requestAuthEndpoint('/api/auth/register', {
    body: {
      fullName: fullName.trim(),
      email: email.trim(),
      password,
    },
  });
}

export function loginWithEmail({ email, password }) {
  return requestAuthEndpoint('/api/auth/login', {
    body: {
      email: email.trim(),
      password,
    },
  });
}

export function loginWithGoogle({ credential }) {
  return requestAuthEndpoint('/api/auth/google', {
    body: { credential },
  });
}

export function verifyEmail({ token }) {
  return requestAuthEndpoint('/api/auth/verify-email', {
    body: { token },
  });
}

export function resendVerification({ email }) {
  return requestAuthEndpoint('/api/auth/resend-verification', {
    body: { email: email.trim() },
  });
}

export function requestPasswordReset({ email }) {
  return requestAuthEndpoint('/api/auth/forgot-password', {
    body: { email: email.trim() },
  });
}

export function resetPassword({ token, password }) {
  return requestAuthEndpoint('/api/auth/reset-password', {
    body: { token, password },
  });
}

export function linkGoogleAccount({ credential, currentPassword }) {
  return requestAuthEndpoint('/api/auth/link-google', {
    body: { credential, currentPassword },
  });
}

export function submitOnboarding({
  displayName,
  soloWorkspaceName,
  roleTitle,
  timezone,
}) {
  return requestAuthEndpoint('/api/auth/onboarding', {
    body: {
      displayName: displayName.trim(),
      soloWorkspaceName: soloWorkspaceName.trim(),
      roleTitle: roleTitle.trim(),
      timezone,
    },
  });
}
