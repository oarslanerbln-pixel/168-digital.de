import { describe, it, expect, vi, beforeEach } from 'vitest';
import { act, fireEvent, render, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';
import '../i18n';

function mockMatchMedia(matches: boolean) {
  vi.spyOn(window, 'matchMedia').mockImplementation((query: string) => ({
    matches,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }) as unknown as MediaQueryList);
}

describe('Preloader gating', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('never mounts when prefers-reduced-motion is set', () => {
    mockMatchMedia(true);
    const { container } = render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );
    expect(container.querySelector('.preloader-overlay-p')).toBeNull();
  });

  it('does not mount if the intro was already seen within the last 24h', () => {
    mockMatchMedia(false);
    localStorage.setItem('1618_intro_seen_at', String(Date.now()));
    const { container } = render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );
    expect(container.querySelector('.preloader-overlay-p')).toBeNull();
  });

  /*
   * The page once looked as if it loaded twice: the intro opened on a
   * finished hero, which then remounted and played from the start. The
   * hero must wait behind the intro and start once, on the same element.
   */
  it('holds the hero behind the intro and starts it once, without a remount', async () => {
    mockMatchMedia(false);
    const { container } = render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );
    expect(container.querySelector('.preloader-overlay-p')).not.toBeNull();
    await waitFor(() => expect(container.querySelector('.hero-section')).not.toBeNull(), { timeout: 5000 });
    const hero = container.querySelector('.hero-inner');
    expect(container.querySelector('.hero-section')).toHaveClass('hero-play', 'is-held');

    act(() => { fireEvent.keyDown(window, { key: 'Escape' }); });

    expect(container.querySelector('.hero-section')).toHaveClass('hero-play');
    expect(container.querySelector('.hero-section')).not.toHaveClass('is-held');
    expect(container.querySelector('.hero-inner')).toBe(hero);
    expect(localStorage.getItem('1618_intro_seen_at')).not.toBeNull();
  });
});
