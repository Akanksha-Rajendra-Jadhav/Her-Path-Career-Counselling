import { Link } from 'react-router-dom';
import { RESOURCES } from '../data/resources.js';

export default function Resources() {
  return (
    <div className="page">
      <p className="eyebrow">Free guides</p>
      <h1>Career resources</h1>
      <div className="grid3">
        {RESOURCES.map((r) => (
          <article className="card" key={r.title}><h3>{r.title}</h3><p>{r.text}</p>{r.to && <Link className="btn small" to={r.to}>{r.cta}</Link>}</article>))}
      </div>
    </div>
  );
}
