import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { playClick, playTick } from '../utils/audio';
import { requestContactTopic } from '../utils/contactTopic';
import { useLiveInView } from '../hooks/useLiveInView';
import { useLocalizedPath } from '../utils/localePath';
import { ownProduct } from '../data/works';
import SignalLight from './SignalLight';
import '../styles/cta.css';
import './OwnProduct.css';

/* ════════════════════════════════════════════════════════════════
   OWN PRODUCT — eSIMurg, the shop the studio runs itself.

   Client work shows what others trusted us with; a live shop with our
   own money in it shows that we stand behind the whole chain: brand,
   design, checkout, delivery, support. It follows the hero directly
   (owner's call): the strongest proof first, and an ad for the shop. The
   inquiry button is right above in the hero, so here the shop leads and
   "ask for one like this" comes second.

   The captures are the live shop, and since eSIMurg speaks the same
   three languages as this site, every visitor sees it in their own.
   Figures come from the shop itself (destinations, languages); prices
   are left out because they change there, not here.

   Motion is CSS only: the phone rises past the screen with the scroll,
   and SignalLight plays behind the devices while they are visible.
   ════════════════════════════════════════════════════════════════ */

const POINTS = ['own_point_1', 'own_point_2', 'own_point_3', 'own_point_4'];

export default function OwnProduct() {
  const { t } = useTranslation();
  const { lang } = useLocalizedPath();
  const stageRef = useRef<HTMLDivElement>(null);
  useLiveInView(stageRef);

  const facts = [
    { value: ownProduct.destinations, label: t('own_fact_destinations') },
    { value: ownProduct.languages, label: t('own_fact_languages') },
    { value: t('own_fact_ai_value'), label: t('own_fact_ai') },
  ];

  return (
    <section id="esimurg" className="home-section own-section" aria-labelledby="own-title">
      <div className="own-copy">
        <span className="home-overline">{t('own_overline')}</span>
        <h2 id="own-title" className="home-title own-title">{t('own_title')}</h2>
        <p className="own-text">{t('own_text')}</p>

        <dl className="own-facts">
          {facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>

        <ul className="own-points">
          {POINTS.map((key) => (
            <li key={key}>
              <Check size={16} strokeWidth={2.2} aria-hidden="true" />
              {t(key)}
            </li>
          ))}
        </ul>

        <div className="own-actions">
          <a
            className="hero-cta"
            href={`${ownProduct.url}${lang}`}
            target="_blank"
            rel="noopener"
            onMouseEnter={playTick}
            onClick={playClick}
          >
            {t('own_visit')}
            <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
          </a>
          <button
            type="button"
            className="hero-cta-ghost"
            onMouseEnter={playTick}
            onClick={() => {
              playClick();
              requestContactTopic('website');
            }}
          >
            {t('own_ask')}
            <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div ref={stageRef} className="own-stage">
        <SignalLight points={ownProduct.destinations} />
        <div className="own-screen">
          <div className="own-bar" aria-hidden="true">
            <i /><i /><i />
            <span>esimurg.com</span>
          </div>
          <img
            src={`/esimurg/desktop-${lang}-960.webp`}
            srcSet={`/esimurg/desktop-${lang}-960.webp 960w, /esimurg/desktop-${lang}-1440.webp 1440w`}
            sizes="(max-width: 1000px) 86vw, 640px"
            width={1440}
            height={900}
            alt={t('own_alt_desktop')}
            loading="lazy"
            decoding="async"
          />
        </div>
        <img
          className="own-phone"
          src={`/esimurg/phone-${lang}-320.webp`}
          srcSet={`/esimurg/phone-${lang}-320.webp 320w, /esimurg/phone-${lang}-640.webp 640w`}
          sizes="(max-width: 1000px) 28vw, 190px"
          width={390}
          height={844}
          alt={t('own_alt_phone')}
          loading="lazy"
          decoding="async"
        />
      </div>
    </section>
  );
}
