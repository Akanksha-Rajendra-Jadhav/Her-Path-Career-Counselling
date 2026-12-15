import { useState } from 'react';
import Icon from './Icon.jsx';
import Photo from './Photo.jsx';
import { PORTRAITS, STORY_PHOTOS } from '../data/photos.js';
function Avatar({ src, letter }) {
  const [bad, setBad] = useState(false);
  return src && !bad ? <img src={src} alt="" onError={() => setBad(true)} /> : letter;
}

export default function StoryCard({ s, full = false }) {
  return (
    <article className={`card story ${full ? 'full' : ''}`}>
      {full && <div className="story-photo"><Photo src={STORY_PHOTOS[s.id]} alt={`${s.name}, ${s.to}`} hue={s.id}>{null}</Photo></div>}
      <div className="story-top">
        <div className="avatar" aria-hidden="true"><Avatar src={PORTRAITS[s.id]} letter={s.name[0]} /></div>
        <div><h3>{s.name}, {s.age}</h3><p className="meta">{s.city}</p></div>
        <span className={`tagpill ${s.tag}`}>{s.tag === 'career' ? 'Career return' : s.tag === 'education' ? 'Education' : 'Business'}</span>
      </div>
      <div className="journey"><span>{s.from}</span><Icon name="arrow" size={18} /><b>{s.to}</b></div>
      <blockquote><Icon name="quote" size={18} className="q" />{s.quote}</blockquote>
      {full && <ol className="steps-list">{s.steps.map((t) => <li key={t}>{t}</li>)}</ol>}
    </article>
  );
}
