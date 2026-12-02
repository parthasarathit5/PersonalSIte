import { PROFILE } from '../data/profile';

/**
 * Checks whether a real PDF file has been placed at `PROFILE.resumeUrl`.
 * Vite SPA fallback returns `text/html` for missing static files, so we verify
 * both `response.ok` and `content-type`.
 */
export async function checkResumeAvailability() {
  try {
    const response = await fetch(PROFILE.resumeUrl, { method: 'HEAD' });
    if (!response.ok) {
      return false;
    }
    const contentType = response.headers.get('content-type') || '';
    return contentType.toLowerCase().includes('application/pdf');
  } catch {
    return false;
  }
}

/**
 * Resolves the first available uploaded PDF or image document from a list of public paths.
 * Verifies Content-Type so Vite's SPA HTML fallback is never treated as a valid document.
 */
export async function resolveAvailableDocument(candidates = []) {
  for (const url of candidates) {
    if (!url) continue;
    try {
      const response = await fetch(url, { method: 'HEAD' });
      if (!response.ok) continue;
      const contentType = (response.headers.get('content-type') || '').toLowerCase();
      if (contentType.includes('application/pdf')) {
        return { url, kind: 'pdf' };
      }
      if (contentType.startsWith('image/')) {
        return { url, kind: 'image' };
      }
    } catch {
      // Try next candidate
    }
  }
  return null;
}

/**
 * Submits a contact form payload to a configured FastAPI backend or Formspree endpoint.
 * Never simulates success if no real endpoint is configured.
 */
export async function submitContactMessage(payload) {
  const { apiBaseUrl, formspreeEndpoint } = PROFILE;

  if (apiBaseUrl) {
    const endpoint = `${apiBaseUrl.replace(/\/+$/, '')}/api/v1/contact`;
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      let detail = 'Unable to send your message right now. Please try again.';
      try {
        const data = await response.json();
        if (data?.detail) {
          detail = typeof data.detail === 'string' ? data.detail : detail;
        }
      } catch {
        // Ignore JSON parsing failure on non-JSON error responses
      }
      throw new Error(detail);
    }

    return await response.json();
  }

  if (formspreeEndpoint) {
    const response = await fetch(formspreeEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error('The form service rejected the request. Please verify your inputs.');
    }

    return { delivered: true, message: 'Message delivered successfully.' };
  }

  return {
    delivered: false,
    unconfigured: true,
    message:
      'No live backend or email service is configured yet. Set VITE_API_BASE_URL (FastAPI) or VITE_FORMSPREE_ENDPOINT in .env to enable live delivery.',
  };
}

