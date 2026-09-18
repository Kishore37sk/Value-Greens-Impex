import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

/**
 * Smooth scrolling for the whole site.
 *
 * Lenis interpolates the scroll position and drives GSAP's ScrollTrigger from
 * the same rAF loop, so scroll-linked animations stay in sync with the
 * smoothed position rather than the raw one.
 *
 * Deliberate choices:
 * - `lerp` is kept fairly high (0.12) so the page still feels immediate. A
 *   lower value produces the laggy "scroll jail" effect the brief rules out.
 * - Touch devices keep their native scrolling. Momentum scrolling on mobile is
 *   already smooth, and hijacking it costs performance and feels wrong.
 * - When prefers-reduced-motion is set, Lenis is not started at all.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) {
      // Still let ScrollTrigger work off native scroll.
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      lerp: 0.12,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: 1,
      touchMultiplier: 1.6,
      smoothWheel: true,
      // Native momentum scrolling on touch devices is better than anything
      // we would emulate, and cheaper.
      syncTouch: false,
    });

    // Expose for the "scroll to top / anchor" helpers.
    window.__lenis = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const onRaf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(onRaf);
    gsap.ticker.lagSmoothing(0);

    ScrollTrigger.refresh();

    return () => {
      gsap.ticker.remove(onRaf);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  return null;
}

/**
 * Resets scroll position on route change and re-measures ScrollTrigger once
 * the new page has painted.
 */
export function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // Let the target render, then scroll to it.
      const id = window.requestAnimationFrame(() => {
        const el = document.querySelector(hash);
        if (el) {
          const lenis = window.__lenis;
          if (lenis) lenis.scrollTo(el as HTMLElement, { offset: -100 });
          else el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
      return () => window.cancelAnimationFrame(id);
    }

    const lenis = window.__lenis;
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);

    const id = window.setTimeout(() => ScrollTrigger.refresh(), 220);
    return () => window.clearTimeout(id);
  }, [pathname, hash]);

  return null;
}
