import { useEffect, useState } from 'react';
import { INTRO_OPEN_EVENT, isIntroPending } from './introEvent';

/**
 * Decides whether a component may play its entrance animation on mount.
 *
 * Every route is prerendered to static HTML, and the client replaces that
 * markup with createRoot (not hydration). An entrance that starts from
 * opacity 0 would therefore make the prerendered text, already on screen,
 * vanish and fade back in; and if the prerender itself carried the start
 * state, crawlers, no-JS visitors and the first paint on a slow network
 * would get an empty block. So the entrance plays only when the component
 * mounts into a page that did not already show it:
 *
 * - never during the server render (the prerender gets the finished state);
 * - not on the first mount when the prerendered element is still in the
 *   document (that mount replaces it);
 * - yes on every later mount, i.e. client-side navigation.
 *
 * One gate per component, created at module level with the selector of
 * the component's root element.
 */
export function entranceGate(prerenderedSelector: string): () => boolean {
  let mountedBefore = false;
  return () => {
    if (typeof document === 'undefined') return false;
    const replacingPrerender = !mountedBefore && !!document.querySelector(prerenderedSelector);
    mountedBefore = true;
    return !replacingPrerender;
  };
}

/**
 * The same decision as a hook that also knows the intro. Returns the
 * class for the component's root (styles/entrance.css):
 *
 * - ''                    finished state, nothing plays;
 * - 'hero-play'           the entrance runs;
 * - 'hero-play is-held'   the intro covers the page: the entrance waits,
 *                         paused on its first frame, until it opens.
 */
export function createEntrance(prerenderedSelector: string): () => string {
  const gate = entranceGate(prerenderedSelector);
  return function useEntrance() {
    const [state, setState] = useState<'still' | 'held' | 'play'>(() => {
      const play = gate();
      return isIntroPending() ? 'held' : play ? 'play' : 'still';
    });

    useEffect(() => {
      if (state !== 'held') return;
      const release = () => setState('play');
      if (!isIntroPending()) {
        release();
        return;
      }
      window.addEventListener(INTRO_OPEN_EVENT, release);
      return () => window.removeEventListener(INTRO_OPEN_EVENT, release);
    }, [state]);

    return state === 'still' ? '' : state === 'held' ? 'hero-play is-held' : 'hero-play';
  };
}
