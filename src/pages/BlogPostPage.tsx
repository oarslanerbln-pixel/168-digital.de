import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ChevronRight, ArrowUpRight } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import NotFoundPage from './NotFoundPage';
import Contact from '../components/Contact';
import { blogPosts, getBlogPostBySlug } from '../data/blogContent';
import type { Lang } from '../data/serviceContent';
import { getServiceBySlug } from '../data/services';
// Layout classes (.service-hero, .service-breadcrumb …) live in ServicePage.css;
// without this import a visitor who lands on the blog first sees them unstyled.
import '../components/ServicePage.css';
import './BlogPage.css';
import { SITE_URL, useLocalizedPath } from '../utils/localePath';


export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const { t, i18n } = useTranslation();
  const { localize, absolute } = useLocalizedPath();
  const lang = i18n.language.substring(0, 2).toLowerCase() as Lang;

  const post = slug ? getBlogPostBySlug(slug) : undefined;
  const content = post ? post.content[lang] ?? post.content.en : undefined;

  if (!post || !content) {
    return <NotFoundPage backTo="/blog" backLabel={t('blog_back_to_blog')} />;
  }

  const relatedService = getServiceBySlug(post.relatedServiceSlug);

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: content.title,
      description: content.metaDescription,
      datePublished: post.publishedAt,
      dateModified: post.publishedAt,
      image: `${SITE_URL}/og/${lang}/${post.slug}.jpg`,
      mainEntityOfPage: absolute(`/blog/${post.slug}`),
      author: { '@type': 'Person', '@id': `${SITE_URL}/#founder`, name: 'Ömer Arslaner', url: absolute('/about') },
      publisher: { '@id': `${SITE_URL}/#business` },
      url: absolute(`/blog/${post.slug}`),
      inLanguage: lang,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t('svc_breadcrumb_home'), item: absolute('/') },
        { '@type': 'ListItem', position: 2, name: t('blog_title'), item: absolute('/blog') },
        { '@type': 'ListItem', position: 3, name: content.title, item: absolute(`/blog/${post.slug}`) },
      ],
    },
  ];

  return (
    <>
      <SEOHead
        path={`/blog/${post.slug}`}
        title={content.metaTitle}
        description={content.metaDescription}
        image={post.slug}
        ogType="article"
        jsonLd={jsonLd}
      />

      <article
        className="service-page section-container blog-post"
        style={{ ['--card-glow' as string]: post.glowColor }}
      >
        <nav className="service-breadcrumb" aria-label="Breadcrumb">
          <Link to={localize('/')}>{t('svc_breadcrumb_home')}</Link>
          <ChevronRight size={12} />
          <Link to={localize('/blog')}>{t('blog_title')}</Link>
          <ChevronRight size={12} />
          <span className="current">{content.title}</span>
        </nav>

        <motion.div
          className="service-hero"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="service-overline blog-post-meta">
            {new Date(post.publishedAt).toLocaleDateString(lang === 'en' ? 'en-GB' : lang, { year: 'numeric', month: 'long', day: 'numeric' })}
            {' · '}
            {content.readingTime}
          </span>
          <h1 className="service-h1 text-silver">{content.title}</h1>
        </motion.div>

        <div className="blog-post-body">
          {content.body.map((block, i) => {
            if (block.type === 'h2') {
              return <h2 key={i} className="text-silver blog-post-h2">{block.text}</h2>;
            }
            if (block.type === 'list') {
              return (
                <ul key={i} className="blog-post-list">
                  {block.items.map((item, j) => <li key={j}>{item}</li>)}
                </ul>
              );
            }
            return (
              <p key={i}>
                {block.lead && <strong>{block.lead} </strong>}
                {block.text}
              </p>
            );
          })}
        </div>

        {relatedService && (
          <div className="service-related blog-post-related">
            <h2 className="service-section-heading">{t('svc_related_services_heading')}</h2>
            <div className="service-related-links">
              <Link to={localize(`/${relatedService.slug}`)} className="service-related-link">
                {t(relatedService.titleKey)} <ArrowUpRight size={14} />
              </Link>
              <Link to={localize('/blog')} className="service-related-link">
                {t('blog_back_to_blog')} <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        )}

        <div className="service-related blog-post-related">
          <h2 className="service-section-heading">{t('blog_more')}</h2>
          <div className="service-related-links">
            {blogPosts.filter((p) => p.slug !== post.slug).map((p) => (
              <Link key={p.slug} to={localize(`/blog/${p.slug}`)} className="service-related-link">
                {(p.content[lang] ?? p.content.en).metaTitle} <ArrowUpRight size={14} />
              </Link>
            ))}
          </div>
        </div>
      </article>

      <div className="section-divider" />

      <Contact />
    </>
  );
}
