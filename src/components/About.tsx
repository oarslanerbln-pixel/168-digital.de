import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { services } from '../data/services';
import { ownProduct } from '../data/works';
import { useLocalizedPath } from '../utils/localePath';
import '../styles/cta.css';
import './About.css';

/**
 * The studio in facts: one quotable paragraph, a plain table of who, where
 * and what, and only then the philosophy. Everything in the table is
 * stated elsewhere on the site too (legal notice, FAQ, services.ts); it is
 * collected here so nobody has to piece it together.
 */
export default function About() {
  const { t } = useTranslation();
  const { localize, lang } = useLocalizedPath();

  const facts: [string, ReactNode][] = [
    [t('about_f_founder'), 'Ömer Arslaner'],
    [t('about_f_location'), 'Wirmerzeile 4, 13627 Berlin'],
    [t('about_f_area'), t('about_f_area_v')],
    [t('about_f_languages'), t('about_f_languages_v')],
    [
      t('about_f_services'),
      <ul className="about-fact-links">
        {services.map((s) => (
          <li key={s.slug}><Link to={localize(`/${s.slug}`)}>{t(s.titleKey)}</Link></li>
        ))}
      </ul>,
    ],
    [t('about_f_product'), <a href={`${ownProduct.url}${lang}`} target="_blank" rel="noopener">eSIMurg</a>],
    [t('about_f_quote'), t('about_f_quote_v')],
    // Same hours as openingHoursSpecification in index.html and the Google profile.
    [t('about_f_hours'), t('about_f_hours_v')],
    [
      t('about_f_contact'),
      <ul className="about-fact-links">
        <li><a href="tel:+491787277867">+49 178 7277867</a></li>
        <li><a href="mailto:info.1618digital@gmail.com">info.1618digital@gmail.com</a></li>
      </ul>,
    ],
  ];

  return (
    <section id="about" className="section-container about-page">
      <p className="about-overline">{t('about_overline')}</p>
      <h1 className="about-headline">{t('about_h1')}</h1>
      <p className="about-summary">{t('about_summary')}</p>
      <Link to={localize('/contact')} className="hero-cta about-cta">
        {t('about_cta')} <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
      </Link>

      <h2 className="about-h2">{t('about_facts_title')}</h2>
      <dl className="about-facts">
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h2 className="about-h2">{t('about_subtitle')}</h2>
      <p className="about-philosophy">{t('about_text')}</p>
    </section>
  );
}
