/**
 * Share images (WhatsApp, Instagram DMs, LinkedIn, Google Discover).
 *
 * Links to this site travel through WhatsApp, and every page used to show
 * the same picture from an old design. This draws one 1200×630 card per
 * service, blog post and the homepage, in each language, from the page's
 * own title, so the preview already says what the link is about.
 *
 * Run after adding a service or post, or changing a title:
 *   node scripts/og-images.mjs
 * Needs Playwright with Chromium, which is a tool of whoever runs this and
 * deliberately not a dependency; the images are committed. The prerender
 * fails if a page's image is missing.
 */
import { mkdir, readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import path from 'node:path';
import { createServer } from 'vite';

const require = createRequire(import.meta.url);
const { chromium } = (() => {
  try {
    return require('playwright');
  } catch {
    return require(path.join(execSync('npm root -g').toString().trim(), 'playwright'));
  }
})();

const root = path.resolve(import.meta.dirname, '..');
const pub = path.join(root, 'public');
const dataUrl = async (file, type) => `data:${type};base64,${(await readFile(path.join(pub, file))).toString('base64')}`;

// Vite only loads the TypeScript content here; nothing is served.
const vite = await createServer({ root, server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
const { services } = await vite.ssrLoadModule('/src/data/services.ts');
const { serviceContent } = await vite.ssrLoadModule('/src/data/serviceContent.ts');
const { blogPosts } = await vite.ssrLoadModule('/src/data/blogContent.ts');
const { default: i18n } = await vite.ssrLoadModule('/src/i18n.ts');

const short = (title) => title.split(' | ')[0];
const cards = [];
for (const lang of ['en', 'de', 'tr']) {
  const t = i18n.getFixedT(lang);
  cards.push({ lang, name: 'home', title: short(t('meta_title')), label: 'Berlin', photo: 'solutions/dashboard-1080.webp' });
  for (const s of services) {
    cards.push({ lang, name: s.slug, title: short(serviceContent[s.slug][lang].metaTitle), label: 'Berlin', photo: `${s.image.slice(1)}-1080.webp` });
  }
  for (const p of blogPosts) {
    const service = services.find((s) => s.guide?.slug === p.slug);
    cards.push({ lang, name: p.slug, title: p.content[lang].metaTitle, label: t('svc_guide_heading'), photo: `${service.image.slice(1)}-1080.webp` });
  }
}

const fonts = (
  await Promise.all(
    [['Gothic', 'gothic-400'], ['Manrope', 'manrope']].flatMap(([family, file]) =>
      [['latin-ext', 'U+0100-02BA, U+1E00-1E9F, U+20A0-20C0'], ['latin', 'U+0000-00FF, U+0131, U+2000-206F']].map(
        async ([subset, range]) =>
          `@font-face{font-family:${family};src:url(${await dataUrl(`fonts/${file}-${subset}.woff2`, 'font/woff2')});font-weight:200 800;unicode-range:${range}}`
      )
    )
  )
).join('');

const css = `${fonts}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;background:#0a0a0a;color:#f4f3ef;font-family:Manrope;overflow:hidden;position:relative}
.photo{position:absolute;right:0;top:0;width:520px;height:630px;object-fit:cover}
.copy{position:absolute;left:0;top:0;width:680px;height:630px;padding:64px 48px 60px 64px;display:flex;flex-direction:column;justify-content:space-between;border-right:3px solid #e0a42a}
.label{font-size:24px;font-weight:600;color:#e0a42a}
h1{font-family:Gothic;font-weight:400;line-height:1.1;text-wrap:balance;margin-top:22px}
.brand{font-family:Gothic;font-size:30px;display:flex;justify-content:space-between;align-items:baseline}
.brand span{font-family:Manrope;font-size:22px;color:#a9a7a0}`;

const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
// "KI-Agenten" stays on one line; the size loop below makes it fit.
const headline = (s) => escape(s).replace(/\S+-\S+/g, '<span style="white-space:nowrap">$&</span>');
const browser = await chromium.launch();
const photos = {};
await Promise.all(
  [0, 1, 2, 3].map(async (worker) => {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
    for (const card of cards.filter((_, i) => i % 4 === worker)) {
      photos[card.photo] ??= dataUrl(card.photo, 'image/webp');
      await page.setContent(
        `<html lang="${card.lang}"><style>${css}</style><body><img class="photo" src="${await photos[card.photo]}">
        <div class="copy"><div><p class="label">${escape(card.label)}</p><h1>${headline(card.title)}</h1></div>
        <p class="brand">1618 Digital <span>1618-digital.de</span></p></div></body></html>`
      );
      await page.evaluate(async () => {
        await document.fonts.ready;
        const h1 = document.querySelector('h1');
        let size = 64;
        do h1.style.fontSize = `${size}px`;
        while ((h1.offsetHeight > 370 || h1.scrollWidth > h1.clientWidth) && --size > 30);
      });
      await mkdir(path.join(pub, 'og', card.lang), { recursive: true });
      await page.screenshot({ path: path.join(pub, 'og', card.lang, `${card.name}.jpg`), type: 'jpeg', quality: 80 });
    }
  })
);
await browser.close();
await vite.close();
console.log(`${cards.length} share images written to public/og/`);
process.exit(0);
