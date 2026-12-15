import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/Auth.jsx';
import { api } from '../api/index.js';
import { careerById } from '../data/careers.js';

const fmt = (s) => new Date(s + 'T12:00:00').toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
const Status = ({ s }) => <span className={`status ${s.toLowerCase()}`}>{s[0] + s.slice(1).toLowerCase()}</span>;

export default function Dashboard() {
  const { user } = useAuth();
  const isC = user.role === 'COUNSELLOR';
  const [sessions, setSessions] = useState(null); const [a, setA] = useState(null); const [err, setErr] = useState('');
  const load = useCallback(() => { api.sessions().then(setSessions); if (!isC) api.latestAssessment().then(setA).catch(() => {}); }, [isC]);
  useEffect(() => { load(); }, [load]);
  const act = async (id, status) => { setErr(''); try { await api.updateSession(id, status); load(); } catch (e) { setErr(e.message); } };
  const upcoming = (sessions || []).filter((s) => ['PENDING', 'CONFIRMED'].includes(s.status));
  const past = (sessions || []).filter((s) => !['PENDING', 'CONFIRMED'].includes(s.status));
  const row = (s) => (
    <li className="card session" key={s.id}>
      <div><b>{fmt(s.date)}</b> at {s.slot}<br /><span className="muted">{isC ? `With ${s.seekerName}` : `With ${s.counsellorName}`}</span>{s.topic && <p className="topic">“{s.topic}”</p>}</div>
      <div className="right"><Status s={s.status} />
        {!isC && ['PENDING', 'CONFIRMED'].includes(s.status) && <button className="btn ghost small" onClick={() => act(s.id, 'CANCELLED')}>Cancel</button>}
        {isC && s.status === 'PENDING' && <><button className="btn small" onClick={() => act(s.id, 'CONFIRMED')}>Confirm</button><button className="btn ghost small" onClick={() => act(s.id, 'DECLINED')}>Decline</button></>}
      </div>
    </li>);
  return (
    <div className="page">
      <p className="eyebrow">{isC ? 'Counsellor dashboard' : 'Your dashboard'}</p>
      <h1>Hello, {user.name.split(' ')[0]}</h1>
      {err && <p className="error" role="alert">{err}</p>}
      {!isC && (
        <div className="grid3 quick">
          <Link className="card path-card a" to="/assessment"><h3>Career assessment</h3><p>3 minutes to your career matches.</p></Link>
          <Link className="card path-card b" to="/counsellors"><h3>Book a counsellor</h3><p>One-to-one guidance online.</p></Link>
          <Link className="card path-card c" to={{ break: '/careers', education: '/courses', business: '/business' }[user.situation] || '/careers'}><h3>{{ education: 'Courses for you', business: 'Start a business' }[user.situation] || 'Career options'}</h3><p>Picked for where you are now.</p></Link>
        </div>)}
      {!isC && (
        <section className="card">
          <h2>Your top matches</h2>
          {a ? (<><ul className="mini">{a.recommendations.slice(0, 3).map((r) => (<li key={r.careerId}><span>{careerById(r.careerId).title}</span><b>{r.match}%</b></li>))}</ul><Link to="/results">See full results</Link></>)
             : (<p className="muted">You have not taken the assessment yet. <Link to="/assessment">Take it now</Link>.</p>)}
        </section>)}
      <h2>{isC ? 'Session requests' : 'Upcoming sessions'}</h2>
      {!sessions ? <p className="muted">Loading…</p> : upcoming.length ? <ul className="stack plain">{upcoming.map(row)}</ul>
        : <p className="muted">{isC ? 'No requests yet.' : <>No sessions booked. <Link to="/counsellors">Find a counsellor</Link>.</>}</p>}
      {past.length > 0 && <><h2>History</h2><ul className="stack plain">{past.map(row)}</ul></>}
    </div>
  );
}
