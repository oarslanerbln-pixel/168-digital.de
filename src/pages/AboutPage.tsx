import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import About from '../components/About';
import './SubPage.css';
import { SITE_URL, useLocalizedPath } from '../utils/localePath';

/**
 * AboutPage — who the studio is, in facts, then what it believes.
 *
 * This is the page a search engine or AI assistant reads to answer "what
 * is 1618 Digital?". It used to hold a headline about ratio and ethics and
 * four English adjectives, so the question had no answer anywhere.
 */
export default function AboutPage() {
  const { t } = useTranslation();
  const { localize, absolute, lang } = useLocalizedPath();
  // Says explicitly that this page is about the business and its founder,
  // both described once in index.html.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: t('about_meta_title'),
    description: t('about_summary'),
    url: absolute('/about'),
    inLanguage: lang,
    mainEntity: { '@id': `${SITE_URL}/#business` },
    about: { '@id': `${SITE_URL}/#founder` },
  };

  return (
    <>
      <SEOHead
        path="/about"
        title={t('about_meta_title')}
        description={t('about_meta_description')}
        jsonLd={jsonLd}
      />
      <div className="subpage">
        <div className="subpage-head">
          <Link to={localize('/')} className="subpage-back">
            <ArrowLeft size={15} strokeWidth={1.75} aria-hidden="true" />
            {t('back_home', 'Home')}
          </Link>
        </div>
        <About />
      </div>
    </>
  );
}
