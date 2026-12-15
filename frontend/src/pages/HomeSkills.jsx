import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';
import { CRAFTS, CRAFT_LEARN, CRAFT_STEPS } from '../data/crafts.js';

export default function HomeSkills() {
  const [id, setId] = useState(CRAFTS[0].id);
  const cat = CRAFTS.find((c) => c.id === id);
  return (
    <>
      <PageHero eyebrow="Learn at home" title="Skills you can learn at home, at your own pace" lead="No degree needed. Pick a skill you enjoy, learn it from home, and turn it into a hobby, a gift or a small business." />
      <section className="page">
        <h2>1. Choose what you like</h2>
        <div className="skill-tabs" role="tablist" aria-label="Skill categories">
          {CRAFTS.map((c) => (
            <button key={c.id} role="tab" aria-selected={c.id === id} className={c.id === id ? 'skill-tab on' : 'skill-tab'} onClick={() => setId(c.id)}>
              <span className="path-icon sm"><Icon name={c.icon} /></span>
              <b>{c.title}</b>
              <small>{c.items.length} skills</small>
            </button>))}
        </div>

        <div className="skill-panel" role="tabpanel" key={cat.id}>
          <h2>{cat.title}</h2>
          <p className="lead maxw">{cat.intro}</p>
          <div className="grid2">
            {cat.items.map((it) => (
              <article className="card skill" key={it.name}>
                <h3>{it.name}</h3>
                <p>{it.d}</p>
              </article>))}
          </div>
        </div>
      </section>

      <section className="page tint">
        <div className="bar">
          <Reveal><h2>2. Start in three easy steps</h2></Reveal>
          <ol className="roadmap">
            {CRAFT_STEPS.map(([t, d], i) => <Reveal as="li" key={t} delay={i * 60}><span className="num">{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></Reveal>)}
          </ol>
        </div>
      </section>

      <section className="page">
        <Reveal><h2>3. Where to learn from home</h2><p className="muted maxw">Try free videos first. If you decide to pay for a course, check the fee, syllabus and reviews before you join.</p></Reveal>
        <div className="grid3">
          {CRAFT_LEARN.map((l, i) => (
            <Reveal key={l.name} delay={(i % 3) * 60}>
              <article className="card course">
                <div className="course-head"><span className={`chip ${l.cost === 'free' ? 'free' : 'paid'}`}>{l.cost === 'free' ? 'Free' : 'Check fees'}</span></div>
                <h3>{l.name}</h3>
                <p>{l.note}</p>
                <a className="btn ghost small" href={l.url} target="_blank" rel="noreferrer">Open website <Icon name="external" size={15} /></a>
              </article>
            </Reveal>))}
        </div>
        <Reveal className="card notice-card">
          <h3>Ready to earn from your skill?</h3>
          <p>See business ideas by budget and time, the steps to start, and loans made for women entrepreneurs.</p>
          <Link className="btn small" to="/business">Start a business</Link>
        </Reveal>
      </section>
    </>
  );
}
