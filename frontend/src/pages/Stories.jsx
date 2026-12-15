import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import StoryCard from '../components/StoryCard.jsx';
import { STORIES } from '../data/stories.js';

const TABS = { all: 'All stories', career: 'Career return', education: 'Education', business: 'Business' };
export default function Stories() {
  const [t, setT] = useState('all');
  const list = STORIES.filter((s) => t === 'all' || s.tag === t);
  return (
    <>
      <PageHero eyebrow="Success stories" title="Journeys of starting again" lead="Women of different ages and backgrounds restarted their careers, education and businesses. Here is how those journeys can look, step by step.">
        <p className="notice-inline">These are illustrative stories that show what is possible. Names and details are examples.</p>
      </PageHero>
      <section className="page">
        <div className="chips filters" role="group" aria-label="Story type">{Object.entries(TABS).map(([k, v]) => <button key={k} className={k === t ? 'pill on' : 'pill'} aria-pressed={k === t} onClick={() => setT(k)}>{v}</button>)}</div>
        <div className="grid2">{list.map((s, i) => <Reveal key={s.id} delay={(i % 2) * 70}><StoryCard s={s} full /></Reveal>)}</div>
        <Reveal className="card notice-card">
          <h3>Have a story of your own?</h3>
          <p>If you restarted after a break, your journey can give another woman the courage to begin. Tell us about it and we will get in touch before sharing anything.</p>
          <Link className="btn small" to="/contact">Share your story</Link>
        </Reveal>
      </section>
    </>
  );
}
