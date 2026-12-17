import { useEffect, useState, type CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import { playClick, playTick } from '../utils/audio';
import { ArrowRight, Check } from 'lucide-react';
import { useMagnetic } from '../hooks/useMagnetic';
import { useInlineWhatsApp } from '../utils/inlineWhatsApp';
import { LEAD_WHATSAPP_NUMBER } from '../utils/leads';
import { INTRO_DONE_EVENT } from '../utils/introEvent';
import { entranceGate } from '../utils/entranceGate';
import HeroScreen from './HeroScreen';
import '../styles/cta.css';
import './Hero.css';

/* ════════════════════════════════════════════════════════════════
   HERO — outcome first, a screen that shows what we make, one next step.

   A restaurant owner or a Mittelstand manager arriving from Instagram
   must know within five seconds what they get and what to do next:

   - the headline names the result (customers won, hours saved), set in
     the heavy expanded display face, white, the two key words in saffron
     — the only colour on the page;
   - the subline is calm Manrope; the overline is SUSE Mono, a small
     technical accent (the "Noir" pairing, Dec 2026);
   - one solid CTA goes straight to the inquiry form, WhatsApp sits next
     to it, and three short trust lines answer the usual "but…";
   - on the right, a 3D screen (HeroScreen) whose display turns through
     the things we build, like a drum: websites, SaaS, QR menus, films.
     It replaces the golden-rectangle drawing of the "Phi" era.

   MOTION. The headline rises word by word out of a mask; copy, buttons
   and the screen follow in one short cascade. It is all CSS keyed on
   `.hero-play`, and that class is only set when the reveal can actually
   be seen:
   - never in the prerendered HTML, so crawlers, no-JS visitors and the
     first paint get the finished hero;
   - not on the first mount over that prerendered hero either — React
     replaces identical markup, and replaying the intro there would make
     visible text vanish and come back;
   - yes when the intro overlay lifts (the "1618:intro-done" event from
     App) and when a visitor navigates to the homepage in the app.
   ════════════════════════════════════════════════════════════════ */

/** See MOTION above: play unless this mount replaces the prerendered hero. */
const shouldPlayOnMount = entranceGate('.hero-section');

type Segment = { text: string; key?: boolean };

/**
 * Splits the headline into masked words for the reveal. Punctuation glued
 * to a word ("getiren," in Turkish) stays in that word's mask, so it can
 * never wrap onto a line of its own; the key words keep their class.
 */
function headlineWords(parts: Segment[]): Segment[][] {
  const words: Segment[][] = [];
  let glue = false;
  for (const part of parts) {
    for (const token of part.text.split(/(\s+)/)) {
      if (!token) continue;
      if (/^\s+$/.test(token)) {
        glue = false;
        continue;
      }
      const segment = { text: token, key: part.key };
      if (glue && words.length) words[words.length - 1].push(segment);
      else words.push([segment]);
      glue = true;
    }
  }
  return words;
}

const trustKeys = ['hero_trust_1', 'hero_trust_2', 'hero_trust_3'];

export default function Hero() {
  const { t } = useTranslation();
  const [play, setPlay] = useState(shouldPlayOnMount);
  const [replay, setReplay] = useState(0);
  const ctaRef = useMagnetic<HTMLButtonElement>();
  const whatsappRef = useMagnetic<HTMLAnchorElement>();
  const actionsRef = useInlineWhatsApp<HTMLDivElement>();

  useEffect(() => {
    const onIntroDone = () => {
      setPlay(true);
      setReplay((n) => n + 1);
    };
    window.addEventListener(INTRO_DONE_EVENT, onIntroDone);
    return () => window.removeEventListener(INTRO_DONE_EVENT, onIntroDone);
  }, []);

  const scrollToContact = () => {
    playClick();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const words = headlineWords([
    { text: t('hero_title_pre') },
    { text: t('hero_title_word1'), key: true },
    { text: t('hero_title_mid') },
    { text: t('hero_title_word2'), key: true },
    { text: t('hero_title_post') },
  ]);

  return (
    <section
      id="hero"
      className={`hero-section${play ? ' hero-play' : ''}`}
    >
      <div className="hero-inner" key={replay}>
        <div className="hero-main">
          <span className="hero-eyebrow hero-rise" style={{ '--d': '0s' } as CSSProperties}>
            <span className="hero-eyebrow-dot" aria-hidden="true" />
            {t('hero_eyebrow')}
          </span>

          <h1 className="hero-headline">
            {words.map((word, i) => (
              <span key={i}>
                {i > 0 && ' '}
                <span className="hero-word-mask">
                  <span className="hero-word" style={{ '--d': `${0.1 + i * 0.045}s` } as CSSProperties}>
                    {word.map((seg, j) =>
                      seg.key ? (
                        <span key={j} className="hero-key">
                          {seg.text}
                        </span>
                      ) : (
                        seg.text
                      )
                    )}
                  </span>
                </span>
              </span>
            ))}
          </h1>

          <p className="hero-subtitle hero-rise" style={{ '--d': '0.45s' } as CSSProperties}>
            {t('hero_subtitle')}
          </p>

          <div ref={actionsRef} className="hero-actions hero-rise" style={{ '--d': '0.55s' } as CSSProperties}>
            <button
              ref={ctaRef}
              type="button"
              className="hero-cta"
              onMouseEnter={playTick}
              onClick={scrollToContact}
            >
              {t('hero_button')}
              <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
            </button>

            <a
              ref={whatsappRef}
              className="hero-cta-ghost"
              // The opening line is already typed: the visitor only has to
              // press send, instead of facing an empty chat.
              href={`https://wa.me/${LEAD_WHATSAPP_NUMBER}?text=${encodeURIComponent(t('wa_message'))}`}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={playTick}
              onClick={playClick}
            >
              {t('hero_whatsapp', 'WhatsApp')}
            </a>
          </div>

          <ul className="hero-trust hero-rise" style={{ '--d': '0.65s' } as CSSProperties}>
            {trustKeys.map((key) => (
              <li key={key}>
                <Check size={15} strokeWidth={2.2} aria-hidden="true" />
                {t(key)}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-visual hero-rise" style={{ '--d': '0.3s' } as CSSProperties}>
          <HeroScreen />
        </div>
      </div>
    </section>
  );
}
