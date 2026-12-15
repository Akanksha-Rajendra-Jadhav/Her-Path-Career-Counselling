import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/Auth.jsx';
import { api } from '../api/index.js';

function Shell({ title, sub, children, foot }) {
  return (
    <div className="page narrow">
      <div className="card form-card">
        <h1>{title}</h1><p className="muted">{sub}</p>
        {children}
        <p className="muted center foot">{foot}</p>
      </div>
    </div>
  );
}

export function Login() {
  const { login } = useAuth();
  const nav = useNavigate(); const loc = useLocation();
  const [f, setF] = useState({ email: '', password: '' });
  const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault(); setErr(''); setBusy(true);
    try { const u = await login(f); nav(loc.state?.from || (u.role === 'ADMIN' ? '/admin' : '/dashboard'), { replace: true }); }
    catch (x) { setErr(x.message); } finally { setBusy(false); }
  };
  return (
    <Shell title="Welcome back" sub="Log in to continue." foot={<>New here? <Link to="/register">Create an account</Link></>}>
      <form onSubmit={submit} noValidate>
        <label>Email<input type="email" autoComplete="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} required /></label>
        <label>Password<input type="password" autoComplete="current-password" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} required /></label>
        {err && <p className="error" role="alert">{err}</p>}
        <button className="btn block" disabled={busy}>{busy ? 'Logging in…' : 'Log in'}</button>
      </form>
      {api.mode === 'demo' && <p className="hint">Demo counsellor login: <code>meera@demo.herpath</code> / <code>demo1234</code></p>}
    </Shell>
  );
}

export function Register() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [f, setF] = useState({ name: '', email: '', password: '', role: 'USER', situation: '' });
  const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault(); setErr(''); setBusy(true);
    try { const u = await register(f); nav(u.role === 'USER' ? '/assessment' : '/dashboard', { replace: true }); }
    catch (x) { setErr(x.message); } finally { setBusy(false); }
  };
  return (
    <Shell title="Create your account" sub="It is free and takes a minute." foot={<>Already registered? <Link to="/login">Log in</Link></>}>
      <form onSubmit={submit} noValidate>
        <div className="seg" role="radiogroup" aria-label="Account type">
          {[['USER', 'I want guidance'], ['COUNSELLOR', 'I am a counsellor']].map(([v, l]) => (
            <button type="button" key={v} role="radio" aria-checked={f.role === v} className={f.role === v ? 'on' : ''} onClick={() => setF({ ...f, role: v })}>{l}</button>
          ))}
        </div>
        {f.role === 'USER' && (
          <label>Where are you right now? <small className="muted">(optional)</small>
            <select value={f.situation} onChange={(e) => setF({ ...f, situation: e.target.value })}>
              <option value="">Choose one</option>
              <option value="break">Returning after marriage or a career break</option>
              <option value="education">I have an education gap</option>
              <option value="business">I want to start a business</option>
              <option value="fresh">I am a recent graduate</option>
              <option value="change">I want to change my career</option>
            </select>
          </label>)}
        <label>Full name<input autoComplete="name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} required /></label>
        <label>Email<input type="email" autoComplete="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} required /></label>
        <label>Password<input type="password" autoComplete="new-password" minLength={6} value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} required /><small className="muted">At least 6 characters</small></label>
        {err && <p className="error" role="alert">{err}</p>}
        <button className="btn block" disabled={busy}>{busy ? 'Creating…' : 'Create account'}</button>
      </form>
    </Shell>
  );
}
