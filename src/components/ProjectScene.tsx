import './ProjectScene.css';

/* ════════════════════════════════════════════════════════════════
   PROJECT SCENE — the moving line drawing behind each project's window.

   Every project gets the one motif its business is about: a turning
   wheel for the garage, waves for the fish house, a signal for the eSIM
   shop. White hairlines with a single saffron part, so nine very
   different captures share one stage and the card says what the client
   does before anyone reads it.

   Plain CSS on SVG shapes, transform/opacity only. Paused by default;
   ProjectCard adds .is-live while the card is on screen, so nothing
   animates out of sight, and reduced motion keeps the still drawing.
   The browser window covers the middle: each motif lives at the top and
   the sides of the 480×330 stage. Decorative, hence aria-hidden.
   ════════════════════════════════════════════════════════════════ */

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const step = (i: number, seconds: number) => ({ animationDelay: `${-i * seconds}s` });

const scenes: Record<string, JSX.Element> = {
  // Beauty studio: a flower slowly turning open.
  nuraluxe: (
    <g className="sc-turn sc-slow">
      {range(12).map((i) => (
        <ellipse key={i} className={i === 0 ? 'sc-hot' : undefined} cx="240" cy="72" rx="34" ry="112" transform={`rotate(${i * 30} 240 185)`} />
      ))}
    </g>
  ),
  // Garage: a wheel with its tread, and the rev needle on it.
  masterkfz: (
    <>
      <g className="sc-turn">
        <circle cx="240" cy="185" r="172" strokeWidth="14" strokeDasharray="7 11.01" />
        <circle cx="240" cy="185" r="156" />
        {range(10).map((i) => (
          <path key={i} d="M232,185 L226,34 M248,185 L254,34" transform={`rotate(${i * 36} 240 185)`} />
        ))}
      </g>
      <path className="sc-hot sc-needle" d="M240,185 L240,18" strokeWidth="3" />
    </>
  ),
  // eSIM: a signal going out.
  esimurg: (
    <>
      {range(5).map((i) => (
        <circle key={i} className="sc-pulse" cx="240" cy="185" r="230" style={step(i, 1.2)} />
      ))}
      <g className="sc-turn sc-slow">
        <circle cx="240" cy="185" r="165" strokeDasharray="2 9" />
        <circle className="sc-hot-fill" cx="240" cy="20" r="6" />
      </g>
    </>
  ),
  // Fish house: three swells, and one fish swimming against them.
  taka: (
    <>
      {[34, 58, 82, 200, 226, 252].map((y, i) => (
        <path
          key={y}
          className={i % 2 ? 'sc-swell sc-swell-back' : 'sc-swell'}
          d={`M-120,${y} ${range(12).map(() => 'q15,-16 30,0 t30,0').join(' ')}`}
        />
      ))}
      <g className="sc-swim">
        <path className="sc-hot" d="M0,46 C16,28 44,28 60,46 C44,64 16,64 0,46 M60,46 L76,34 L76,58 Z" strokeWidth="2" />
      </g>
    </>
  ),
  // Event agency: stage lights sweeping the room.
  sera: (
    <>
      {[70, 180, 300, 410].map((x, i) => (
        <path
          key={x}
          className={`sc-beam${i === 1 ? ' sc-hot' : ''}`}
          d={`M${x},-6 L${x - 58},360 M${x},-6 L${x + 58},360`}
          style={{ transformOrigin: `${x}px -6px`, ...step(i, 1.7) }}
        />
      ))}
      <path d="M0,8 H480" />
    </>
  ),
  // Wholesale: crates stacking in and out.
  boxx36: (
    <>
      {[[44, 70], [118, 34], [196, 62], [284, 34], [362, 62], [436, 90], [30, 200], [450, 220]].map(([x, y], i) => (
        <g key={i} className="sc-float" style={step(i, 0.7)}>
          <path
            className={i === 3 ? 'sc-hot' : undefined}
            d={`M${x},${y - 28} l28,14 v30 l-28,14 l-28,-14 v-30 z M${x - 28},${y - 14} l28,14 l28,-14 M${x},${y} v30`}
          />
        </g>
      ))}
    </>
  ),
  // Döner grill: heat rising off the elements.
  donerbros: (
    <>
      {range(15).map((i) => (
        <path
          key={i}
          className={`sc-heat${i === 3 || i === 11 ? ' sc-hot' : ''}`}
          d={`M${16 + i * 32},460 ${range(9).map(() => 'q12,-15 0,-30 t0,-30').join(' ')}`}
          style={step(i, 0.45)}
        />
      ))}
    </>
  ),
  // Film studio: the strip running through the gate.
  impulse: (
    <>
      <g className="sc-reel">
        {range(12).map((i) => (
          <g key={i} transform={`translate(${i * 80} 0)`}>
            <rect className={i % 6 === 2 ? 'sc-hot' : undefined} x="6" y="20" width="68" height="46" />
            <path d="M12,8 h8 v6 h-8z M36,8 h8 v6 h-8z M60,8 h8 v6 h-8z M12,72 h8 v6 h-8z M36,72 h8 v6 h-8z M60,72 h8 v6 h-8z" />
          </g>
        ))}
      </g>
      <path d="M0,2 H480 M0,84 H480" />
      <g className="sc-reel sc-reel-back">
        {range(12).map((i) => (
          <rect key={i} x={6 + i * 80} y="104" width="68" height="200" />
        ))}
      </g>
    </>
  ),
  // Health app: the heartbeat.
  medisade: (
    <>
      <path d="M0,20 H480 M0,46 H480 M0,72 H480 M0,98 H480 M0,200 H480 M0,226 H480 M0,252 H480" opacity="0.4" />
      <g className="sc-reel">
        <path
          className="sc-hot"
          strokeWidth="2.5"
          d={`M0,58 ${range(6).map(() => 'h52 l8,-12 l8,12 h14 l8,12 l12,-62 l12,72 l8,-22 h38').join(' ')}`}
        />
      </g>
    </>
  ),
};

export default function ProjectScene({ id }: { id: string }) {
  return (
    <svg className="project-scene" viewBox="0 0 480 330" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      {scenes[id] ?? scenes.esimurg}
    </svg>
  );
}
