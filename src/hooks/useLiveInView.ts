import { useEffect, type RefObject } from 'react';

/**
 * Toggles .is-live on an element while it is on screen. Looping CSS
 * drawings (ProjectScene) run only under that class, so nothing animates
 * out of sight.
 */
export function useLiveInView(ref: RefObject<HTMLElement>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(([entry]) => {
      el.classList.toggle('is-live', entry.isIntersecting);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);
}
