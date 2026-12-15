import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';
import { BIZ_STEPS, BIZ_IDEAS, BIZ_FUNDING } from '../data/business.js';

const BUDGET = { all: 'Any budget', low: 'Under ₹10,000', mid: '₹10,000 to ₹50,000', high: 'Above ₹50,000' };
const TIME = { all: 'Any time', few: '1 to 3 hours a day', part: '4 to 6 hours a day', full: 'Full day' };

export default function Business() {
  const [b, setB] = useState('all'); const [t, setT] = useState('all');
  const ideas = BIZ_IDEAS.filter((x) => (b === 'all' || x.budget === b) && (t === 'all' || x.time === t));
  return (
    <>
      <PageHero eyebrow="Start a business" title="Turn what you already know into income" lead="Many women start from home with a small budget. Find ideas that match your time and money, follow six clear steps, and see the loans and schemes that can help." />
      <section className="page">
        <Reveal><h2>Business ideas that fit you</h2></Reveal>
        <div className="filters-box">
          <div><p className="fl">Starting budget (rough estimate)</p><div className="chips">{Object.entries(BUDGET).map(([k, v]) => <button key={k} className={k === b ? 'pill on' : 'pill'} aria-pressed={k === b} onClick={() => setB(k)}>{v}</button>)}</div></div>
          <div><p className="fl">Time you can give</p><div className="chips">{Object.entries(TIME).map(([k, v]) => <button key={k} className={k === t ? 'pill on' : 'pill'} aria-pressed={k === t} onClick={() => setT(k)}>{v}</button>)}</div></div>
        </div>
        <p className="muted count">{ideas.length} idea{ideas.length === 1 ? '' : 's'}</p>
        {ideas.length === 0 ? <p className="card">No ideas match both filters. Try a wider budget or more time.</p> : (
          <div className="grid3">
            {ideas.map((x, i) => (
              <Reveal key={x.id} delay={(i % 3) * 60}>
                <article className="card idea">
                  <div className="chips"><span className="chip soft">{BUDGET[x.budget]}</span><span className="chip soft">{TIME[x.time]}</span></div>
                  <h3>{x.title}</h3>
                  <p><b>First steps:</b> {x.start}</p>
                  <p className="meta"><Icon name="check" size={15} /> Skill: {x.skill}. Licences: {x.need}</p>
                </article>
              </Reveal>))}
          </div>)}
        <p className="muted small-note">Budgets and time are rough guides and vary by city and scale.</p>
      </section>

      <section className="page tint">
        <div className="bar">
          <Reveal><p className="eyebrow">Your roadmap</p><h2>Six steps from idea to first customers</h2></Reveal>
          <ol className="roadmap">
            {BIZ_STEPS.map((s, i) => (<Reveal as="li" key={s.t} delay={i * 60}><span className="num">{i + 1}</span><div><h3>{s.t}</h3><p>{s.d}</p></div></Reveal>))}
          </ol>
        </div>
      </section>

      <section className="page">
        <Reveal><p className="eyebrow">Funding and support</p><h2>Loans, schemes and registrations</h2></Reveal>
        <div className="grid2">
          {BIZ_FUNDING.map((f, i) => (
            <Reveal key={f.name} delay={(i % 2) * 70}>
              <article className="card fund">
                <h3>{f.name}</h3>
                <ul>{f.points.map((p) => <li key={p}>{p}</li>)}</ul>
                <a className="btn ghost small" href={f.url} target="_blank" rel="noreferrer">Official website <Icon name="external" size={15} /></a>
              </article>
            </Reveal>))}
        </div>
        <Reveal className="card notice-card">
          <h3>Before you apply</h3>
          <p>Scheme limits, eligibility and rules change over time. Always confirm the latest details on the official website or with your bank, and compare interest rates and repayment terms before you borrow. Want to talk it through?</p>
          <Link className="btn small" to="/counsellors">Book a business counsellor</Link>
        </Reveal>
      </section>
    </>
  );
}
