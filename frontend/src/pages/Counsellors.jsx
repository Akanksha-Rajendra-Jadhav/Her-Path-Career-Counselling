import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/index.js';

export const SLOTS = ['10:00', '11:30', '14:00', '16:00'];
const iso = (d) => d.toISOString().slice(0, 10);
function nextDays(n = 14) {
  const out = []; const d = new Date(); d.setHours(12);
  while (out.length < n) { d.setDate(d.getDate() + 1); if (d.getDay() !== 0) out.push(iso(d)); }
  return out;
}
const fmt = (s) => new Date(s + 'T12:00:00').toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });

function BookModal({ c, onClose, onDone }) {
  const days = nextDays();
  const [date, setDate] = useState(days[0]); const [slot, setSlot] = useState('');
  const [topic, setTopic] = useState(''); const [busy, setBusy] = useState([]);
  const [err, setErr] = useState(''); const [saving, setSaving] = useState(false);
  useEffect(() => { setSlot(''); api.busySlots(c.id, date).then(setBusy).catch(() => setBusy([])); }, [date, c.id]);
  useEffect(() => { const k = (e) => e.key === 'Escape' && onClose(); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, [onClose]);
  const book = async () => {
    setSaving(true); setErr('');
    try { await api.bookSession({ counsellorId: c.id, date, slot, topic }); onDone(); }
    catch (e) { setErr(e.message); setSaving(false); api.busySlots(c.id, date).then(setBusy); }
  };
  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal card" role="dialog" aria-modal="true" aria-label={`Book ${c.name}`} onClick={(e) => e.stopPropagation()}>
        <h2>Book {c.name}</h2>
        <p className="muted">{c.field}. Sessions are 45 minutes, online.</p>
        <h3>Pick a day</h3>
        <div className="chips">{days.map((d) => (<button key={d} className={d === date ? 'pill on' : 'pill'} onClick={() => setDate(d)}>{fmt(d)}</button>))}</div>
        <h3>Pick a time</h3>
        <div className="chips">{SLOTS.map((s) => (<button key={s} disabled={busy.includes(s)} className={s === slot ? 'pill on' : 'pill'} onClick={() => setSlot(s)}>{s}{busy.includes(s) ? ' (taken)' : ''}</button>))}</div>
        <label>What would you like help with? <small className="muted">(optional)</small>
          <textarea rows={3} maxLength={300} value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="e.g. Choosing between data science and product management" /></label>
        {err && <p className="error" role="alert">{err}</p>}
        <div className="row between"><button className="btn ghost" onClick={onClose}>Cancel</button><button className="btn" disabled={!slot || saving} onClick={book}>{saving ? 'Booking…' : 'Request session'}</button></div>
      </div>
    </div>
  );
}

export default function Counsellors() {
  const [list, setList] = useState(null); const [pick, setPick] = useState(null); const [done, setDone] = useState(false);
  useEffect(() => { api.counsellors().then(setList); }, []);
  return (
    <div className="page">
      <p className="eyebrow">One-to-one guidance</p>
      <h1>Choose a counsellor</h1>
      <p className="lead maxw">Pick someone whose focus matches your goal. The counsellor confirms your request, and you can follow it on your dashboard.</p>
      {done && <p className="notice" role="status">Request sent. <Link to="/dashboard">View it on your dashboard</Link>.</p>}
      {!list ? <p className="muted">Loading…</p> : (
        <div className="grid2">
          {list.map((c) => (
            <article className="card counsellor" key={c.id}>
              <div className="avatar" aria-hidden="true">{c.name.replace(/^(Dr\.|Prof\.)\s*/, '').split(' ').map((w) => w[0]).slice(0, 2).join('')}</div>
              <div><h3>{c.name}</h3><p className="field">{c.field}</p><p>{c.bio}</p>
                <p className="meta">{c.experience} experience · {c.languages}</p>
                <button className="btn small" onClick={() => { setDone(false); setPick(c); }}>Book a session</button></div>
            </article>))}
        </div>)}
      {pick && <BookModal c={pick} onClose={() => setPick(null)} onDone={() => { setPick(null); setDone(true); }} />}
    </div>
  );
}
