import { useState } from 'react';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';
import { SITE } from '../config/site.js';
import { api } from '../api/index.js';

const FAQ = [
  ['Who can use Her Path?', 'Any woman who wants to start, restart or change her career, finish her education or start a business. It is especially built for those returning after a break.'],
  ['Is it free?', 'Creating an account, the assessment and all the guidance pages are free.'],
  ['Do I need work experience?', 'No. Many options on the site are for people with little or no recent experience.'],
  ['How do counselling sessions work?', 'Choose a counsellor, request a day and time, and they confirm. Sessions are online and last about 45 minutes.'],
  ['Can I share my story?', 'Yes. Send us a message and we will contact you before sharing anything.'],
];

export default function Contact() {
  const [f, setF] = useState({ name: '', email: '', message: '' });
  const [state, setState] = useState('idle'); const [err, setErr] = useState('');
  const submit = async (e) => {
    e.preventDefault(); setErr(''); setState('busy');
    try { await api.contact(f); setState('done'); setF({ name: '', email: '', message: '' }); }
    catch (x) { setErr(x.message); setState('idle'); }
  };
  return (
    <>
      <PageHero eyebrow="Contact" title="We are here to help you begin" lead="Questions about careers, courses or counselling? Send a message and we will reply." />
      <section className="page">
        <div className="split-2">
          <Reveal>
            <div className="card">
              <h3>Contact information</h3>
              <ul className="contact-list">
                <li><Icon name="mail" /><span><b>Email</b><br /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></span></li>
                <li><Icon name="pin" /><span><b>Location</b><br />{SITE.city}</span></li>
                <li><Icon name="clock" /><span><b>Office hours</b><br />{SITE.hours}</span></li>
              </ul>
              <div className="row">{Object.entries(SITE.social).filter(([, u]) => u).map(([k, u]) => <a key={k} className="btn ghost small" href={u} target="_blank" rel="noreferrer">{k[0].toUpperCase() + k.slice(1)}</a>)}</div>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <form className="card" onSubmit={submit} noValidate>
              <h3>Send a message</h3>
              {state === 'done' && <p className="notice" role="status">Thank you. Your message was sent and we will reply soon.</p>}
              <label>Name<input value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoComplete="name" required /></label>
              <label>Email<input type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} autoComplete="email" required /></label>
              <label>Message<textarea rows={5} maxLength={1000} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} required /></label>
              {err && <p className="error" role="alert">{err}</p>}
              <button className="btn block" disabled={state === 'busy'}>{state === 'busy' ? 'Sending…' : 'Send message'}</button>
            </form>
          </Reveal>
        </div>
      </section>
      <section className="page tint">
        <div className="bar">
          <Reveal><h2>Frequently asked questions</h2></Reveal>
          <div className="faq">{FAQ.map(([q, a]) => <details className="card" key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </div>
      </section>
    </>
  );
}
