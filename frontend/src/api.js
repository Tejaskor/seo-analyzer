// Base URL of the backend API.
// - In local dev VITE_API_URL is empty, so requests hit "/api" and Vite's
//   dev-server proxy (see vite.config.js) forwards them to the local backend.
// - In a hosted build (e.g. GitHub Pages) VITE_API_URL points at the deployed
//   backend, e.g. https://seo-p307.onrender.com (see .env.production).
const API_ORIGIN = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

// Public base used for API calls and for building absolute URLs (SSE, downloads).
export const API_BASE = `${API_ORIGIN}/api`;

// Turn a backend-relative path (e.g. "/exports/foo.pdf") into an absolute URL
// against the configured backend origin so links work from GitHub Pages too.
export function absoluteUrl(path) {
  if (!path) return path;
  if (/^https?:\/\//i.test(path)) return path; // already absolute
  return `${API_ORIGIN}${path.startsWith('/') ? '' : '/'}${path}`;
}

async function http(path, init) {
  const res = await fetch(API_BASE + path, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res.json();
}

export const api = {
  listReports: () => http('/reports'),
  getReport: (id) => http(`/reports/${id}`),
  deleteReport: (id) => http(`/reports/${id}`, { method: 'DELETE' }),
  startAudit: (body) => http('/audit', { method: 'POST', body: JSON.stringify(body) }),
  cancelAudit: (id) => http(`/audit/${id}/cancel`, { method: 'POST' }),
  status: (id) => http(`/audit/${id}/status`),
  compare: (a, b) => http(`/compare/${a}/${b}`),
  exportPdf: (id, executive = false) => http(`/reports/${id}/export/pdf`, { method: 'POST', body: JSON.stringify({ executive }) }),
  exportCsv: (id) => http(`/reports/${id}/export/csv`, { method: 'POST' }),
  exportJson: (id) => http(`/reports/${id}/export/json`, { method: 'POST' }),
};
