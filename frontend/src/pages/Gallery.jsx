import { useEffect, useState } from 'react';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';
import Photo from '../components/Photo.jsx';
import { GALLERY, GALLERY_CATS } from '../data/gallery.js';

export default function Gallery() {
  const [cat, setCat] = useState('All'); const [view, setView] = useState(null);
  const list = GALLERY.filter((g) => cat === 'All' || g.cat === cat);
  useEffect(() => {
    if (!view) return undefined;
    const k = (e) => e.key === 'Escape' && setView(null);
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  }, [view]);
  const Tile = ({ g, big }) => <Photo src={g.src} alt={g.title} hue={g.hue} className={big ? 'photo big-img' : 'photo'}><Icon name={g.icon} size={big ? 64 : 40} /></Photo>;
  return (
    <>
      <PageHero eyebrow="Gallery" title="Moments from our workshops and community" lead="Workshops, counselling sessions, meet-ups and celebrations of first jobs and new businesses." />
      <section className="page">
        <div className="chips filters" role="group" aria-label="Gallery category">{GALLERY_CATS.map((c) => <button key={c} className={c === cat ? 'pill on' : 'pill'} aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>)}</div>
        <div className="gallery-grid">
          {list.map((g, i) => (
            <Reveal key={g.id} delay={(i % 3) * 60}>
              <button className="gcard" onClick={() => setView(g)} aria-label={`Open ${g.title}`}>
                <Tile g={g} />
                <span className="gcap"><b>{g.title}</b><small>{g.cat}</small></span>
              </button>
            </Reveal>))}
        </div>
      </section>
      {view && (
        <div className="modal-bg lightbox" onClick={() => setView(null)}>
          <div className="modal card" role="dialog" aria-modal="true" aria-label={view.title} onClick={(e) => e.stopPropagation()}>
            <button className="close" aria-label="Close" onClick={() => setView(null)}><Icon name="x" size={20} /></button>
            <div className="lb-media"><Tile g={view} big /></div>
            <h2>{view.title}</h2><p className="muted">{view.cat}</p><p>{view.caption}</p>
          </div>
        </div>)}
    </>
  );
}
