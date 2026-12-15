import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';
import { CAREER_OPTIONS, PATHWAYS } from '../data/careerOptions.js';

export default function Careers() {
  const [f, setF] = useState('all'); const [open, setOpen] = useState(null);
  const list = CAREER_OPTIONS.filter((c) => f === 'all' || c.tags.includes(f));
  return (
    <>
      <PageHero eyebrow="Career options" title="Careers you can begin or restart after a break" lead="Choose how you want to work. Each option shows why it suits returners, the skills involved and a realistic way to start." />
      <section className="page">
        <div className="chips filters" role="group" aria-label="Filter by way of working">
          {Object.entries(PATHWAYS).map(([k, v]) => <button key={k} className={k === f ? 'pill on' : 'pill'} aria-pressed={k === f} onClick={() => setF(k)}>{v}</button>)}
        </div>
        <p className="muted count">{list.length} option{list.length === 1 ? '' : 's'}</p>
        <div className="grid2">
          {list.map((c, i) => (
            <Reveal key={c.id} delay={(i % 2) * 70}>
              <article className="card option-full">
                <h3>{c.title}</h3>
                <p>{c.why}</p>
                <div className="chips">{c.skills.map((s) => <span className="chip soft" key={s}>{s}</span>)}</div>
                <button className="link-btn" aria-expanded={open === c.id} onClick={() => setOpen(open === c.id ? null : c.id)}>{open === c.id ? 'Hide' : 'How to start'}</button>
                {open === c.id && <div className="how"><p><b>How to start:</b> {c.start}</p><p className="meta"><Icon name="clock" size={15} /> Typical ramp-up: {c.ramp} (varies with your pace and prior experience)</p><Link to="/courses" className="btn small">Find courses</Link></div>}
              </article>
            </Reveal>))}
        </div>
        <Reveal className="card notice-card">
          <h3>Returning to a company after a break?</h3>
          <p>Several large employers run paid <b>returnship</b> programmes for people coming back after a break, including Google (Next Innings), Amazon (Rekindle), Microsoft (Springboard), IBM (Tech Re-Entry), Accenture (Return to Work), PayPal (Recharge India) and Thoughtworks (Vapasi). Details, eligibility and availability change, so check each company’s careers page for current openings.</p>
          <Link className="btn small" to="/assessment">Find the roles that match me</Link>
        </Reveal>
      </section>
    </>
  );
}
