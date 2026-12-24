import { type CSSProperties } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronRight, ArrowUpRight, ArrowRight, Check } from 'lucide-react';
import SEOHead from './SEOHead';
import NotFoundPage from '../pages/NotFoundPage';
import Contact from './Contact';
import { getServiceBySlug, serviceImage, services } from '../data/services';
import { serviceContent, type Lang } from '../data/serviceContent';
import { getProjectById, type WorkProject } from '../data/works';
import TvMenuDemo from './TvMenuDemo';
import '../styles/cta.css';
import '../styles/entrance.css';
import './ServicePage.css';
import { SITE_URL, useLocalizedPath } from '../utils/localePath';
import { requestContactTopic } from '../utils/contactTopic';
import { LEAD_WHATSAPP_NUMBER } from '../utils/leads';
import { useInlineWhatsApp } from '../utils/inlineWhatsApp';
import { createEntrance } from '../utils/entranceGate';
import { useMagnetic } from '../hooks/useMagnetic';
import MaskedHeadline from './MaskedHeadline';
import ProjectCard from './ProjectCard';
import { playClick, playTick } from '../utils/audio';

/* ════════════════════════════════════════════════════════════════
   SERVICE PAGE — one landing page per service line.

   The hero used to be text only, with the inquiry form two screens of
   features, process and FAQ further down. A visitor arriving from a
   search for "Hochzeitsfilm Berlin" saw neither the work nor a way to
   ask. Now the first screen carries both:

   - the service's photo (the same one its homepage tile uses), revealed
     by a curtain sliding off it while the image settles;
   - a primary button that scrolls to the form with this service's topic
     already selected, and a WhatsApp link whose message already names
     the service, so the lead arrives sorted either way;
   - the three trust lines from the homepage hero.

   MOTION is the homepage's, not a second dialect: the headline rises
   word by word, copy and photo follow (styles/entrance.css, same rules
   for when it plays), the buttons lean towards the mouse, and further
   down the feature tiles, the process timeline and the FAQ are drawn in
   by scroll position in plain CSS (ServicePage.css). Related projects
   use the homepage's project cards.

   The photo also goes into the Service JSON-LD (`image`), with a real
   alt text, so image search and AI answers can show the service with a
   picture of it.
   ════════════════════════════════════════════════════════════════ */

const useEntrance = createEntrance('.service-hero-split');
const delay = (d: string) => ({ '--d': d }) as CSSProperties;
const trustKeys = ['hero_trust_1', 'hero_trust_2', 'hero_trust_3'];

export default function ServicePage() {
  const { slug } = useParams<{ slug: string }>();
  const { t, i18n } = useTranslation();
  const { localize, absolute } = useLocalizedPath();
  const lang = i18n.language.substring(0, 2).toLowerCase() as Lang;
  const actionsRef = useInlineWhatsApp<HTMLDivElement>();
  const entrance = useEntrance();
  const ctaRef = useMagnetic<HTMLButtonElement>();
  const whatsappRef = useMagnetic<HTMLAnchorElement>();

  const service = slug ? getServiceBySlug(slug) : undefined;
  const content = slug ? serviceContent[slug]?.[lang] ?? serviceContent[slug]?.en : undefined;

  // `/:slug` catches every single-segment path, so most mistyped URLs
  // land here rather than on the catch-all route.
  if (!service || !content) {
    return <NotFoundPage />;
  }

  const picture = serviceImage(service);
  const relatedServices = services.filter((s) => s.slug !== service.slug);
  const relatedWork = content.relatedWorkIds.map(getProjectById).filter((p): p is WorkProject => !!p);

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: content.h1,
      serviceType: t(service.titleKey),
      '@id': `${absolute(`/${service.slug}`)}#service`,
      description: content.summary,
      inLanguage: lang,
      availableLanguage: ['de', 'en', 'tr'],
      provider: { '@id': `${SITE_URL}/#business` },
      // Berlin in person, Germany remotely — as the homepage FAQ says.
      areaServed: [
        { '@type': 'City', name: 'Berlin' },
        { '@type': 'Country', name: 'Germany' },
      ],
      image: {
        '@type': 'ImageObject',
        url: `${SITE_URL}${picture.large}`,
        caption: t(service.imageAltKey),
      },
      url: absolute(`/${service.slug}`),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t('svc_breadcrumb_home'), item: absolute('/') },
        { '@type': 'ListItem', position: 2, name: content.h1, item: absolute(`/${service.slug}`) },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: content.faq.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
  ];

  return (
    <>
      <SEOHead
        path={`/${service.slug}`}
        title={content.metaTitle}
        description={content.metaDescription}
        image={service.slug}
        jsonLd={jsonLd}
      />

      <section className="service-page section-container">
        <nav className="service-breadcrumb" aria-label="Breadcrumb">
          <Link to={localize('/')}>{t('svc_breadcrumb_home')}</Link>
          <ChevronRight size={12} />
          <span className="current">{t(service.titleKey)}</span>
        </nav>

        <div className={`service-hero service-hero-split ${entrance}`}>
          <div className="service-hero-copy">
            <span className="service-overline hero-rise" style={delay('0s')}>{content.overline}</span>
            <MaskedHeadline className="service-h1" parts={[{ text: content.h1 }]} />
            <div className="service-intro hero-rise" style={delay('0.4s')}>
              {content.intro.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div ref={actionsRef} className="service-hero-actions hero-rise" style={delay('0.5s')}>
              <button
                ref={ctaRef}
                type="button"
                className="hero-cta"
                onMouseEnter={playTick}
                onClick={() => {
                  playClick();
                  requestContactTopic(service.contactTopic);
                }}
              >
                {t('hero_button')}
                <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
              </button>
              <a
                ref={whatsappRef}
                className="hero-cta-ghost"
                href={`https://wa.me/${LEAD_WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  t('svc_whatsapp_text', { service: t(service.titleKey) })
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={playTick}
                onClick={playClick}
              >
                {t('hero_whatsapp')}
              </a>
            </div>

            <ul className="hero-trust hero-rise" style={delay('0.6s')}>
              {trustKeys.map((key) => (
                <li key={key}>
                  <Check size={15} strokeWidth={2.2} aria-hidden="true" />
                  {t(key)}
                </li>
              ))}
            </ul>
          </div>

          <figure className="service-visual hero-rise" style={delay('0.15s')}>
            <span className="service-visual-frame">
              <img
                className="service-visual-img entrance-settle"
                src={picture.src}
                srcSet={picture.srcSet}
                sizes="(max-width: 900px) 92vw, 520px"
                alt={t(service.imageAltKey)}
                decoding="async"
              />
              <span className="entrance-curtain" aria-hidden="true" />
            </span>
            <span className="service-visual-tags" aria-hidden="true">
              {service.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </span>
          </figure>
        </div>

        {/* The page in one quotable paragraph (see `summary` in
            serviceContent.ts): for readers who skim, and for search
            engines and AI assistants that quote a passage, not a page. */}
        <div className="service-summary">
          <h2 className="service-section-heading">{t('svc_summary_heading')}</h2>
          <p>{content.summary}</p>
        </div>

        {/* Menu boards are bought on sight: show the screen running before
            listing what is included. */}
        {service.slug === 'digital-menus' && <TvMenuDemo />}

        <h2 className="service-section-heading">{t('svc_features_heading')}</h2>
        <div className="service-features-grid">
          {content.features.map((f, i) => (
            <div key={i} className="service-feature-card">
              <span className="service-feature-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="service-feature-title">{f.title}</h3>
              <p className="service-feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>

        <h2 className="service-section-heading">{t('svc_process_heading')}</h2>
        <div className="service-process">
          {content.process.map((step, i) => (
            <div key={i} className="service-process-step">
              <span className="service-process-num">0{i + 1}</span>
              <h3 className="service-process-title">{step.title}</h3>
              <p className="service-process-desc">{step.desc}</p>
            </div>
          ))}
        </div>

        {relatedWork.length > 0 && (
          <div className="service-work">
            <h2 className="service-section-heading">{t('svc_related_work_heading')}</h2>
            <div className="service-work-grid">
              {relatedWork.map((project, i) => (
                <ProjectCard key={project.id} project={project} index={i} total={relatedWork.length} />
              ))}
            </div>
          </div>
        )}

        <div className="service-faq">
          <h2 className="service-section-heading">{t('svc_faq_heading')}</h2>
          {content.faq.map((item, i) => (
            <div key={i} className="service-faq-item">
              <h3 className="text-silver service-faq-q">{item.q}</h3>
              <p className="service-faq-a">{item.a}</p>
            </div>
          ))}
        </div>

        {service.guide && (
          <div className="service-related">
            <h2 className="service-section-heading">{t('svc_guide_heading')}</h2>
            <div className="service-related-links">
              <Link to={localize(`/blog/${service.guide.slug}`)} className="service-related-link">
                {service.guide.label[lang] ?? service.guide.label.en} <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        )}

        <div className="service-related">
          <h2 className="service-section-heading">{t('svc_related_services_heading')}</h2>
          <div className="service-related-links">
            {relatedServices.map((s) => (
              <Link key={s.slug} to={localize(`/${s.slug}`)} className="service-related-link">
                {t(s.titleKey)} <ArrowUpRight size={14} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      <section className="service-cta section-container">
        <h2 className="text-silver display-h service-cta-heading">{content.ctaTitle}</h2>
        <p className="service-cta-text">{content.ctaText}</p>
      </section>

      <Contact />
    </>
  );
}
