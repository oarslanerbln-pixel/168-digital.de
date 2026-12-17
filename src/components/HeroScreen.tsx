import type { CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import './HeroScreen.css';

/* ════════════════════════════════════════════════════════════════
   HERO SCREEN — a display whose screen turns through what we build.

   A black monitor drawn in CSS: a thin bezel, a glass with a faint grid,
   and in its middle a drum of words (websites, SaaS, QR menus, films…)
   that rolls one word up every couple of seconds. The neighbours above
   and below fade out through a mask, so it reads like a rotating cylinder
   without any 3D library – the owner dropped the WebGL/Meshy version in
   favour of a page that opens instantly on a phone.

   The roll is one CSS keyframe animation on transform only; the list
   repeats its first word at the end so the loop has no visible jump. The
   words are real text in the prerendered HTML (the drum itself is
   aria-hidden; the screen has one label instead of seven fragments).
   Reduced motion: the drum stands still on its first word.
   ════════════════════════════════════════════════════════════════ */

export default function HeroScreen() {
  const { t } = useTranslation();
  const words = t('hero_screen_words').split('|');
  const loop = [...words, words[0]];

  return (
    <div className="hero-screen" role="img" aria-label={t('hero_screen_label')}>
      <div className="hero-screen-bezel">
        <div className="hero-screen-glass">
          <span className="hero-screen-tag">
            <span className="hero-screen-live" aria-hidden="true" />
            1618 / LIVE
          </span>
          <div className="hero-screen-window" aria-hidden="true">
            <ul
              className="hero-screen-drum"
              style={{ '--n': words.length } as CSSProperties}
            >
              {loop.map((w, i) => (
                <li key={`${w}-${i}`}>{w}</li>
              ))}
            </ul>
          </div>
          <span className="hero-screen-foot">berlin · web · film</span>
        </div>
      </div>
      <div className="hero-screen-stand" aria-hidden="true" />
    </div>
  );
}
