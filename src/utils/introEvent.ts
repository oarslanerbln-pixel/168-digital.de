/* ════════════════════════════════════════════════════════════════
   INTRO STATE — whether the opening animation runs, and when it opens.

   App decides once per page load (shouldPlayIntro) and records it here;
   the page underneath reads it. Entrances must not play unseen behind
   the intro, and must not restart once it has opened: a hero that is
   visible for half a second and then jumps back to its start state looks
   like the page loading twice. So a hero mounted during the intro is
   held at its start state (see utils/entranceGate.ts) and released by
   INTRO_OPEN_EVENT, in the same moment the screen begins to open.

   index.html repeats this check in a tiny inline script to cover the
   prerendered page before the first paint. Change both together.
   ════════════════════════════════════════════════════════════════ */
export const INTRO_OPEN_EVENT = '1618:intro-open';

const INTRO_SEEN_KEY = '1618_intro_seen_at';
const INTRO_TTL_MS = 24 * 60 * 60 * 1000; // at most once per 24h

let pending = false;

/** Decides whether the intro plays on this load, and remembers it. */
export function shouldPlayIntro(): boolean {
  pending = decide();
  return pending;
}

function decide(): boolean {
  // Prerendered HTML carries the page, not the intro.
  if (typeof window === 'undefined') return false;
  if (localStorage.getItem('1618_bypass_preloader') === 'true') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  const seenAt = Number(localStorage.getItem(INTRO_SEEN_KEY));
  return !(seenAt && Date.now() - seenAt < INTRO_TTL_MS);
}

/** True while the intro still covers the page. */
export function isIntroPending(): boolean {
  return pending;
}

/** The screen starts to open. Safe to call twice (timer and skip). */
export function openIntro(): void {
  if (!pending) return;
  pending = false;
  localStorage.setItem(INTRO_SEEN_KEY, String(Date.now()));
  window.dispatchEvent(new Event(INTRO_OPEN_EVENT));
}
