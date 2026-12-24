/* ════════════════════════════════════════════════════════════════
   optimize-images — converts editable source PNGs in /assets-src to
   shipped WebP in /public.  Run with:  node scripts/optimize-images.mjs
   Sources live in /assets-src (versioned, NOT deployed); only the
   optimized WebP outputs go to /public and reach users.
   Add new entries to SOURCES as content images are added.
   ════════════════════════════════════════════════════════════════ */
import sharp from 'sharp';
import { statSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = join(root, 'assets-src');
const pub = join(root, 'public');

// Content images that benefit from WebP. og-image stays PNG for maximum
// social-scraper compatibility and is intentionally excluded.
const SOURCES = [
  { in: 'philosophy_cinematic_visual.png', out: 'philosophy_cinematic_visual.webp', quality: 80 },
];

// Works gallery thumbnails: live-site captures, cropped to a consistent
// 16:10 card ratio (gravity 'north' keeps the hero/nav — the part that
// actually reads as "a website" — in frame) and shipped small since they
// only ever render inside a ~300-500px grid card.
const WORKS_SOURCES = [
  { in: 'works_nuraluxe.png', out: 'works/nuraluxe.webp', quality: 76 },
  { in: 'works_masterkfz.png', out: 'works/masterkfz.webp', quality: 76 },
  { in: 'works_esimurg.png', out: 'works/esimurg.webp', quality: 76 },
  { in: 'works_taka.png', out: 'works/taka.webp', quality: 76 },
  { in: 'works_sera.png', out: 'works/sera.webp', quality: 76 },
  { in: 'works_boxx36.png', out: 'works/boxx36.webp', quality: 76 },
  { in: 'works_donerbros.png', out: 'works/donerbros.webp', quality: 76 },
  { in: 'works_impulse.png', out: 'works/impulse.webp', quality: 76 },
];

// Showroom posters: first-screen captures of the 3D product-stage demos
// (vitrin-demo). Same 16:10 card crop as the Works thumbnails; self-hosted
// so the homepage never loads anything from the demo domain itself.
const SHOWROOM_SOURCES = ['gischt', 'solenne', 'kivilcim', 'elara', 'arca', 'origo'].map((n) => ({
  in: `showroom/${n}.png`,
  out: `showroom/${n}.webp`,
  quality: 74,
}));

// One picture per service, for the homepage tiles and the service pages: a
// single dark series (black, graphite, one saffron accent) generated for
// the "Noir" look, illustrating the service rather than showing client
// work. The screens in web, ai and menu show one invented restaurant, so the
// three pictures tell one story: its website, its AI assistant, its menu. `crop` is the 16:10 window [left, top, width] in the 2000x1125
// source that keeps the subject large and clear of the sign stamped on
// the tile's lower-left corner.
const SERVICE_SOURCES = [
  { name: 'web', crop: [310, 150, 1380] },
  { name: 'ai', crop: [410, 215, 1200] },
  { name: 'menu', crop: [400, 160, 1400] },
  { name: 'event', crop: [200, 0, 1800] },
  { name: 'drone', crop: [150, 30, 1700] },
  { name: 'social', crop: [330, 230, 1400] },
];

const kb = (p) => (statSync(p).size / 1024).toFixed(0);

for (const s of SOURCES) {
  const src = join(srcDir, s.in);
  const dst = join(pub, s.out);
  await sharp(src).webp({ quality: s.quality }).toFile(dst);
  console.log(`${s.in} (${kb(src)} KB) -> ${s.out} (${kb(dst)} KB)`);
}

mkdirSync(join(pub, 'works'), { recursive: true });

for (const s of WORKS_SOURCES) {
  const src = join(srcDir, s.in);
  const dst = join(pub, s.out);
  await sharp(src)
    .resize(960, 600, { fit: 'cover', position: 'north' })
    .webp({ quality: s.quality })
    .toFile(dst);
  console.log(`${s.in} (${kb(src)} KB) -> ${s.out} (${kb(dst)} KB)`);

  // Retina variant for the works cards (srcset), only where the source is
  // wide enough to be sharper than the 960px file rather than upscaled.
  const { width } = await sharp(src).metadata();
  if (width >= 1280) {
    const hi = dst.replace('.webp', '-1440.webp');
    await sharp(src)
      .resize(Math.min(1440, width), Math.round(Math.min(1440, width) / 1.6), { fit: 'cover', position: 'north' })
      .webp({ quality: 80 })
      .toFile(hi);
    console.log(`  + ${hi.split('/public/')[1]} (${kb(hi)} KB)`);
  }
}

mkdirSync(join(pub, 'showroom'), { recursive: true });

for (const s of SHOWROOM_SOURCES) {
  const src = join(srcDir, s.in);
  const dst = join(pub, s.out);
  await sharp(src)
    .resize(960, 600, { fit: 'cover', position: 'north' })
    .webp({ quality: s.quality })
    .toFile(dst);
  console.log(`${s.in} (${kb(src)} KB) -> ${s.out} (${kb(dst)} KB)`);
}

// Homepage product photos (generated mockups, see docs/redesign-2026-10.md):
// the hero visual and one per solution card. Two widths each so a phone
// on mobile data never downloads the desktop file (srcset in Hero.tsx /
// Solutions.tsx). Card crops are 16:10 to match the card's visual area;
// `position` keeps the screen — the part that sells — inside the crop.
const SOLUTION_SOURCES = [
  { name: 'booking', ratio: 1.6, position: 'centre' },
  { name: 'ordering', ratio: 1.6, position: 'centre' },
  { name: 'dashboard', ratio: 1.6, position: 'centre' },
  { name: 'automation', ratio: 1.6, position: 'centre' },
];
const SOLUTION_WIDTHS = [640, 1080];

mkdirSync(join(pub, 'solutions'), { recursive: true });

for (const s of SOLUTION_SOURCES) {
  const src = join(srcDir, 'solutions', `${s.name}.jpg`);
  for (const w of SOLUTION_WIDTHS) {
    const dst = join(pub, 'solutions', `${s.name}-${w}.webp`);
    await sharp(src)
      .resize(w, Math.round(w / s.ratio), { fit: 'cover', position: s.position, withoutEnlargement: false })
      .webp({ quality: 72 })
      .toFile(dst);
    console.log(`solutions/${s.name}.jpg (${kb(src)} KB) -> solutions/${s.name}-${w}.webp (${kb(dst)} KB)`);
  }
}

console.log('Done.');

mkdirSync(join(pub, 'services'), { recursive: true });

for (const { name, crop: [left, top, width] } of SERVICE_SOURCES) {
  const src = join(srcDir, 'services', `${name}.jpg`);
  for (const w of SOLUTION_WIDTHS) {
    const dst = join(pub, 'services', `${name}-${w}.webp`);
    await sharp(src)
      .extract({ left, top, width, height: Math.round(width / 1.6) })
      .resize(w, Math.round(w / 1.6))
      .webp({ quality: 78 })
      .toFile(dst);
    console.log(`services/${name}.jpg (${kb(src)} KB) -> services/${name}-${w}.webp (${kb(dst)} KB)`);
  }
}

// eSIMurg (the studio's own shop): live captures in the site's three
// languages for the homepage section, see OwnProduct.tsx.
mkdirSync(join(pub, 'esimurg'), { recursive: true });

for (const [kind, widths] of [['desktop', [960, 1440]], ['phone', [320, 640]]]) {
  for (const lang of ['de', 'en', 'tr']) {
    const src = join(srcDir, 'esimurg', `${kind}-${lang}.jpg`);
    for (const w of widths) {
      const dst = join(pub, 'esimurg', `${kind}-${lang}-${w}.webp`);
      await sharp(src).resize(w).webp({ quality: 76 }).toFile(dst);
      console.log(`esimurg/${kind}-${lang}-${w}.webp (${kb(dst)} KB)`);
    }
  }
}
