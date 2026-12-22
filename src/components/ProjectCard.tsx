import { useEffect, useRef, type PointerEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { playClick, playTick } from '../utils/audio';
import type { WorkProject } from '../data/works';
import ProjectScene from './ProjectScene';
import './ProjectCard.css';

/* ════════════════════════════════════════════════════════════════
   PROJECT CARD — a product on a stage.

   The live capture sits in a browser window with its real domain in the
   address bar. Behind it a line drawing of the client's trade is in
   motion (ProjectScene), running only while the card is on screen. Under
   the pointer the window tilts towards the cursor against the still
   stage, which gives the two layers real depth; the drawing brightens,
   a saffron rule runs along the edge and the arrow inverts.

   Used on the homepage gallery (a <button> opening the project modal)
   and on the service pages (a link to the live site).
   ════════════════════════════════════════════════════════════════ */

/**
 * Two letters from the project name, for cards that have no capture yet.
 *
 * Splits on spaces and hyphens, and also inside a name that runs two words
 * together in camel case — "MediSade" is M and S, not M and E.
 */
function monogram(title: string): string {
  const parts = title
    .trim()
    .split(/[\s-]+/)
    .flatMap(word => word.split(/(?<=[a-zà-ÿ])(?=[A-ZÀ-Þ])/))
    .filter(Boolean);

  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return title.replace(/[^A-Za-zÀ-ÿ]/g, '').slice(0, 2).toUpperCase();
}

/** Domain shown in the card's address bar: "taka-fishhouse.de". */
function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

/** Tilt toward the pointer: -1…1 on each axis, read by Works.css. */
function tilt(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--tx', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
  e.currentTarget.style.setProperty('--ty', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
}

function untilt(e: PointerEvent<HTMLElement>) {
  e.currentTarget.style.setProperty('--tx', '0');
  e.currentTarget.style.setProperty('--ty', '0');
}

interface ProjectCardProps {
  project: WorkProject;
  index: number;
  total: number;
  /** Opens the project in place; without it the card links to the live site. */
  onOpen?: () => void;
}

export default function ProjectCard({ project, index, total, onOpen }: ProjectCardProps) {
  const { t } = useTranslation();
  const ref = useRef<HTMLButtonElement & HTMLAnchorElement>(null);

  // The drawing behind the window runs only while the card is visible.
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(([entry]) => {
      el.classList.toggle('is-live', entry.isIntersecting);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const shared = {
    ref,
    className: 'project-card',
    onMouseEnter: playTick,
    onPointerMove: tilt,
    onPointerLeave: untilt,
  };

  const body = (
    <>
      <span className="project-card-media">
        <ProjectScene id={project.id} />
        <motion.span
          className="project-window"
          initial={{ y: 44, scale: 0.95 }}
          whileInView={{ y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, delay: (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="project-browser">
            <span className="project-browser-bar" aria-hidden="true">
              <span className="project-browser-dots"><i /><i /><i /></span>
              <span className="project-browser-url">{hostOf(project.url)}</span>
            </span>
            <span className="project-browser-view">
              {project.image ? (
                <img
                  src={project.image}
                  srcSet={project.imageHi ? `${project.image} 960w, ${project.imageHi} 1440w` : undefined}
                  sizes="(min-width: 1024px) 500px, 82vw"
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="project-card-media-img"
                />
              ) : (
                <span className="project-card-media-placeholder" aria-hidden="true">
                  <span className="project-card-monogram">{monogram(t(project.titleKey))}</span>
                </span>
              )}
              <span className="project-browser-gloss" aria-hidden="true" />
            </span>
          </span>
        </motion.span>
        <span className="project-card-cta" aria-hidden="true">
          {onOpen ? t('svc_view_details') : hostOf(project.url)} <ArrowUpRight size={14} strokeWidth={2} />
        </span>
      </span>

      <span className="project-card-header">
        <span className="project-card-number">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
        <span className="project-card-arrow" aria-hidden="true">
          <ArrowUpRight size={18} strokeWidth={1.75} />
        </span>
      </span>

      <span className="project-card-content">
        <span className="project-card-title">
          {t(project.titleKey)}
          {project.beta && <span className="project-card-beta">{t('works_beta_badge')}</span>}
        </span>
        <span className="project-card-desc">{t(project.descKey)}</span>
      </span>

      <span className="project-card-tags">
        {project.tags.map((tag) => (
          <span key={tag} className="project-tag">{tag}</span>
        ))}
      </span>
    </>
  );

  return onOpen ? (
    <button {...shared} type="button" onClick={() => { playClick(); onOpen(); }}>{body}</button>
  ) : (
    <a {...shared} href={project.url} target="_blank" rel="noopener noreferrer" onClick={playClick}>{body}</a>
  );
}
