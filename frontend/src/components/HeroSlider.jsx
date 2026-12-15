import { useEffect, useState } from 'react';
import { HERO_SLIDES } from '../data/videos.js';

const reduced = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export default function HeroSlider() {
  const [i, setI] = useState(0);
  const [failed, setFailed] = useState({});
  const [paused, setPaused] = useState(false);
  const noMotion = reduced();

  useEffect(() => {
    if (paused || noMotion) return undefined;
    const t = setInterval(() => setI((n) => (n + 1) % HERO_SLIDES.length), 7000);
    return () => clearInterval(t);
  }, [paused, noMotion]);

  return (
    <div className="hero-slider" aria-roledescription="carousel" aria-label="Her Path highlights">
      {HERO_SLIDES.map((s, n) => (
        <div key={s.id} className={n === i ? 'hs-slide on' : 'hs-slide'} aria-hidden={n !== i}>
          <img className="hs-poster" src={s.poster} alt="" />
          {!failed[s.id] && !noMotion && (
            <video className="hs-video" src={n === i ? s.video : undefined} poster={s.poster} autoPlay muted loop playsInline preload="none"
              onError={() => setFailed((f) => ({ ...f, [s.id]: true }))} />
          )}
        </div>))}
      <div className="hs-shade" />
      <div className="hs-ctrl">
        <span className="hs-label" aria-live="polite">{HERO_SLIDES[i].label}</span>
        <div className="hs-dots">
          {HERO_SLIDES.map((s, n) => <button key={s.id} className={n === i ? 'on' : ''} aria-label={`Show slide ${n + 1}`} onClick={() => setI(n)} />)}
          <button className="hs-pause" aria-label={paused ? 'Play slideshow' : 'Pause slideshow'} onClick={() => setPaused(!paused)}>{paused ? '▶' : '❚❚'}</button>
        </div>
      </div>
    </div>
  );
}
