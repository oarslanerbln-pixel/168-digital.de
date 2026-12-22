import { useState, useCallback, useEffect, useLayoutEffect, useRef, Suspense, lazy, type ComponentType } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AnimatePresence } from 'framer-motion';
import AmbientBackground from './components/AmbientBackground';
import ScrollProgress from './components/ScrollProgress';
import Preloader from './components/Preloader';
import LanguageToggle from './components/LanguageToggle';
import HomeLogo from './components/HomeLogo';
import CustomCursor from './components/CustomCursor';
import NavigationMenu from './components/NavigationMenu';
import Footer from './components/Footer';
import LegalModal from './components/LegalModal';
import CookieConsent from './components/CookieConsent';
import WhatsAppWidget from './components/WhatsAppWidget';
import { ReactLenis } from '@studio-freight/react-lenis';
import { openIntro, shouldPlayIntro } from './utils/introEvent';
import RouteCurtain from './components/RouteCurtain';
import { PREFIXED_LANGUAGES, getPathLanguage, hasLanguagePrefix, localizePath, stripLanguagePrefix, toLanguage } from './utils/localePath';

/**
 * A route-level chunk that can also be loaded ahead of rendering.
 *
 * main.tsx loads the current URL's page before React starts. The page is
 * already on screen as prerendered HTML, and React replaces that markup
 * on its first commit — if the page were still a pending lazy() chunk at
 * that moment, the commit would show the Suspense fallback (nothing)
 * and the visitor would see the page blink out until the chunk arrived.
 * Once loaded, the page renders directly. Each mount picks its component
 * once, so a page that started as the lazy wrapper is never swapped for
 * the loaded one mid-life (that would remount it and lose its state).
 */
function lazyPage(load: () => Promise<{ default: ComponentType }>) {
  let Loaded: ComponentType | null = null;
  const loadAndKeep = () =>
    load().then((module) => {
      Loaded = module.default;
      return module;
    });
  const Lazy = lazy(loadAndKeep);
  function Page() {
    const [Component] = useState<ComponentType>(() => Loaded ?? Lazy);
    return <Component />;
  }
  Page.preload = loadAndKeep;
  return Page;
}

// Route-level code splitting: each page ships its own chunk, so a visitor
// landing directly on a service or legal page never downloads the Home
// page's heavy hero/catalog code, and vice versa.
const Home = lazyPage(() => import('./pages/Home'));
const ServicePage = lazyPage(() => import('./components/ServicePage'));
const LegalPage = lazyPage(() => import('./pages/LegalPage'));
const ContactPage = lazyPage(() => import('./pages/ContactPage'));
const BlogPage = lazyPage(() => import('./pages/BlogPage'));
const BlogPostPage = lazyPage(() => import('./pages/BlogPostPage'));
// Philosophy and the 50-concept design library used to render inside the
// homepage; they now have their own routes and their own chunks.
const AboutPage = lazyPage(() => import('./pages/AboutPage'));
const ConceptsPage = lazyPage(() => import('./pages/ConceptsPage'));
const NotFoundPage = lazyPage(() => import('./pages/NotFoundPage'));

const pages = {
  Home,
  ServicePage,
  LegalPage,
  ContactPage,
  BlogPage,
  BlogPostPage,
  AboutPage,
  ConceptsPage,
  NotFoundPage,
};

/**
 * The page that renders a URL, mirroring pageRoutes below. Each name is
 * also its build chunk's name (Vite names a lazy chunk after its file), so
 * the prerender uses this to link that chunk's CSS into the page's static
 * HTML — the one source of truth for "which page is this URL".
 */
export type PageName = keyof typeof pages;

export function pageForPath(pathname: string): PageName {
  const path = stripLanguagePrefix(pathname);
  const exact: Record<string, PageName> = {
    '/': 'Home',
    '/impressum': 'LegalPage',
    '/datenschutz': 'LegalPage',
    '/contact': 'ContactPage',
    '/about': 'AboutPage',
    '/concepts': 'ConceptsPage',
    '/blog': 'BlogPage',
  };
  return (
    exact[path] ??
    (/^\/blog\/[^/]+$/.test(path) ? 'BlogPostPage' : /^\/[^/]+$/.test(path) ? 'ServicePage' : 'NotFoundPage')
  );
}

/** Loads the page chunk for a URL before React starts. Used by main.tsx. */
export function preloadRoute(pathname: string): Promise<unknown> {
  return pages[pageForPath(pathname)].preload();
}

// useLayoutEffect warns in a server render; the prerender never needs it.
const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/**
 * Keeps the visible language and the URL in step. The path is the source
 * of truth (/de/… German, /tr/… Turkish, bare English), so every link,
 * reload and shared URL shows the language it names.
 *
 * One exception, on the very first load only: a bare URL opened by
 * someone whose last choice or browser language is German/Turkish (i18n
 * already starts in that language, see i18n.ts) is moved to that
 * language's URL. Most visitors arrive through bare links (Instagram bio,
 * QR codes) and used to get German automatically; this keeps that, while
 * crawlers — no stored choice, English browser — get exactly the URL
 * they asked for. Later navigation never redirects: switching to English
 * means going to the bare URL on purpose.
 */
function LanguageRouting() {
  const { i18n } = useTranslation();
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const firstLoad = useRef(true);

  useBrowserLayoutEffect(() => {
    const current = toLanguage(i18n.language);

    if (firstLoad.current) {
      firstLoad.current = false;
      const params = new URLSearchParams(search);
      const hadLangParam = params.has('lang');
      params.delete('lang');
      const query = params.toString() ? `?${params}` : '';
      if (!hasLanguagePrefix(pathname) && PREFIXED_LANGUAGES.includes(current)) {
        navigate(`${localizePath(pathname, current)}${query}${hash}`, { replace: true });
        return;
      }
      // A leftover ?lang= (e.g. ?lang=en, or carried through the 301) is
      // now meaningless: drop it so the address bar shows the clean URL.
      if (hadLangParam) navigate(`${pathname}${query}${hash}`, { replace: true });
    }

    const pathLang = getPathLanguage(pathname);
    if (pathLang !== current) i18n.changeLanguage(pathLang);
  }, [pathname, search, hash, i18n, navigate]);

  return null;
}

/** Every page once; the language prefix is stripped before matching. */
const pageRoutes = (
  <>
    <Route path="/" element={<Home />} />
    <Route path="impressum" element={<LegalPage />} />
    <Route path="datenschutz" element={<LegalPage />} />
    <Route path="contact" element={<ContactPage />} />
    <Route path="about" element={<AboutPage />} />
    <Route path="concepts" element={<ConceptsPage />} />
    <Route path="blog" element={<BlogPage />} />
    <Route path="blog/:slug" element={<BlogPostPage />} />
    <Route path=":slug" element={<ServicePage />} />
    <Route path="*" element={<NotFoundPage />} />
  </>
);

function App() {
  const [isLoaded, setIsLoaded] = useState(() => !shouldPlayIntro());
  const [legalModalType, setLegalModalType] = useState<'impressum' | 'datenschutz' | null>(null);
  const [forceShowCookies, setForceShowCookies] = useState(false);

  // Stable, so a re-render during the intro (the language redirect) cannot
  // restart its timers.
  const handleIntroComplete = useCallback(() => {
    openIntro(); // no-op unless the visitor skipped before it opened
    setIsLoaded(true);
  }, []);

  // React has committed the page (and the intro over it, if it plays), so
  // the cover index.html put over the prerendered HTML can go.
  useBrowserLayoutEffect(() => {
    document.documentElement.classList.remove('boot-cover');
  }, []);

  // Prevent scrolling while preloader is active
  useEffect(() => {
    if (!isLoaded) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [isLoaded]);

  // Listen for global events to open legal modals (e.g. from cookie banner)
  useEffect(() => {
    const handleOpenDatenschutz = () => setLegalModalType('datenschutz');
    const handleOpenImpressum = () => setLegalModalType('impressum');

    window.addEventListener('openDatenschutz', handleOpenDatenschutz);
    window.addEventListener('openImpressum', handleOpenImpressum);

    return () => {
      window.removeEventListener('openDatenschutz', handleOpenDatenschutz);
      window.removeEventListener('openImpressum', handleOpenImpressum);
    };
  }, []);

  const location = useLocation();

  // Scroll to top on every route change (client-side navigation doesn't
  // reset scroll position the way a full page load does). Switching only
  // the language keeps the visitor where they are.
  const neutralPath = stripLanguagePrefix(location.pathname);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [neutralPath]);

  return (
    <ReactLenis root>
      <LanguageRouting />
      <RouteCurtain path={neutralPath} />
      <AnimatePresence>
        {!isLoaded && <Preloader onOpen={openIntro} onComplete={handleIntroComplete} />}
      </AnimatePresence>

      {/* Ambient particle backdrop — fixed background */}
      {isLoaded && <AmbientBackground />}
      {isLoaded && <ScrollProgress />}

      {/*
        No opacity gating here: the Preloader's own overlay is fully opaque
        and sits on top for the entire intro, so real content underneath can
        paint immediately (this is what makes it LCP-eligible) without any
        visible difference — pointer-events is the only thing this wrapper
        still needs to gate.
      */}
      <div style={{ pointerEvents: isLoaded ? 'auto' : 'none' }}>
        <CustomCursor />
        <NavigationMenu />
        <LanguageToggle />
        <HomeLogo />
        <WhatsAppWidget />
        <CookieConsent forceShow={forceShowCookies} onCloseForceShow={() => setForceShowCookies(false)} />
        <LegalModal isOpen={!!legalModalType} type={legalModalType} onClose={() => setLegalModalType(null)} />
        <main>
          <Suspense fallback={null}>
            {/* Matched against the language-neutral path: one set of
                routes for all languages, so switching language (or the
                first-load redirect to /de) re-renders the page in place.
                One set per prefix remounted it, which replayed every
                entrance and lost form input. */}
            <Routes location={{ ...location, pathname: neutralPath }}>
              {pageRoutes}
            </Routes>
          </Suspense>
          <Footer
            onOpenCookies={() => setForceShowCookies(true)}
          />
        </main>
      </div>
    </ReactLenis>
  );
}

export default App;
