# CLAUDE.md

Arbeitsanweisungen für Claude Code in diesem Repository.
Sprache im Chat: **Deutsch**. Sprache in Code, Kommentaren, Commits und PRs: **Englisch**.

## Was das hier ist

Marketing- und Portfolio-Website der Berliner Agentur **1618 Digital**
(Web/SaaS, digitale Menüs (QR & TV), Kinematografie & Drohne,
Hochzeitsfilme, Social Media).
Kein CMS, kein Backend, keine Datenbank: eine statische React-SPA,
die auf Vercel liegt. Jeder Inhalt steht im Repo.

Der einzige Zweck der Seite ist die **Anfrage über das Kontaktformular
bzw. WhatsApp**. Bei jeder Änderung gilt: Bringt sie einen Besucher
schneller oder sicherer zu diesem Punkt? Wenn nein, ist sie Dekoration
und muss sich rechtfertigen.

## Stack

React 18 · TypeScript · Vite 5 · react-router-dom 6 · framer-motion ·
react-i18next · Lenis Smooth Scroll · Vanilla CSS mit Custom Properties.

**Kein Tailwind, kein CSS-Modules, kein styled-components.** Utility-Klassen
wie `max-w-[1300px]` sind in diesem Projekt wirkungslos – sie waren schon
einmal Ursache eines Mobile-Overflow-Bugs. Styles kommen aus
`src/index.css` (global) oder aus einer `Component.css` neben der Komponente.

Das README beschreibt teils einen älteren Three.js/R3F-Stand. Im Zweifel
gilt `package.json`, nicht das README.

## Befehle

```bash
npm install         # einmalig
npm run dev         # Dev-Server
npm run build       # tsc → vite build → SSR-Build → Prerender (scripts/prerender.mjs) – muss fehlerfrei sein
npm test            # vitest (35 Tests, 8 Dateien)
npx tsc --noEmit    # reine Typprüfung
node download-fonts.mjs  # Schriften neu holen + index.html/catalog.css regenerieren
```

CI (`.github/workflows/ci.yml`) fährt genau: `npm ci` → `tsc --noEmit`
→ `npm run build` (inkl. Prerender) → `npm test`. **Vor jedem Push lokal dieselbe Kette laufen
lassen.**

## Architektur – wo was liegt

| Aufgabe | Ort |
| --- | --- |
| Routen, globale Overlays, Preloader-Logik | `src/App.tsx` |
| Startseite (Reihenfolge + Begründung im Kopfkommentar) | `src/pages/Home.tsx` |
| Leistungen als liniertes Raster: Foto + geometrisches Zeichen als Stempel / Zähler-Streifen | `src/components/Services.tsx`, `ServiceGlyph.tsx`, `FactsStrip.tsx` |
| Intro (Zählwerk 1618, Bildschirm klappt entlang des Goldenen Rechtecks auf) / Statement mit Scroll-Tinte | `src/components/Preloader.tsx`, `Statement.tsx` |
| Ob das Intro läuft und wann es öffnet; Boot-Cover vor dem ersten Paint | `src/utils/introEvent.ts` + Inline-Script in `index.html` (**beide zusammen ändern**) |
| Projektkarte (Startseite + Service-Seiten) mit bewegter Strichzeichnung je Projekt | `src/components/ProjectCard.tsx`, `ProjectScene.tsx` (neues Projekt = neue Szene) |
| Gemeinsame CTA-Buttons + Vertrauenszeilen (Hero, Service-Seiten, Statement) | `src/styles/cta.css` |
| Startseiten-Inhalte: Lösungen, Ablauf, FAQ (DE/EN/TR) + Produktfotos | `src/data/homeContent.ts` |
| Produktfotos: Quellen `assets-src/solutions/`, WebP 640/1080 via `npm run optimize:images` | `public/solutions/` |
| Alle Texte, 3 Sprachen (DE/EN/TR) | `src/i18n.ts` |
| Service-Metadaten (Slug, Icon, Reihenfolge) | `src/data/services.ts` |
| Service-Langtexte | `src/data/serviceContent.ts` |
| Referenzen/Projekte | `src/data/works.ts` |
| Eigenes Produkt eSIMurg (Startseite; Screenshots je Sprache in `assets-src/esimurg/`) | `src/components/OwnProduct.tsx`, Zahlen in `ownProduct` (`works.ts`) |
| Showroom (eigene 3D-Demos, keine Kundenarbeit) | `src/data/showroom.ts` |
| Blog | `src/data/blogContent.ts` |
| Impressum/Datenschutz | `src/data/legalContent.tsx` |
| 50 Design-Konzepte (Showcase) | `src/data/webDesignConcepts.ts` |
| Meta-Tags pro Route | `src/components/SEOHead.tsx` |
| Teilen-Bilder je Seite und Sprache (`public/og/`) – nach neuem Service/Blogartikel oder Titeländerung `node scripts/og-images.mjs` (braucht Playwright/Chromium), sonst bricht der Prerender ab | `scripts/og-images.mjs` |
| Build-Prerender: Routenliste + SSR-Einstieg | `src/entry-server.tsx`, `scripts/prerender.mjs` |
| Lead-Versand (Web3Forms) + WhatsApp/E-Mail-Fallback | `src/utils/leads.ts` |
| Anfragen als Conversions (GA4 `generate_lead`/`contact`, Meta `Lead`/`Contact`, nur nach Einwilligung) | `src/utils/thirdPartyAnalytics.ts` |
| WhatsApp-Button weicht, solange ein Hero-WhatsApp-Link sichtbar ist | `src/utils/inlineWhatsApp.ts` |
| Einstiegsanimation: nur bei Client-Navigation oder wartend hinter dem Intro, nie über vorgerendertem HTML | `src/utils/entranceGate.ts`, `src/styles/entrance.css` |
| 404-Seite (noindex) für jede unbekannte URL | `src/pages/NotFoundPage.tsx` |
| Sprachpfade (`/`, `/de/…`, `/tr/…`): Canonical, hreflang, interne Links | `src/utils/localePath.ts` |
| Kundenprojekte (eigenständig, eigenes Vercel-Projekt mit Root Directory) | `clients/<kunde>/` – z. B. `clients/master-kfz/README.md` |

**Inhalte gehören nach `src/data/` oder `src/i18n.ts`, niemals hart in JSX.**
Ein neuer Service heißt: Eintrag in `services.ts` + Texte in
`serviceContent.ts` (inkl. `summary`, dem zitierfähigen Absatz „Kurz gesagt“) + Zeichen in
`ServiceGlyph.tsx` + i18n-Keys + Zeile in `public/llms.txt` + Eintrag in `public/sitemap.xml` +
`hasOfferCatalog` in `index.html`. Alle, sonst ist er inkonsistent.

## Regeln, die dieses Projekt teuer gelernt hat

### 1. DSGVO ist hier kein Nebenschauplatz
Die Seite verkauft Seriosität an deutsche Kunden; eine Abmahnung wegen
Google Fonts oder eines vorab ladenden Trackers kostet mehr als jedes
Feature bringt.

- **Niemals** eine Ressource von einer externen Domain zur Laufzeit laden.
  Schriften werden selbst gehostet (`public/fonts/`, erzeugt von
  `download-fonts.mjs`). Kein `fonts.googleapis.com`, kein CDN-Script,
  keine eingebettete Karte, kein externes Icon-Sprite.
- Analytics (GA4, Meta Pixel, Vercel Analytics) startet **ausschließlich**
  nach aktiver Einwilligung im Cookie-Banner – siehe `src/main.tsx` und
  `src/components/CookieConsent.tsx`. Diese Reihenfolge nicht umbauen.
- Keys kommen aus `import.meta.env.VITE_*`. Niemals ein Secret committen;
  `.env.example` dokumentiert die Variablen ohne Werte.
- `VITE_*`-Werte landen beim Build **im Client-Bundle** – sie sind
  Konfiguration, kein Geheimnis. `VITE_WEB3FORMS_KEY` ist Pflicht: Fehlt er,
  bricht der Vercel-Production-Build bewusst ab (`vite.config.ts`). Genau
  dieser Key fehlte einmal ~9 Wochen lang, und das Formular verwarf jede
  Anfrage, während der Deploy grün war. Wer eine Konfiguration umzieht,
  sorgt dafür, dass ihr Fehlen den Deploy rot macht. Einziger Ausweg ist
  `LEAD_FALLBACK_ONLY=true` in Vercel – eine sichtbare, bewusste
  Entscheidung für „nur WhatsApp/E-Mail"; sie wird gelöscht, sobald der Key
  gesetzt ist.

### 2. Der Viewport ist heilig
`html`/`body` sind in `src/index.css` auf `overflow-x: clip` geklemmt,
weil ein zu breites Grid-Kind den *initial containing block* verbreitert
hat – dadurch rutschte der `position: fixed` Hamburger auf dem Handy aus
dem Bild. Grids brauchen deshalb `minmax(0, …)` statt fester
Mindestbreiten, und alles, was breiter als der Viewport sein darf
(Marquee, Media-Rails), scrollt in einem eigenen Container.
**Jede Layout-Änderung bei 375 px Breite gegenprüfen.**

### 3. Stapelreihenfolge kommt aus der Skala
In `src/index.css` stehen `--z-backdrop` bis `--z-preloader`. Neue fixierte
Elemente nehmen einen dieser Werte; wenn keiner passt, kommt ein neuer
Token in die Skala. **Keine nackten z-index-Literale mehr** – vorher
konkurrierten 100, 999, 9000, 9999, 99999, 100000 und 999999
gegeneinander, und der Menü-Button lag über dem Intro-Overlay.

### 4. Performance-Budget
Die Zielgruppe kommt mobil über Instagram, oft im Mobilfunknetz.

- Neue Routen werden in `App.tsx` **lazy** eingebunden, nie statisch.
- Schweres Material (Video, große Bilder, dekorative Schriften) lädt erst
  bei Sichtbarkeit – Muster siehe `Reel.tsx` und `WebDesignCatalog.tsx`.
- Bilder als WebP über `npm run optimize:images` (Quellen in `assets-src/`,
  Ergebnis in `public/`).
- Nach dem Build die Chunk-Größen ansehen. Ein neuer Chunk über ~50 kB
  gzip braucht eine Begründung.

### 5. Barrierefreiheit ist Teil von „premium"
Interaktives ist ein `<button>`, `<a>` oder ein echtes Formularfeld –
kein `<div>` mit `role` und `onClick`. Das Kontaktformular hatte genau
diesen Fehler: eine Fake-Checkbox, die keine Browser-Validierung auslöste
und den Datenschutz-Link unklickbar machte. `:focus-visible` ist global
gestylt und darf nicht wegoptimiert werden.

### 6. Drei Sprachen, keine halben
Jeder neue String bekommt einen Key in **allen drei** Blöcken (`en`, `de`,
`tr`) von `src/i18n.ts`. Ein deutscher Satz im englischen Block ist ein
Bug, kein Platzhalter. Türkisch braucht `latin-ext` – deshalb hat die
Font-Pipeline beide Subsets.

### 7. Design-System statt Einzelfallentscheidung
Seit 17. Dez 2026 **„Noir"** (Wunsch des Inhabers: „viel schlichter, aber
elegant"; löst „Phi" ab): tiefes Schwarz (`--bg-dark`, Name historisch),
weiße Schrift (`--text-main`), **eine** Akzentfarbe **Safran**
(`--accent-gold-soft`, auf Schwarz auch als kleiner Text, 9:1) – sparsam:
ein Punkt, eine Linie, ein Hover, zwei Schlüsselwörter. `--terracotta`
ist zu Graphit stillgelegt. **Typo:** Überschriften in `--font-display`
(Special Gothic Expanded One – *eine* Stärke, also immer
`font-weight: 400`, nie Faux-Bold; sehr breit, deshalb kleinere Größen als
früher und `hyphens: auto`, Sammelregel „DISPLAY TYPE" am Ende von
`src/index.css`), Unterzeilen/Fließtext `--font-body` (Manrope – die
dünne Mono war dem Inhaber für Fließtext zu schwer lesbar), kleine
Etiketten/Overlines optional `--font-mono` (SUSE Mono). Kein Farbverlauf in Text, keine Glows (zwei vom Inhaber gewollte Ausnahmen: das dezente LED-Licht um den Hero-Bildschirm, `HeroScreen.css`, und das Licht hinter den eSIMurg-Geräten, `SignalLight.css` – beide ohne Rauschen/Grain):
Flächen flach, Kanten weiße Haarlinien (`--line`, `rgba(var(--ink-rgb), α)`
– `--ink-rgb` ist die *Vordergrund*farbe), Hover = Invertieren auf Weiß.
Farben kommen aus den Tokens in `:root`, nicht aus Hex-Werten im
Komponenten-CSS. Die Visitenkarte (`/card`, `/me`, statisch in `public/`)
trägt denselben Noir-Look; ihre Tokens stehen in `public/card/card.css`. Animation: `transform`/`opacity` bzw. die Einzel-
Properties `translate`/`scale`; Scroll-Reveals über
`animation-timeline: view()` (Block „MOTION" am Ende von `src/index.css`,
reine Verbesserung ohne JS); immer mit `prefers-reduced-motion`-Ausweg,
keine Endlosschleifen in JS (die Wort-Trommel im Hero-Bildschirm
`HeroScreen.tsx` ist reines CSS). Ein 3D-/WebGL-Hero (three.js, Meshy)
wurde verworfen: Ladezeit auf dem Handy geht vor.

## Arbeitsweise

- **Erst lesen, dann ändern.** Viele Dateien tragen ausführliche
  Kommentare, die erklären, *warum* etwas so aussieht. Diese Begründung
  vor dem Umbau lesen und beim Ändern mitpflegen.
- **Kommentare erklären das Warum**, nicht das Was. Der bestehende Stil
  (Blockkommentar über der Komponente, der die Entwurfsentscheidung
  begründet) wird fortgeführt.
- **Keine ungefragten Abhängigkeiten.** Jede neue Dependency muss gegen
  Bundle-Größe und DSGVO abgewogen und im PR begründet werden.
- **Toter Code wird gelöscht, nicht auskommentiert.** In
  `WebDesignCatalog.css` liegen noch Regeln aus kopierten Demos
  (`#compare-modal`, `#quote-overlay`, `#intro`), die nie gerendert
  werden – wer dort arbeitet, räumt sie mit auf.
- **Git:** Entwicklung auf einem `claude/*`-Branch, nie direkt auf `main`.
  PRs als Draft öffnen. Commit-Messages englisch, Imperativ, mit Grund.

## Arbeitsprinzip: Qualität zuerst, Tokens sparsam

Qualität ist nicht verhandelbar (375-px-Check, drei Sprachen, DSGVO,
Barrierefreiheit, `build`/`verify` grün). Gespart wird am Weg dorthin:

- **Erst planen, dann bündeln:** Anfrage komplett verstehen, alle Änderungen
  in wenigen großen Schritten umsetzen statt vieler kleiner Runden.
- **Gezielt lesen:** `grep`/`sed -n` auf die relevanten Zeilen statt ganzer
  Dateien; bereits Gelesenes nicht erneut lesen.
- **Patchen statt neu schreiben:** Edit/kleine Skripte, keine kompletten
  Dateien wiederholen.
- **Prüfen am Ende, einmal:** Build + Verify + *ein* verkleinerter
  Screenshot (Desktop und 375 px) pro Änderungsblock, nur der betroffene Ausschnitt.
- **Keine Dauer-Abos:** Keine PR-Benachrichtigungen abonnieren, kein Polling;
  CI nur gezielt prüfen. Vorschau-Artifacts nur mit geänderten Dateien aktualisieren.
- **Kurz antworten:** Ergebnis, Link, offene Entscheidung – keine Wiederholung
  von bereits Gesagtem.
- **Lange Sitzungen beenden:** Wird der Verlauf groß, `HANDOFF.md` des Projekts
  aktualisieren und eine neue Sitzung empfehlen.

## Bekannte offene Punkte

- Jede Route aus `src/entry-server.tsx` wird beim Build **in allen drei
  Sprachen** als statisches HTML vorgerendert (`/about`, `/de/about`,
  `/tr/about`; eigene Meta-Tags, hreflang und JSON-LD). Der Client
  übernimmt per `createRoot`, nicht per Hydration. **Neue Seite = Route in
  `entry-server.tsx` + *ein* Eintrag (englische URL) in `public/sitemap.xml`** –
  der Prerender erweitert ihn auf alle Sprachen und bricht ab, wenn Liste und
  Routen auseinanderlaufen. Code, der beim Rendern (nicht im
  Effect) `window`/`localStorage` anfasst, bricht den Build – mit
  `typeof window === 'undefined'` absichern. Das CSS der jeweiligen Seite
  verlinkt der Prerender direkt im `<head>` (Vite-Manifest + `pageForPath` aus
  `App.tsx`) – vorher kam es erst per JavaScript, und die Startseite hatte
  CLS ≈ 1. Neue Seite in `pages` in `App.tsx` eintragen, sonst bricht der
  Build. Unbekannte URLs bekommen
  `dist/404.html` (SPA-Hülle) mit echtem 404-Status – es gibt bewusst keine
  Catch-all-Rewrite mehr in `vercel.json`.
- Die Sprache steht im Pfad: Englisch ohne Präfix, Deutsch/Türkisch unter
  `/de/`, `/tr/`. Interne Links laufen über `useLocalizedPath().localize()`,
  nie als nackter String – sonst springt der Besucher zurück ins Englische.
  Alte `?lang=de|tr`-URLs leitet `vercel.json` per 301 um. Nur beim ersten
  Aufruf einer englischen URL leitet der Client nach gespeicherter Wahl bzw.
  Browser-Sprache auf `/de/…` um (`LanguageRouting` in `App.tsx`).
- `src/index.css` ist mit ~1.450 Zeilen zu groß und vermischt Tokens,
  Utilities und Sektions-Styles.
- `src/i18n.ts` ist ein 500-Zeilen-Objekt für drei Sprachen; ab dem
  nächsten größeren Textzuwachs nach `src/locales/{en,de,tr}.json` teilen.
- Strategie, Zielgruppe und SEO/GEO-Fahrplan: `docs/redesign-2026-10.md`.
- Tests decken Preloader, Cursor, SEOHead, ServicePage/404 samt Themen-CTA, das
  Lead-Tracking und das Kontaktformular samt Fallback und Themenwahl ab – nicht aber Navigation, Cookie-Banner
  und die Einwilligungs-Reihenfolge der Analytics.
