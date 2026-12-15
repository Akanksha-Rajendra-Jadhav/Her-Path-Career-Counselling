import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { QUESTIONS, SCALE } from '../data/questions.js';
import { api } from '../api/index.js';

export default function Assessment() {
  const nav = useNavigate();
  const [i, setI] = useState(0);
  const [ans, setAns] = useState(Array(QUESTIONS.length).fill(0));
  const [busy, setBusy] = useState(false); const [err, setErr] = useState('');
  const q = QUESTIONS[i]; const last = i === QUESTIONS.length - 1;
  const pick = (v) => { const a = [...ans]; a[i] = v; setAns(a); };
  const finish = async () => {
    setBusy(true); setErr('');
    try { await api.submitAssessment(ans); nav('/results'); } catch (e) { setErr(e.message); setBusy(false); }
  };
  return (
    <div className="page narrow">
      <p className="eyebrow">Career assessment</p>
      <div className="progress" role="progressbar" aria-valuemin={0} aria-valuemax={QUESTIONS.length} aria-valuenow={i + 1}><div style={{ width: `${((i + 1) / QUESTIONS.length) * 100}%` }} /></div>
      <p className="muted">Question {i + 1} of {QUESTIONS.length}</p>
      <div className="card q-card">
        <h2>{q.text}</h2>
        <div className="scale" role="radiogroup" aria-label="How much does this describe you?">
          {SCALE.map((l, k) => (
            <button key={l} role="radio" aria-checked={ans[i] === k + 1} className={ans[i] === k + 1 ? 'on' : ''} onClick={() => pick(k + 1)}><b>{k + 1}</b><span>{l}</span></button>
          ))}
        </div>
      </div>
      {err && <p className="error" role="alert">{err}</p>}
      <div className="row between">
        <button className="btn ghost" disabled={i === 0} onClick={() => setI(i - 1)}>Back</button>
        {last ? <button className="btn" disabled={!ans[i] || busy} onClick={finish}>{busy ? 'Calculating…' : 'See my results'}</button>
              : <button className="btn" disabled={!ans[i]} onClick={() => setI(i + 1)}>Next</button>}
      </div>
    </div>
  );
}
