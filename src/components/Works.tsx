import { useLayoutEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PlayCircle } from 'lucide-react';
import { playClick, playTick } from '../utils/audio';
import ProjectModal from './ProjectModal';
import ProjectCard from './ProjectCard';
import { galleryProjects as projects } from '../data/works';
import { useMediaQuery } from '../hooks/useMediaQuery';
import './Works.css';

/* ════════════════════════════════════════════════════════════════
   WORKS — the projects as one camera pan.

   On a wide screen with motion allowed, the section pins and vertical
   scrolling moves the row of projects sideways, the way a camera pans
   across a set, and a hairline under the row shows how far along it is. The pinned
   block is exactly as tall as the row is wide, so scrolling stays 1:1
   and nothing is skipped.

   Everywhere else — phones, tablets, reduced motion, and the
   prerendered HTML — the same row is a native swipe rail with scroll
   snap. It scrolls inside its own container, so it can never widen the
   page (CLAUDE.md rule 2).

   The cards themselves are described in ProjectCard.tsx.
   ════════════════════════════════════════════════════════════════ */

export default function Works() {
  const { t } = useTranslation();
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const pan = useMediaQuery('(min-width: 1024px) and (prefers-reduced-motion: no-preference)');

  const scrollerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  // How far the row must travel: its width minus the visible width.
  const [distance, setDistance] = useState(0);

  useLayoutEffect(() => {
    if (!pan || !trackRef.current) return;
    const track = trackRef.current;
    const measure = () => setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [pan]);

  const { scrollYProgress } = useScroll({ target: scrollerRef, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, (p) => -p * distance);

  return (
    <>
      <section id="works" className="works-section">
        <div className="section-container works-intro">
          <span className="works-overline">{t('works_overline', 'Selected work')}</span>
          <h2 className="works-headline">{t('works_title')}</h2>
          <p className="works-subtitle">{t('works_subtitle')}</p>

          <button
            type="button"
            className="works-reel-link"
            onMouseEnter={playTick}
            onClick={() => {
              playClick();
              document.getElementById('reel-card')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }}
          >
            <PlayCircle size={16} strokeWidth={1.75} />
            {t('works_reel_cta')}
          </button>
        </div>

        <div
          ref={scrollerRef}
          className={`works-scroller${pan ? ' is-panning' : ''}`}
          style={pan ? { height: `calc(100vh + ${distance}px)` } : undefined}
        >
          <div className="works-sticky">
            <motion.div
              ref={trackRef}
              className="works-track"
              style={pan ? { x } : undefined}
            >
              {projects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  total={projects.length}
                  onOpen={() => setSelectedProject(project)}
                />
              ))}
            </motion.div>

            {pan && (
              <div className="works-progress" aria-hidden="true">
                <motion.span style={{ scaleX: scrollYProgress }} />
              </div>
            )}
          </div>
        </div>
      </section>

      <ProjectModal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        project={selectedProject}
      />
    </>
  );
}
