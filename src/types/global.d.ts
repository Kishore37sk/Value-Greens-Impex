import type Lenis from 'lenis';

declare global {
  interface Window {
    /** Set by <SmoothScroll /> so helpers can drive programmatic scrolling. */
    __lenis?: Lenis;
  }
}

export {};
