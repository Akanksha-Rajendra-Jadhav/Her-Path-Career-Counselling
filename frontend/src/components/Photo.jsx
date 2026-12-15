import { useState } from 'react';
import { TileArt } from './Art.jsx';

// Real photo with a graceful gradient fallback if the image cannot load (offline, blocked, bad link).
export default function Photo({ src, alt = '', hue = 0, children, className = 'photo' }) {
  const [bad, setBad] = useState(false);
  if (!src || bad) return <TileArt hue={hue}>{children}</TileArt>;
  return <img className={className} src={src} alt={alt} loading="lazy" onError={() => setBad(true)} />;
}
