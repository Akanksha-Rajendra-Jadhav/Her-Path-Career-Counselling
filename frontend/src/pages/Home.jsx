import { Link } from 'react-router-dom';
import { useAuth } from '../context/Auth.jsx';
import Icon from '../components/Icon.jsx';
import Reveal from '../components/Reveal.jsx';
import Photo from '../components/Photo.jsx';
import HeroSlider from '../components/HeroSlider.jsx';
import StoryCard from '../components/StoryCard.jsx';
import { STORIES } from '../data/stories.js';
import { CAREER_OPTIONS } from '../data/careerOptions.js';
import { COURSES } from '../data/courses.js';
import { GALLERY } from '../data/gallery.js';

const PATHS = [
  { to: '/careers', icon: 'briefcase', t: 'Return to work', d: 'After marriage, children or a family break. See roles that welcome returners and how to start.', c: 'a' },
  { to: '/courses', icon: 'cap', t: 'Learn and finish your education', d: 'Complete Class 12 or a degree, or pick up a new skill with free and affordable courses.', c: 'b' },
  { to: '/learn-at-home', icon: 'scissors', t: 'Learn a skill at home', d: 'Embroidery, tailoring, knitting, crochet and handmade crafts you can learn from home.', c: 'd' },
  { to: '/business', icon: 'leaf', t: 'Start your own business', d: 'Ideas by budget and time, the steps to begin, and loans and schemes made for women.', c: 'c' },
];
const TRUTHS = [
  ['“A gap ends my chances.”', 'Employers now run returnship programmes built for people coming back after a break.'],
  ['“My skills are out of date.”', 'Free and low-cost courses can refresh them in months, at your own pace.'],
  ['“I am too old to start.”', 'Many women begin new careers and businesses in their 30s, 40s and beyond.'],
];

export default function Home() {
  const { user } = useAuth();
  const cta = !user ? ['/register', 'Create free account'] : user.role === 'USER' ? ['/assessment', 'Take the career assessment'] : ['/dashboard', 'Open dashboard'];
  return (
    <>
      <section className="hero hero-video">
        <HeroSlider />
        <div className="bar hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">For women returning after marriage, family breaks or education gaps</p>
            <h1>Your break is not a gap. It is a <em>chapter</em>, and the next one is yours.</h1>
            <p className="lead">Explore career options, free and affordable courses, and practical steps to start your own business. Then talk to a counsellor who understands your journey.</p>
            <div className="row">
              <Link className="btn big" to={cta[0]}>{cta[1]}</Link>
              <a className="btn ghost big" href="#paths">Explore your options</a>
            </div>
            <ul className="ticks"><li>Free to use</li><li>Made for career breaks</li><li>Private to your account</li></ul>
          </div>
        </div>
      </section>

      <section className="page" id="paths">
        <Reveal><p className="eyebrow">Where are you right now?</p><h2>Choose the path that fits your life</h2></Reveal>
        <div className="grid4">
          {PATHS.map((p, i) => (
            <Reveal key={p.to} delay={i * 80}>
              <Link to={p.to} className={`card path-card ${p.c}`}>
                <span className="path-icon"><Icon name={p.icon} size={26} /></span>
                <h3>{p.t}</h3><p>{p.d}</p>
                <span className="more">Explore <Icon name="arrow" size={16} /></span>
              </Link>
            </Reveal>))}
        </div>
      </section>

      <section className="page tint">
        <div className="bar">
          <Reveal><p className="eyebrow">Myths we hear every day</p><h2>What holds women back, and what is true</h2></Reveal>
          <div className="grid3">
            {TRUTHS.map(([m, t], i) => (
              <Reveal key={m} delay={i * 80}><article className="card truth"><p className="myth">{m}</p><p><Icon name="check" size={18} className="ok" /> {t}</p></article></Reveal>))}
          </div>
        </div>
      </section>

      <section className="page">
        <Reveal className="between-head"><div><p className="eyebrow">Career options</p><h2>Roles that fit around your life</h2></div><Link className="btn ghost small" to="/careers">See all options</Link></Reveal>
        <div className="grid3">
          {CAREER_OPTIONS.slice(0, 6).map((c, i) => (
            <Reveal key={c.id} delay={(i % 3) * 80}>
              <Link to="/careers" className="card option">
                <h3>{c.title}</h3><p>{c.why}</p>
                <p className="meta"><Icon name="clock" size={15} /> Typical ramp-up: {c.ramp}</p>
              </Link>
            </Reveal>))}
        </div>
      </section>

      <section className="page tint">
        <div className="bar">
          <Reveal className="between-head"><div><p className="eyebrow">Success stories</p><h2>Women who made the move</h2></div><Link className="btn ghost small" to="/stories">Read more stories</Link></Reveal>
          <div className="grid3">{STORIES.slice(0, 3).map((s, i) => <Reveal key={s.id} delay={i * 80}><StoryCard s={s} /></Reveal>)}</div>
          <p className="muted small-note">Illustrative stories showing what is possible.</p>
        </div>
      </section>

      <section className="page">
        <Reveal className="between-head"><div><p className="eyebrow">Learn without limits</p><h2>Free and affordable ways to upskill</h2></div><Link className="btn ghost small" to="/courses">Browse courses</Link></Reveal>
        <div className="grid4">
          {COURSES.filter((c) => c.cost === 'free').slice(0, 4).map((c, i) => (
            <Reveal key={c.id} delay={i * 60}><a className="card course-mini" href={c.url} target="_blank" rel="noreferrer"><span className="chip free">Free</span><h3>{c.provider}</h3><p>{c.title}</p></a></Reveal>))}
        </div>
      </section>

      <section className="page tint">
        <div className="bar">
          <Reveal className="between-head"><div><p className="eyebrow">Our community</p><h2>Moments from our workshops</h2></div><Link className="btn ghost small" to="/gallery">Open gallery</Link></Reveal>
          <div className="gallery-strip">
            {GALLERY.slice(0, 4).map((g, i) => (
              <Reveal key={g.id} delay={i * 60}><Link to="/gallery" className="gtile"><Photo src={g.src} alt={g.title} hue={g.hue}><Icon name={g.icon} size={34} /></Photo><span>{g.title}</span></Link></Reveal>))}
          </div>
        </div>
      </section>

      <section className="page cta-band">
        <div className="bar center">
          <Reveal>
            <h2>Ready to take the first step?</h2>
            <p className="lead on-dark">Take a 3-minute assessment, see careers that match your strengths and book a one-to-one session.</p>
            <Link className="btn big sun" to={cta[0]}>{cta[1]}</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
