import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';

const DO = [
  ['compass', 'Know your strengths', 'A short interest assessment turns what you enjoy into ranked career matches.', 'sparkle'],
  ['book', 'Learn what is available', 'Clear lists of courses, certificates and ways to finish your education.', 'book'],
  ['briefcase', 'Find a route back to work', 'Roles, returnships and flexible options that welcome career breaks.', 'briefcase'],
  ['leaf', 'Build something of your own', 'Business ideas, steps, loans and schemes made for women entrepreneurs.', 'leaf'],
];
const WHO = ['Women who paused work after marriage or to raise children', 'Women with a long education gap who want to finish school or a degree', 'Graduates unsure how to begin without work experience', 'Women who want to start a home-based or small business', 'Anyone changing direction later in life'];

export default function About() {
  return (
    <>
      <PageHero eyebrow="About Her Path" title="We help women begin again, with clarity and confidence" lead="Her Path is a career guidance platform for women who have taken a break, whether for marriage, family, health or education. We believe a break is a chapter, not a full stop." />
      <section className="page">
        <Reveal><h2>What we do</h2></Reveal>
        <div className="grid4">
          {DO.map(([, t, d, ic], i) => (<Reveal key={t} delay={i * 60}><article className="card"><span className="path-icon sm"><Icon name={ic} /></span><h3>{t}</h3><p>{d}</p></article></Reveal>))}
        </div>
      </section>
      <section className="page tint">
        <div className="bar split-2">
          <Reveal><h2>Who this is for</h2><ul className="check-list">{WHO.map((w) => <li key={w}><Icon name="check" size={18} className="ok" />{w}</li>)}</ul></Reveal>
          <Reveal delay={100}><div className="card"><h3>How it works</h3><ol className="steps-list"><li>Create a free account.</li><li>Take the career assessment.</li><li>Explore careers, courses and business ideas.</li><li>Book a one-to-one session with a counsellor.</li><li>Join workshops and meet-ups.</li></ol><Link className="btn" to="/register">Get started</Link></div></Reveal>
        </div>
      </section>
    </>
  );
}
