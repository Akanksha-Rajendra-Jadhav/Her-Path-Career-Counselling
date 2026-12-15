// Decorative illustrations drawn in SVG (no photos needed).
export function HeroArt() {
  return (
    <svg className="hero-art" viewBox="0 0 520 520" role="img" aria-label="A winding path rising toward a sun">
      <defs>
        <linearGradient id="ha1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#E8509A" /><stop offset="1" stopColor="#9B4DDB" /></linearGradient>
        <linearGradient id="ha2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C04BB5" /><stop offset="1" stopColor="#3B1556" /></linearGradient>
      </defs>
      <rect width="520" height="520" fill="#FBDDF0" />
      <circle cx="380" cy="150" r="92" fill="url(#ha1)" opacity=".95" />
      <circle cx="380" cy="150" r="130" fill="none" stroke="#E8509A" strokeOpacity=".35" strokeWidth="2" />
      <circle cx="380" cy="150" r="170" fill="none" stroke="#E8509A" strokeOpacity=".18" strokeWidth="2" />
      <path d="M0 470 C 90 380, 170 420, 250 340 S 400 250, 520 250 V520 H0Z" fill="url(#ha2)" />
      <path d="M0 500 C 110 430, 190 470, 280 395 S 420 330, 520 320 V520 H0Z" fill="#3B1556" opacity=".85" />
      <path d="M70 500 C 160 420, 230 440, 300 380 S 400 330, 470 300" fill="none" stroke="#FFF5FA" strokeWidth="5" strokeDasharray="2 14" strokeLinecap="round" />
      {[[110, 470], [215, 425], [300, 380], [400, 330]].map(([x, y], i) => (
        <g key={i}><circle cx={x} cy={y} r="14" fill="#FFF5FA" /><circle cx={x} cy={y} r="6" fill="#E8509A" /></g>
      ))}
      <path d="M455 292 v-44 l32 14 -32 14" fill="#9B4DDB" /><path d="M455 292 V236" stroke="#FFF5FA" strokeWidth="4" strokeLinecap="round" />
      <g fill="#FFF5FA" opacity=".9"><circle cx="90" cy="120" r="3" /><circle cx="150" cy="70" r="2.5" /><circle cx="230" cy="110" r="2" /><circle cx="60" cy="200" r="2" /></g>
    </svg>
  );
}

const HUES = [['#E8509A', '#9B4DDB'], ['#C04BB5', '#3B1556'], ['#9B4DDB', '#6A2C91'], ['#7C5CE0', '#3B1556'], ['#E8509A', '#C04BB5'], ['#6A2C91', '#9B4DDB']];
export function TileArt({ hue = 0, children }) {
  const [a, b] = HUES[hue % HUES.length];
  return (
    <div className="tile-art" style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}>
      <svg viewBox="0 0 200 140" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <circle cx="170" cy="20" r="44" fill="#fff" opacity=".12" /><circle cx="20" cy="130" r="56" fill="#fff" opacity=".10" />
        <path d="M0 110 Q50 80 100 100 T200 90 V140 H0Z" fill="#fff" opacity=".12" />
      </svg>
      <div className="tile-icon">{children}</div>
    </div>
  );
}
