'use client';

import { useScrollProgress } from '@/hooks/useScrollProgress';
import { useRevealOnScroll } from '@/hooks/useRevealOnScroll';
import { useGlobeParallax }  from '@/hooks/useGlobeParallax';

/**
 * Invisible component that mounts all client-side side-effects
 * (scroll progress bar, reveal animations, globe parallax).
 * Kept separate so the rest of the page can remain Server Components.
 */
export default function ClientEffects() {
  useScrollProgress();
  useRevealOnScroll();
  useGlobeParallax();
  return null;
}
