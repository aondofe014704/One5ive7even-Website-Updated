'use client';

import { useEffect } from 'react';

/**
 * Applies a subtle vertical parallax transform to the hero
 * globe element as the user scrolls, matching the original behaviour.
 */
export function useGlobeParallax(): void {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced) return;

    const gw = document.querySelector<HTMLElement>('.globe-wrap');
    if (!gw) return;

    function onScroll(): void {
      const y = window.scrollY;
      if (y < window.innerHeight && gw) {
        gw.style.transform = `translateY(calc(-50% + ${y * 0.12}px))`;
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
}
