import { useState, useEffect, type CSSProperties } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import './Preloader.css';

interface PreloaderProps {
  /** The screen starts to open: the page's own entrance may begin. */
  onOpen: () => void;
  /** Nothing of the intro is left on screen. */
  onComplete: () => void;
}

/* ════════════════════════════════════════════════════════════════
   INTRO — the golden rectangle, counted in and folded open.

   The studio is named after φ ≈ 1.618, so the intro shows the proportion
   itself, in two moves:

   1. COUNT. Four drums roll and lock on 1·6·1·8 one after another, like
      a film counter, in the site's display face. Meanwhile hairlines
      divide the screen the way the golden rectangle divides itself: a
      cut at 61.8 %, then the rest again, and again, towards one point.
   2. OPEN. Those cuts turn out to be real. The screen is five tiles, and
      they leave from the eye of the spiral outwards, each in its own
      direction, so the page appears at the golden point and grows from
      there. The hero starts its entrance in the same moment (onOpen).

   Transform and opacity only, about 2.6 s, skippable by click/tap,
   Escape or the button. Whether it plays at all is decided in
   utils/introEvent.ts.
   ════════════════════════════════════════════════════════════════ */

/** What each drum shows on its way to the final digit (the last entry). */
const DRUMS = [
  ['7', '4', '0', '3', '1'],
  ['2', '9', '5', '0', '3', '6'],
  ['8', '3', '6', '4', '7', '0', '1'],
  ['0', '5', '2', '7', '1', '3', '9', '8'],
];

/** Outwards from the eye of the spiral: the order in which they leave. */
const TILES = ['eye', 'south', 'east', 'north', 'west'];

const OPEN_AT_MS = 1700;
const COMPLETE_AT_MS = 2750;

export default function Preloader({ onOpen, onComplete }: PreloaderProps) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => {
      setOpen(true);
      onOpen();
    }, OPEN_AT_MS);
    const t2 = setTimeout(onComplete, COMPLETE_AT_MS);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onOpen, onComplete]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onComplete();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onComplete]);

  return (
    <motion.div
      key="preloader-wrapper"
      className={`preloader-overlay-p${open ? ' is-open' : ''}`}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      style={{ pointerEvents: open ? 'none' : 'auto' }}
      onClick={onComplete}
    >
      <div aria-hidden="true">
        {TILES.map((name, i) => (
          <span key={name} className={`pl-tile pl-tile-${name}`} style={{ '--i': i } as CSSProperties} />
        ))}

        <div className="pl-lines">
          <span className="pl-cut pl-cut-1" />
          <span className="pl-cut pl-cut-2" />
          <span className="pl-cut pl-cut-3" />
          <span className="pl-cut pl-cut-4" />
        </div>

        <div className="pl-stage">
          <div className="pl-lockup">
            <span className="pl-digits">
              {DRUMS.map((drum, i) => (
                <span key={i} className="pl-drum">
                  {/* Sets the drum's width to its final digit. */}
                  <span className="pl-drum-size">{drum[drum.length - 1]}</span>
                  <span
                    className="pl-strip"
                    style={{ '--n': drum.length - 1, '--i': i } as CSSProperties}
                  >
                    {drum.map((digit, j) => <span key={j}>{digit}</span>)}
                  </span>
                </span>
              ))}
            </span>
            <span className="pl-rule" />
            <span className="pl-meta">
              <span>Digital</span>
              <span>{t('intro_tagline')}</span>
            </span>
          </div>
        </div>
      </div>

      <button
        type="button"
        className="pl-skip-btn"
        onClick={(e) => {
          e.stopPropagation();
          onComplete();
        }}
      >
        {t('intro_skip')}
      </button>
    </motion.div>
  );
}
