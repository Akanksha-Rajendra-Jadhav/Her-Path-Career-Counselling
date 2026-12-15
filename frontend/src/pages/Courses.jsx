import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';
import { COURSES, COURSE_GOALS, COST } from '../data/courses.js';

export default function Courses() {
  const [g, setG] = useState('all'); const [c, setC] = useState('all');
  const list = COURSES.filter((x) => (g === 'all' || x.goal === g) && (c === 'all' || x.cost === c));
  return (
    <>
      <PageHero eyebrow="Courses" title="Learn, finish your education, or pick up a new skill" lead="From completing Class 12 to job-ready tech skills. Start with free options, learn at your own pace and add a certificate when you are ready.">
        <div className="row"><span className="chip free">Free</span><span className="muted">options need nothing but time.</span></div>
      </PageHero>
      <section className="page">
        <div className="filters-box">
          <div><p className="fl">I want to</p><div className="chips">{Object.entries(COURSE_GOALS).map(([k, v]) => <button key={k} className={k === g ? 'pill on' : 'pill'} aria-pressed={k === g} onClick={() => setG(k)}>{v}</button>)}</div></div>
          <div><p className="fl">Cost</p><div className="chips">{Object.entries(COST).map(([k, v]) => <button key={k} className={k === c ? 'pill on' : 'pill'} aria-pressed={k === c} onClick={() => setC(k)}>{v}</button>)}</div></div>
        </div>
        <p className="muted count">{list.length} course{list.length === 1 ? '' : 's'}</p>
        {list.length === 0 ? <p className="card">No courses match these filters. Try “Everything”.</p> : (
          <div className="grid2">
            {list.map((x, i) => (
              <Reveal key={x.id} delay={(i % 2) * 70}>
                <article className="card course">
                  <div className="course-head"><span className={`chip ${x.cost === 'free' ? 'free' : 'paid'}`}>{x.cost === 'free' ? 'Free' : 'Paid / certificate fee'}</span><span className="meta">{x.format}</span></div>
                  <h3>{x.title}</h3>
                  <p className="provider">{x.provider}</p>
                  <p>{x.note}</p>
                  <a className="btn ghost small" href={x.url} target="_blank" rel="noreferrer">Visit website <Icon name="external" size={15} /></a>
                </article>
              </Reveal>))}
          </div>)}
        <Reveal className="card notice-card">
          <h3>Education gap? You can still finish.</h3>
          <p>Open schooling (NIOS) and open universities (IGNOU, YCMOU) let you complete Class 10, Class 12 and degrees through distance learning, without attending daily classes. Check each website for current admission dates, fees and eligibility. Looking for hands-on skills like embroidery, tailoring or crochet? See <Link to="/learn-at-home">Learn at Home</Link>. Course details and fees change, so confirm them before you enrol.</p>
        </Reveal>
      </section>
    </>
  );
}
