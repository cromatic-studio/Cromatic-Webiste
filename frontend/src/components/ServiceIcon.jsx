// Outline service icons: 7-unit stroke on a 400 grid, round caps, one filled accent mark
const ICONS = {
  window: (
    <>
      <rect className="draw" pathLength="1" x="60" y="90" width="280" height="220" rx="24" />
      <path className="draw" pathLength="1" d="M60 145H340M110 205H260M110 250H215" />
      <circle className="icon-accent" cx="95" cy="118" r="11" />
    </>
  ),
  nodes: (
    <>
      <path className="draw" pathLength="1" d="M150 140L250 140M138 162L186 252M262 162L214 252" />
      <circle className="draw" pathLength="1" cx="120" cy="130" r="32" />
      <circle className="draw" pathLength="1" cx="200" cy="280" r="32" />
      <circle className="icon-accent" cx="280" cy="130" r="32" />
    </>
  ),
  bars: (
    <>
      <path className="draw" pathLength="1" d="M110 320V255M170 320V215M230 320V170M290 320V125" />
      <circle className="icon-accent" cx="290" cy="92" r="13" />
    </>
  ),
  pen: (
    <>
      <path className="draw" pathLength="1" d="M200 70L290 200L200 330L110 200Z" />
      <path className="draw" pathLength="1" d="M200 230V330" />
      <circle className="icon-accent" cx="200" cy="200" r="16" />
    </>
  ),
  play: (
    <>
      <rect className="draw" pathLength="1" x="70" y="100" width="260" height="200" rx="28" />
      <path className="draw" pathLength="1" d="M175 155L245 200L175 245Z" />
      <circle className="icon-accent" cx="300" cy="128" r="11" />
    </>
  ),
  cube: (
    <>
      <path className="draw" pathLength="1" d="M200 70L320 140V270L200 340L80 270V140Z" />
      <path className="draw" pathLength="1" d="M80 140L200 210L320 140M200 210V340" />
      <circle className="icon-accent" cx="200" cy="210" r="14" />
    </>
  ),
};

export default function ServiceIcon({ name, size = 56 }) {
  return (
    <svg viewBox="0 0 400 400" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}
