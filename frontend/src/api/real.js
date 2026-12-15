// REAL MODE: talks to the Spring Boot backend (set VITE_API_URL).
const BASE = import.meta.env.VITE_API_URL;
const TOKEN = 'herpath_token';

async function call(path, { method = 'GET', body } = {}) {
  const token = localStorage.getItem(TOKEN);
  const res = await fetch(`${BASE}/api${path}`, {
    method,
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;
  if (!res.ok) throw Object.assign(new Error(data?.message || 'Something went wrong.'), { status: res.status });
  return data;
}

export const real = {
  mode: 'live',
  register: (b) => call('/auth/register', { method: 'POST', body: b }),
  login: (b) => call('/auth/login', { method: 'POST', body: b }),
  me: () => call('/me'),
  submitAssessment: (answers) => call('/assessments', { method: 'POST', body: { answers } }),
  latestAssessment: () => call('/assessments/latest'),
  counsellors: () => call('/counsellors'),
  busySlots: (id, date) => call(`/counsellors/${id}/busy?date=${date}`),
  bookSession: (b) => call('/sessions', { method: 'POST', body: b }),
  sessions: () => call('/sessions'),
  updateSession: (id, status) => call(`/sessions/${id}`, { method: 'PATCH', body: { status } }),
  adminMessages: () => call('/admin/messages'),
  adminSessions: () => call('/admin/sessions'),
  adminUsers: () => call('/admin/users'),
  contact: (b) => call('/contact', { method: 'POST', body: b }),
  events: () => call('/events'),
  registerEvent: (id) => call(`/events/${id}/register`, { method: 'POST' }),
};
