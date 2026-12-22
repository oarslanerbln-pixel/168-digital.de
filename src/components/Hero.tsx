import { type CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import { playClick, playTick } from '../utils/audio';
import { ArrowRight, Check } from 'lucide-react';
import { useMagnetic } from '../hooks/useMagnetic';
import { useInlineWhatsApp } from '../utils/inlineWhatsApp';
import { LEAD_WHATSAPP_NUMBER } from '../utils/leads';
import { createEntrance } from '../utils/entranceGate';
import MaskedHeadline from './MaskedHeadline';
import HeroScreen from './HeroScreen';
import '../styles/cta.css';
import '../styles/entrance.css';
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
   - under the intro the hero waits on its first frame and starts in the
     moment the screen opens, once (it used to restart after it was
     already visible);
   - yes when a visitor navigates to the homepage in the app.
   ════════════════════════════════════════════════════════════════ */

/** See MOTION above. */
const useEntrance = createEntrance('.hero-section');

const trustKeys = ['hero_trust_1', 'hero_trust_2', 'hero_trust_3'];

export default function Hero() {
  const { t } = useTranslation();
  const entrance = useEntrance();
  const ctaRef = useMagnetic<HTMLButtonElement>();
  const whatsappRef = useMagnetic<HTMLAnchorElement>();
  const actionsRef = useInlineWhatsApp<HTMLDivElement>();

  const scrollToContact = () => {
    playClick();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className={`hero-section ${entrance}`}
    >
      <div className="hero-inner">
        <div className="hero-main">
          <span className="hero-eyebrow hero-rise" style={{ '--d': '0s' } as CSSProperties}>
            <span className="hero-eyebrow-dot" aria-hidden="true" />
            {t('hero_eyebrow')}
          </span>

          <MaskedHeadline
            className="hero-headline"
            parts={[
              { text: t('hero_title_pre') },
              { text: t('hero_title_word1'), key: true },
              { text: t('hero_title_mid') },
              { text: t('hero_title_word2'), key: true },
              { text: t('hero_title_post') },
            ]}
          />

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
