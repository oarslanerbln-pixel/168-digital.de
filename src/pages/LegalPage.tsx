import { useTranslation } from 'react-i18next';
import { useLocation, Navigate, Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import { stripLanguagePrefix, useLocalizedPath } from '../utils/localePath';
import { legalContent } from '../data/legalContent';
import './LegalPage.css';

export default function LegalPage() {
  const { pathname } = useLocation();
  const { t } = useTranslation();
  const { localize } = useLocalizedPath();
  const type = stripLanguagePrefix(pathname).replace(/^\//, '') as 'impressum' | 'datenschutz';

  if (type !== 'impressum' && type !== 'datenschutz') {
    return <Navigate to={localize('/')} replace />;
  }

  const content = legalContent[type];

  return (
    <>
      <SEOHead path={`/${type}`} title={t(`${type}_meta_title`)} description={t(`${type}_meta_description`)} />
      <section className="legal-page section-container">
        <nav className="legal-page-breadcrumb" aria-label="Breadcrumb">
          <Link to={localize('/')}>Home</Link> <span>/</span> <span>{content.title}</span>
        </nav>
        <h1 className="text-silver legal-page-title">{content.title}</h1>
        <div className="legal-page-content">{content.text}</div>
      </section>
    </>
  );
}
