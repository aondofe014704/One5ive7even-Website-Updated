'use client';

import { useEffect } from 'react';

/**
 * Drives the scroll-progress bar width and toggles the
 * `scrolled` class on the <header> element.
 */
export function useScrollProgress(): void {
  useEffect(() => {
    const header = document.getElementById('header');
    const prog   = document.getElementById('progress');

    function onScroll(): void {
      const y = window.scrollY;

      if (header) header.classList.toggle('scrolled', y > 40);

      if (prog) {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        prog.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // run once on mount

    return () => window.removeEventListener('scroll', onScroll);
  }, []);
}
