import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/index.js';
import { useAuth } from '../context/Auth.jsx';

export default function Events() {
  const { user } = useAuth();
  const [list, setList] = useState(null); const [err, setErr] = useState('');
  const load = () => api.events().then(setList);
  useEffect(() => { load(); }, [user]);
  const reg = async (id) => { setErr(''); try { await api.registerEvent(id); load(); } catch (e) { setErr(e.message); } };
  return (
    <div className="page">
      <p className="eyebrow">Workshops and meet-ups</p>
      <h1>Upcoming events</h1>
      {err && <p className="error" role="alert">{err}</p>}
      {!list ? <p className="muted">Loading…</p> : (
        <div className="grid2">{list.map((e) => (
          <article className="card event" key={e.id}>
            <p className="date">{new Date(e.date + 'T12:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })} · {e.place}</p>
            <h3>{e.title}</h3><p>{e.blurb}</p>
            {e.registered ? <span className="status confirmed">You are registered</span>
              : user ? <button className="btn small" onClick={() => reg(e.id)}>Register</button>
              : <Link className="btn ghost small" to="/login" state={{ from: '/events' }}>Log in to register</Link>}
          </article>))}</div>)}
    </div>
  );
}
