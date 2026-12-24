import type { LucideIcon } from 'lucide-react';
import { Bot, Globe, QrCode, Video, Camera, Smartphone } from 'lucide-react';
import type { ContactTopic } from '../utils/contactTopic';

/**
 * The two halves of the business. The homepage groups its service cards
 * under these, so a visitor scanning for "a menu for my café" never has to
 * read past wedding films to find it (and vice versa).
 */
export type ServiceGroup = 'software' | 'film';

export interface ServiceMeta {
  slug: string;
  icon: LucideIcon;
  glowColor: string;
  tags: string[];
  /** i18n key for the short nav/breadcrumb label (see i18n.ts service_*_title keys). */
  titleKey: string;
  /** i18n key for the one-sentence homepage card description. */
  descKey: string;
  group: ServiceGroup;
  /** Path stem of the service's picture in public/; see serviceImage().
   *  One dark series made for the site (scripts/optimize-images.mjs). */
  image: string;
  /** i18n key for the photo's alt text. The tiles show the photo beside
   *  their own title (alt=""), but the service page leads with it, so
   *  there it has to say what it shows — for screen readers and for
   *  image search. */
  imageAltKey: string;
  /** Inquiry-form topic preselected by this service page's CTA, so the
   *  lead arrives already sorted. */
  contactTopic: ContactTopic;
  /** The blog guide that answers this service's most common question. The
   *  link text is that question, not the post's title: it tells readers and
   *  search engines what the page answers. Kept here so a service page does
   *  not have to load every article. Slugs are checked in App.test.tsx. */
  guide?: { slug: string; label: Record<'en' | 'de' | 'tr', string> };
}

/**
 * Single source of truth for the dedicated service landing pages.
 * Order here drives the homepage grid (within each group) and the nav
 * "Leistungen" list. Long-form copy for each slug lives in
 * src/data/serviceContent.ts.
 */
export const services: ServiceMeta[] = [
  {
    slug: 'web-saas-development',
    icon: Globe,
    glowColor: '#38bdf8',
    tags: ['Websites', 'Web Apps', 'SaaS'],
    titleKey: 'service_web_title',
    descKey: 'service_web_desc',
    group: 'software',
    image: '/services/web',
    imageAltKey: 'service_web_img_alt',
    contactTopic: 'website',
    guide: {
      slug: 'website-kosten-berlin-2026',
      label: { en: 'What does a website cost in Berlin?', de: 'Was kostet eine Website in Berlin?', tr: "Berlin'de bir web sitesi ne kadar tutar?" },
    },
  },
  {
    slug: 'ai-agents-automation',
    icon: Bot,
    glowColor: '#e0a42a',
    tags: ['AI Agents', 'Chatbots', 'Automation'],
    titleKey: 'service_ai_title',
    descKey: 'service_ai_desc',
    group: 'software',
    image: '/services/ai',
    imageAltKey: 'service_ai_img_alt',
    contactTopic: 'ai',
    guide: {
      slug: 'ki-telefonassistent-kleine-unternehmen',
      label: { en: 'What can an AI phone assistant do, and what does it cost?', de: 'Was kann ein KI-Telefonassistent und was kostet er?', tr: 'Yapay zekâ telefon asistanı ne yapar, maliyeti nedir?' },
    },
  },
  {
    slug: 'digital-menus',
    icon: QrCode,
    glowColor: '#22c55e',
    tags: ['QR Menu', 'TV Menu Boards', 'Animation'],
    titleKey: 'service_menu_title',
    descKey: 'service_menu_desc',
    group: 'software',
    image: '/services/menu',
    imageAltKey: 'service_menu_img_alt',
    contactTopic: 'menu',
    guide: {
      slug: 'qr-speisekarte-oder-gedruckte-karte',
      label: { en: 'QR menu or printed menu: which is better?', de: 'QR-Speisekarte oder gedruckte Karte: Was ist besser?', tr: 'QR menü mü, basılı menü mü daha iyi?' },
    },
  },
  {
    slug: 'wedding-event-films',
    icon: Camera,
    glowColor: '#f43f5e',
    tags: ['Weddings', 'Events', 'Documentary'],
    titleKey: 'service_event_title',
    descKey: 'service_event_desc',
    group: 'film',
    image: '/services/event',
    imageAltKey: 'service_event_img_alt',
    contactTopic: 'film',
    guide: {
      slug: 'hochzeitsvideo-berlin-kosten-tipps',
      label: { en: 'What drives the price of a wedding video?', de: 'Wovon hängt der Preis eines Hochzeitsvideos ab?', tr: 'Düğün videosunun fiyatını ne belirler?' },
    },
  },
  {
    slug: 'video-drone-production',
    icon: Video,
    glowColor: '#f59e0b',
    tags: ['Drone', 'Aerial', 'Color Grading'],
    titleKey: 'service_media_title',
    descKey: 'service_media_desc',
    group: 'film',
    image: '/services/drone',
    imageAltKey: 'service_media_img_alt',
    contactTopic: 'film',
    guide: {
      slug: 'drohnenaufnahmen-unternehmen-berlin-recht',
      label: { en: 'Are drone shots allowed in Berlin?', de: 'Sind Drohnenaufnahmen in Berlin erlaubt?', tr: "Berlin'de drone çekimi yasal mı?" },
    },
  },
  {
    slug: 'social-media-marketing',
    icon: Smartphone,
    glowColor: '#06b6d4',
    tags: ['Strategy', 'Content', 'Growth'],
    titleKey: 'service_social_title',
    descKey: 'service_social_desc',
    group: 'film',
    image: '/services/social',
    imageAltKey: 'service_social_img_alt',
    contactTopic: 'other',
  },
];

export const getServiceBySlug = (slug: string) => services.find((s) => s.slug === slug);

/** The picture's files: 640 and 1080 px wide, both 16:10. */
export const serviceImage = ({ image }: ServiceMeta) => ({
  src: `${image}-640.webp`,
  large: `${image}-1080.webp`,
  srcSet: `${image}-640.webp 640w, ${image}-1080.webp 1080w`,
});
