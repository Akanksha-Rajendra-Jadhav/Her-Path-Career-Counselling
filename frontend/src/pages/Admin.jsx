import { useEffect, useState } from 'react';
import { api } from '../api/index.js';

const when = (iso) => (iso ? new Date(iso).toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '');
const day = (s) => new Date(s + 'T12:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
const Status = ({ s }) => <span className={`status ${s.toLowerCase()}`}>{s[0] + s.slice(1).toLowerCase()}</span>;

export default function Admin() {
  const [tab, setTab] = useState('sessions');
  const [data, setData] = useState({ sessions: null, messages: null, users: null });
  const [err, setErr] = useState('');
  const load = () => {
    setErr('');
    Promise.all([api.adminSessions(), api.adminMessages(), api.adminUsers()])
      .then(([sessions, messages, users]) => setData({ sessions, messages, users }))
      .catch((e) => setErr(e.message));
  };
  useEffect(load, []);
  const tabs = [['sessions', 'Session requests', data.sessions], ['messages', 'Contact messages', data.messages], ['users', 'Registered users', data.users]];
  return (
    <div className="page">
      <p className="eyebrow">Admin</p>
      <div className="between-head"><h1>Everything people sent you</h1><button className="btn ghost small" onClick={load}>Refresh</button></div>
      {err && <p className="error" role="alert">{err}</p>}
      <div className="skill-tabs" role="tablist">
        {tabs.map(([k, l, d]) => (
          <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? 'skill-tab on' : 'skill-tab'} onClick={() => setTab(k)}><b>{l}</b><small>{d ? `${d.length} total` : 'Loading…'}</small></button>))}
      </div>

      {tab === 'sessions' && (data.sessions?.length === 0 ? <p className="muted">No session requests yet.</p> : (
        <div className="table-wrap"><table className="table"><thead><tr><th>Date</th><th>Time</th><th>Booked by</th><th>Counsellor</th><th>Topic</th><th>Status</th><th>Requested on</th></tr></thead>
          <tbody>{(data.sessions || []).map((s) => (<tr key={s.id}><td>{day(s.date)}</td><td>{s.slot}</td><td>{s.seekerName}</td><td>{s.counsellorName}</td><td>{s.topic || '-'}</td><td><Status s={s.status} /></td><td>{when(s.createdAt)}</td></tr>))}</tbody></table></div>))}

      {tab === 'messages' && (data.messages?.length === 0 ? <p className="muted">No contact messages yet.</p> : (
        <div className="stack">{(data.messages || []).map((m) => (
          <article className="card" key={m.id}><div className="between-head"><h3>{m.name}</h3><span className="meta">{when(m.createdAt)}</span></div>
            <p><a href={`mailto:${m.email}`}>{m.email}</a></p><p>{m.message}</p></article>))}</div>))}

      {tab === 'users' && (
        <div className="table-wrap"><table className="table"><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Situation</th></tr></thead>
          <tbody>{(data.users || []).map((u) => (<tr key={u.id}><td>{u.name}</td><td>{u.email}</td><td>{u.role}</td><td>{u.situation || '-'}</td></tr>))}</tbody></table></div>)}
    </div>
  );
}
