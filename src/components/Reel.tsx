import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import './Reel.css';

const words = [
  "HOCHZEITSFILME",
  "APP BUILDING",
  "SOFTWARE PRODUCTION",
  "AERIAL DRONE",
  "COLOR GRADING"
];

/**
 * Decide what this visitor should download for the showreel.
 *
 * The clip is decoration: it plays muted and looping at 0.85 opacity behind
 * a heavy vignette with the headline on top of it. Nobody reads the water,
 * so it is encoded far below the panel's pixel size — and for anyone who has
 * asked not to be sent megabytes, or not to be shown motion, the poster
 * frame alone tells the same story at 54 KB.
 *
 * Resolved once, at mount, rather than on resize: swapping the source
 * mid-playback would restart the clip, and the size difference between the
 * two files does not justify that.
 */
function pickReelSource(): string | null {
  if (typeof window === 'undefined') return null;

  // Save-Data header equivalent — set by the visitor, or by the browser on a
  // metered connection. Not in every browser's typings, hence the cast.
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (connection?.saveData) return null;

  if (window.matchMedia('(prefers-reduced-data: reduce)').matches) return null;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null;

  // A phone shows the panel about 360 px wide; the 960 file is for the
  // 1184 px it reaches on a desktop.
  return window.matchMedia('(max-width: 768px)').matches
    ? '/reel-640.mp4'
    : '/reel-960.mp4';
}

export default function Reel() {
  const [index, setIndex] = useState(0);
  const [inView, setInView] = useState(false);
  // Resolved once on mount: which file to attach, or null for poster only.
  const [source] = useState(pickReelSource);
  const cardRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const rectRef = useRef<{ left: number; top: number; width: number; height: number } | null>(null);

  // Motion values for smooth 3D tilt effect
  // The panel grows from a framed card to its full width as it rises
  // to the middle of the screen — the film opening up, which is the
  // promise of this section. Static for reduced motion.
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress: approach } = useScroll({ target: containerRef, offset: ['start end', 'center center'] });
  const openUp = useTransform(approach, [0, 1], [reduceMotion ? 1 : 0.84, 1]);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth springs to avoid jittery movements
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), { stiffness: 120, damping: 15 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), { stiffness: 120, damping: 15 });

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  // Defer fetching the video until this section is about to scroll into
  // view, instead of downloading it eagerly on page load — it sits below
  // the fold and shouldn't compete with the hero's initial paint.
  useEffect(() => {
    if (inView && source && videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch(error => {
        console.error("Video autoplay prevented:", error);
      });
    }
  }, [inView, source]);

  const handleMouseEnter = () => {
    if (cardRef.current) {
      // ⚡ Bolt: Cache bounding client rect on mouse enter to prevent
      // synchronous layout thrashing (forced reflows) during high-frequency
      // mousemove events. We cache absolute page coordinates to ensure the
      // calculations remain accurate even if the user scrolls while hovering.
      const rect = cardRef.current.getBoundingClientRect();
      rectRef.current = {
        left: rect.left + window.scrollX,
        top: rect.top + window.scrollY,
        width: rect.width,
        height: rect.height,
      };
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    // Fallback: if mousemove fires without mouseenter (e.g. element mounted under cursor)
    // we can either return or calculate it. We'll return for safety.
    if (!rectRef.current) return;
    const { left: pageLeft, top: pageTop, width, height } = rectRef.current;

    const rectLeft = pageLeft - window.scrollX;
    const rectTop = pageTop - window.scrollY;

    const mouseX = e.clientX - rectLeft - width / 2;
    const mouseY = e.clientY - rectTop - height / 2;
    x.set(mouseX / width);
    y.set(mouseY / height);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    rectRef.current = null;
  };

  return (
    <motion.div id="reel-card" ref={containerRef} className="reel-card-container" style={{ scale: openUp }}>
      <motion.div
        ref={cardRef}
        className="glass-panel glow-card reel-glass-panel"
        style={{
          '--card-glow': 'var(--accent-cyan)',
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        } as React.CSSProperties}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px" }}
        onViewportEnter={() => setInView(true)}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* The looping aerial drone clip. The source is attached only once the
            panel is in view (see the effect above), and only if this visitor
            should get one at all — otherwise the poster stands in for it.

            The poster is a frame from the clip itself. It used to be
            philosophy_cinematic_visual.webp, an unrelated image, so the panel
            showed one picture and then cut to something else entirely. */}
        <video
          ref={videoRef}
          loop
          muted
          playsInline
          preload="none"
          poster="/reel-poster.webp"
          className="reel-video"
        >
          {inView && source && <source src={source} type="video/mp4" />}
        </video>
        
        {/* Cinematic Vignette Overlay */}
        <div className="reel-vignette" />

        {/* ─── High-End Camera HUD Viewfinder Elements ─── */}
        <div className="hud-corner hud-corner-tl" />
        <div className="hud-corner hud-corner-tr" />
        <div className="hud-corner hud-corner-bl" />
        <div className="hud-corner hud-corner-br" />


        {/* Animated Text Overlay */}
        <div className="reel-text-overlay" style={{ transform: 'translateZ(30px) translate(-50%, -50%)' }}>
          <AnimatePresence mode="wait">
            <motion.h2
              key={index}
              initial={{ opacity: 0, y: 15, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -15, filter: 'blur(8px)' }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="reel-text text-silver"
            >
              {words[index]}
            </motion.h2>
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}
