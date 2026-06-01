'use client';

import { useEffect } from 'react';

/**
 * Attaches an IntersectionObserver to every `.reveal` element
 * and adds the `.in` class when the element enters the viewport,
 * replicating the original scroll-reveal animation.
 */
export function useRevealOnScroll(): void {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced) {
      // Immediately show all reveal elements for reduced-motion users
      document.querySelectorAll<HTMLElement>('.reveal').forEach((el) => {
        el.classList.add('in');
      });
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll<HTMLElement>('.reveal').forEach((el, i) => {
      el.style.transitionDelay = (i % 4) * 60 + 'ms';
      io.observe(el);
    });

    return () => io.disconnect();
  }, []);
}
