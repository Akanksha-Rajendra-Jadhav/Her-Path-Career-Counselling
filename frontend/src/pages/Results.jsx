import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/index.js';
import { TYPES } from '../data/questions.js';
import { careerById } from '../data/careers.js';

export default function Results() {
  const [a, setA] = useState(undefined);
  useEffect(() => { api.latestAssessment().then(setA).catch(() => setA(null)); }, []);
  if (a === undefined) return <div className="page"><p className="muted">Loading…</p></div>;
  if (!a) return (<div className="page narrow"><h1>No results yet</h1><p className="muted">Take the assessment to see your matches.</p><Link className="btn" to="/assessment">Take the assessment</Link></div>);
  const top = Object.entries(a.scores).sort((x, y) => y[1] - x[1]);
  const recs = a.recommendations.slice(0, 8);
  return (
    <div className="page">
      <p className="eyebrow">Your results</p>
      <h1>You lean <em>{TYPES[top[0][0]].name}</em> and <em>{TYPES[top[1][0]].name}</em></h1>
      <p className="lead maxw">{TYPES[top[0][0]].blurb} {TYPES[top[1][0]].blurb}</p>
      <div className="split">
        <section className="card">
          <h2>Interest profile</h2>
          {top.map(([k, v]) => (<div className="bar-row" key={k}><span>{TYPES[k].name}</span><div className="track"><div style={{ width: `${v}%` }} /></div><b>{v}</b></div>))}
        </section>
        <section>
          <h2>Careers that fit you</h2>
          <div className="stack">
            {recs.map((r, idx) => { const c = careerById(r.careerId); return (
              <details className="card career" key={c.id} open={idx === 0}>
                <summary><span className="rank">{idx + 1}</span><span className="ctitle">{c.title}</span><span className="match">{r.match}% match</span></summary>
                <p>{c.summary}</p>
                <p><b>Key skills:</b> {c.skills.join(', ')}</p>
                <p><b>Typical path:</b> {c.path}</p>
              </details>); })}
          </div>
        </section>
      </div>
      <div className="row"><Link className="btn" to="/counsellors">Book a counsellor</Link><Link className="btn ghost" to="/assessment">Retake assessment</Link></div>
    </div>
  );
}
