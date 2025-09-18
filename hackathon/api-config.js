// ...new file...
// Set this to your ngrok URL, e.g. "https://abcd-1234.ngrok.io" (no trailing slash)
window.API_BASE = 'https://2891ae93bf65.ngrok-free.app';

// Convenience helper used across pages so you don't need to update many fetch calls.
// Usage: apiFetch('/api/auth/patient/login', { method:'POST', body: JSON.stringify(data) })
window.apiFetch = (path, opts) => {
  if (!window.API_BASE) return fetch(path, opts);
  // If path already contains protocol assume full url
  if (/^https?:\/\//i.test(path)) return fetch(path, opts);
  // ensure leading slash
  const p = path.startsWith('/') ? path : '/' + path;
  return fetch(`${window.API_BASE}${p}`, opts);
};