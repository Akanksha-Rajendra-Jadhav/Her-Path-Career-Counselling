// DEMO MODE: a tiny in-browser "server" so the app runs without a backend.
// Data lives in localStorage. Every function mirrors an endpoint of the Spring Boot API.
import { scoreAnswers, recommend } from '../lib/recommend.js';
import { SEED_EVENTS } from '../data/events.js';

const KEY = 'herpath_demo_db';
const TOKEN = 'herpath_token';
const delay = (v) => new Promise((r) => setTimeout(() => r(structuredClone(v)), 120));
const fail = (message, status = 400) => Promise.reject(Object.assign(new Error(message), { status }));

async function hash(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

const COUNSELLORS = [
  ['Dr. Meera Kulkarni', 'meera@demo.herpath', 'Technology & Engineering', '12 years', 'English, Hindi, Marathi', 'Former engineering lead. Helps students and career-changers move into software, data and security roles.'],
  ['Anjali Deshmukh', 'anjali@demo.herpath', 'Returning to Work', '9 years', 'English, Hindi, Marathi', 'Specialises in career-break returns, confidence rebuilding and returnship programmes.'],
  ['Prof. Sunita Rao', 'sunita@demo.herpath', 'Education & Higher Studies', '15 years', 'English, Hindi', 'Guides students on degree choices, entrance exams, scholarships and study abroad.'],
  ['Farah Sheikh', 'farah@demo.herpath', 'Business & Leadership', '10 years', 'English, Hindi, Urdu', 'Founder coach for women entrepreneurs and first-time managers.'],
];

async function load() {
  let db = JSON.parse(localStorage.getItem(KEY) || 'null');
  if (!db) {
    const h = await hash('demo1234');
    db = {
      seq: 100,
      users: COUNSELLORS.map(([name, email, field, experience, languages, bio], i) => ({ id: i + 1, name, email, passwordHash: h, role: 'COUNSELLOR', field, experience, languages, bio })),
      assessments: [], sessions: [], eventRegs: [],
    };
    save(db);
  }
  if (!db.users.some((u) => u.role === 'ADMIN')) { // add the demo admin to databases created before admin existed
    db.users.push({ id: ++db.seq, name: 'Site Admin', email: 'admin@demo.herpath', passwordHash: await hash('demo1234'), role: 'ADMIN' });
    save(db);
  }
  return db;
}
const save = (db) => localStorage.setItem(KEY, JSON.stringify(db));
const pub = ({ passwordHash, ...u }) => u;

// A mock JWT: header.payload.signature (not secure, demo only).
const makeToken = (u) => `mock.${btoa(JSON.stringify({ sub: u.id, role: u.role, exp: Date.now() + 864e5 }))}.demo`;
function current(db) {
  const t = localStorage.getItem(TOKEN);
  if (!t) return null;
  try {
    const p = JSON.parse(atob(t.split('.')[1]));
    if (p.exp < Date.now()) return null;
    return db.users.find((u) => u.id === p.sub) || null;
  } catch { return null; }
}
async function auth(role) {
  const db = await load();
  const u = current(db);
  if (!u) throw Object.assign(new Error('Please log in.'), { status: 401 });
  if (role && u.role !== role) throw Object.assign(new Error('You do not have access to this.'), { status: 403 });
  return { db, u };
}
const wrap = (fn) => fn().then((v) => delay(v)).catch((e) => Promise.reject(e));

export const mock = {
  mode: 'demo',
  register: ({ name, email, password, role, situation }) => wrap(async () => {
    const db = await load();
    if (!name?.trim() || !email?.includes('@') || (password || '').length < 6) throw Object.assign(new Error('Enter your name, a valid email and a password of 6+ characters.'), { status: 400 });
    if (db.users.some((u) => u.email.toLowerCase() === email.toLowerCase())) throw Object.assign(new Error('That email is already registered.'), { status: 409 });
    const u = { id: ++db.seq, name: name.trim(), email: email.trim(), passwordHash: await hash(password), role: role === 'COUNSELLOR' ? 'COUNSELLOR' : 'USER', situation: situation || '' };
    if (u.role === 'COUNSELLOR') Object.assign(u, { field: 'General Career Guidance', experience: 'New', languages: 'English', bio: 'New counsellor on Her Path.' });
    db.users.push(u); save(db);
    return { token: makeToken(u), user: pub(u) };
  }),
  login: ({ email, password }) => wrap(async () => {
    const db = await load();
    const u = db.users.find((x) => x.email.toLowerCase() === (email || '').toLowerCase());
    if (!u || u.passwordHash !== await hash(password || '')) throw Object.assign(new Error('Incorrect email or password.'), { status: 401 });
    return { token: makeToken(u), user: pub(u) };
  }),
  me: () => wrap(async () => pub((await auth()).u)),
  submitAssessment: (answers) => wrap(async () => {
    const { db, u } = await auth('USER');
    const scores = scoreAnswers(answers);
    const a = { id: ++db.seq, userId: u.id, createdAt: new Date().toISOString(), scores, recommendations: recommend(scores) };
    db.assessments.push(a); save(db);
    return a;
  }),
  latestAssessment: () => wrap(async () => {
    const { db, u } = await auth('USER');
    return db.assessments.filter((a) => a.userId === u.id).at(-1) || null;
  }),
  counsellors: () => wrap(async () => (await load()).users.filter((u) => u.role === 'COUNSELLOR').map(pub)),
  busySlots: (counsellorId, date) => wrap(async () => (await load()).sessions.filter((s) => s.counsellorId === counsellorId && s.date === date && ['PENDING', 'CONFIRMED'].includes(s.status)).map((s) => s.slot)),
  bookSession: ({ counsellorId, date, slot, topic }) => wrap(async () => {
    const { db, u } = await auth('USER');
    if (!db.users.some((x) => x.id === counsellorId && x.role === 'COUNSELLOR')) throw Object.assign(new Error('Counsellor not found.'), { status: 404 });
    if (!date || !slot) throw Object.assign(new Error('Choose a date and time.'), { status: 400 });
    if (db.sessions.some((s) => s.counsellorId === counsellorId && s.date === date && s.slot === slot && ['PENDING', 'CONFIRMED'].includes(s.status))) throw Object.assign(new Error('That slot was just taken. Please pick another.'), { status: 409 });
    const s = { id: ++db.seq, seekerId: u.id, counsellorId, date, slot, topic: (topic || '').trim(), status: 'PENDING', createdAt: new Date().toISOString() };
    db.sessions.push(s); save(db);
    return s;
  }),
  sessions: () => wrap(async () => {
    const { db, u } = await auth();
    const mine = db.sessions.filter((s) => (u.role === 'COUNSELLOR' ? s.counsellorId === u.id : s.seekerId === u.id));
    const name = (id) => db.users.find((x) => x.id === id)?.name || 'Unknown';
    return mine.map((s) => ({ ...s, counsellorName: name(s.counsellorId), seekerName: name(s.seekerId) })).sort((a, b) => (a.date + a.slot).localeCompare(b.date + b.slot));
  }),
  updateSession: (id, status) => wrap(async () => {
    const { db, u } = await auth();
    const s = db.sessions.find((x) => x.id === id);
    if (!s) throw Object.assign(new Error('Session not found.'), { status: 404 });
    const ok = (u.role === 'USER' && s.seekerId === u.id && status === 'CANCELLED') || (u.role === 'COUNSELLOR' && s.counsellorId === u.id && ['CONFIRMED', 'DECLINED'].includes(status));
    if (!ok) throw Object.assign(new Error('You cannot make that change.'), { status: 403 });
    s.status = status; save(db);
    return s;
  }),
  adminMessages: () => wrap(async () => { const { db } = await auth('ADMIN'); return [...(db.messages || [])].reverse(); }),
  adminSessions: () => wrap(async () => {
    const { db } = await auth('ADMIN');
    const name = (id) => db.users.find((x) => x.id === id)?.name || 'Unknown';
    return [...db.sessions].reverse().map((s) => ({ ...s, counsellorName: name(s.counsellorId), seekerName: name(s.seekerId) }));
  }),
  adminUsers: () => wrap(async () => { const { db } = await auth('ADMIN'); return [...db.users].reverse().map(pub); }),
  contact: ({ name, email, message }) => wrap(async () => {
    if (!name?.trim() || !email?.includes('@') || !message?.trim()) throw Object.assign(new Error('Please fill in your name, a valid email and a message.'), { status: 400 });
    const db = await load();
    (db.messages ||= []).push({ id: ++db.seq, name: name.trim(), email: email.trim(), message: message.trim().slice(0, 1000), createdAt: new Date().toISOString() });
    save(db);
    return { ok: true };
  }),
  events: () => wrap(async () => {
    const db = await load();
    const t = localStorage.getItem(TOKEN); const u = t ? current(db) : null;
    return SEED_EVENTS.map((e) => ({ ...e, registered: !!u && db.eventRegs.some((r) => r.eventId === e.id && r.userId === u.id) }));
  }),
  registerEvent: (eventId) => wrap(async () => {
    const { db, u } = await auth();
    if (!db.eventRegs.some((r) => r.eventId === eventId && r.userId === u.id)) { db.eventRegs.push({ eventId, userId: u.id }); save(db); }
    return { ok: true };
  }),
};
