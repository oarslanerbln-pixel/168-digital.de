import type { CSSProperties } from 'react';
import './SignalLight.css';

/* ════════════════════════════════════════════════════════════════
   SIGNAL LIGHT — the light behind eSIMurg's devices.

   A signal going round the world, told with light only: a warm glow
   comes from behind the screen like the sunset on it, two trails of
   light travel along thin orbits, and the points on those orbits flare
   as a trail passes. There is one point per destination in the shop, so
   the picture is a count, not confetti.

   Deliberately no grain, blur filters, particles or canvas: every layer
   is a gradient that is painted once and then only rotated or faded by
   the compositor. Runs while the stage carries .is-live (useLiveInView);
   reduced motion keeps the still, lit picture.
   ════════════════════════════════════════════════════════════════ */

/** Orbit radius (of 500) and seconds per round; mirrored in the CSS sizes. */
const ORBITS = [
  { r: 400, seconds: 16 },
  { r: 492, seconds: 26 },
];

export default function SignalLight({ points }: { points: number }) {
  const inner = Math.floor(points / 2);

  return (
    <div className="signal" aria-hidden="true">
      <span className="signal-glow" />
      <span className="signal-sweep" />
      <svg className="signal-map" viewBox="-500 -500 1000 1000" focusable="false">
        <defs>
          <radialGradient id="signal-spark">
            <stop offset="0" className="signal-spark-a" />
            <stop offset="0.35" className="signal-spark-b" />
            <stop offset="1" className="signal-spark-c" />
          </radialGradient>
        </defs>
        {ORBITS.map((o) => <circle key={o.r} className="signal-orbit" r={o.r} />)}
        {Array.from({ length: points }, (_, i) => {
          const orbit = i < inner ? ORBITS[0] : ORBITS[1];
          const [n, of] = i < inner ? [i, inner] : [i - inner, points - inner];
          // Uneven on purpose: evenly spaced dots read as a loading spinner.
          const turn = (n + 0.5 + 0.28 * Math.sin(i * 2.4)) / of;
          const angle = turn * 2 * Math.PI;
          return (
            <g key={i} transform={`translate(${(Math.sin(angle) * orbit.r).toFixed(1)} ${(-Math.cos(angle) * orbit.r).toFixed(1)})`}>
              {/* Trails start at the top; the delay makes the point flare
                  in the moment its trail arrives. */}
              <g
                className="signal-point"
                style={{ '--t': `${orbit.seconds}s`, animationDelay: `${((turn - 1) * orbit.seconds).toFixed(2)}s` } as CSSProperties}
              >
                <circle r="26" fill="url(#signal-spark)" />
                <circle r="3.6" className="signal-point-core" />
              </g>
            </g>
          );
        })}
      </svg>
      <span className="signal-trail signal-trail-inner" />
      <span className="signal-trail signal-trail-outer" />
    </div>
  );
}
