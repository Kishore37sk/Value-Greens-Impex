import { Fragment, useEffect, useRef, type ElementType, type ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '@/lib/cn';
import { prefersReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

/* -------------------------------------------------------------------------- */
/*  Shared setup                                                               */
/* -------------------------------------------------------------------------- */

const START = 'top 88%';

const VARIANTS = {
  up: { y: 28, opacity: 0 },
  fade: { y: 0, opacity: 0 },
  left: { x: -32, opacity: 0 },
  right: { x: 32, opacity: 0 },
  scale: { scale: 0.97, opacity: 0 },
} as const;

export type RevealVariant = keyof typeof VARIANTS;

/**
 * Drops any transform GSAP may have left on an element.
 *
 * This matters more than it looks. `y` and `yPercent` are separate channels
 * that GSAP composes into one `transform`, so setting `y: 0` does NOT undo a
 * `yPercent: 115`. Without a full clear, a stale value from an earlier pass
 * stacks on top of the new one and the element never lands where the tween
 * says it should — which is exactly how headings end up stranded off-screen.
 */
const clearTransform = (targets: gsap.TweenTarget) =>
  gsap.set(targets, { clearProps: 'transform' });

/** Visible and unmoved — used when the user prefers reduced motion. */
const settle = (targets: gsap.TweenTarget) => {
  clearTransform(targets);
  gsap.set(targets, { opacity: 1, clipPath: 'none' });
};

/* -------------------------------------------------------------------------- */
/*  Reveal — a single element fading in as it enters the viewport              */
/* -------------------------------------------------------------------------- */

type RevealProps = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  /** Stagger direct children instead of animating the wrapper itself. */
  stagger?: number;
  id?: string;
};

export function Reveal({
  children,
  as: Tag = 'div',
  className,
  variant = 'up',
  delay = 0,
  duration = 0.85,
  stagger,
  id,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const targets: gsap.TweenTarget = stagger ? Array.from(el.children) : el;

    if (prefersReducedMotion()) {
      settle(el);
      settle(targets);
      return;
    }

    const ctx = gsap.context(() => {
      clearTransform(targets);

      // When staggering, the wrapper is only a container — it must be visible
      // so that the children are the ones doing the animating.
      if (stagger) gsap.set(el, { opacity: 1 });

      gsap.fromTo(
        targets,
        { ...VARIANTS[variant] },
        {
          y: 0,
          x: 0,
          scale: 1,
          opacity: 1,
          duration,
          delay,
          ease: 'power3.out',
          stagger: stagger ?? 0,
          clearProps: 'transform',
          scrollTrigger: { trigger: el, start: START, once: true },
        },
      );
    }, el);

    return () => ctx.revert();
  }, [variant, delay, duration, stagger]);

  return (
    <Tag ref={ref} id={id} className={className} data-reveal="">
      {children}
    </Tag>
  );
}

/* -------------------------------------------------------------------------- */
/*  RevealText — word-by-word rise, for headlines                              */
/* -------------------------------------------------------------------------- */

type RevealTextProps = {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  /** Words matching these get the gold accent treatment. */
  accent?: string;
  /** Override the accent styling (e.g. a brighter gold on dark sections). */
  accentClassName?: string;
};

export function RevealText({
  text,
  as: Tag = 'h2',
  className,
  delay = 0,
  accent,
  accentClassName = 'italic text-gold-600',
}: RevealTextProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = el.querySelectorAll<HTMLElement>('[data-word]');
    if (words.length === 0) return;

    if (prefersReducedMotion()) {
      settle(words);
      gsap.set(el, { opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(el, { opacity: 1 });
      clearTransform(words);

      gsap.fromTo(
        words,
        { yPercent: 115, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.95,
          delay,
          ease: 'power4.out',
          stagger: 0.045,
          // Hand the element back to CSS once it has arrived, so nothing
          // lingers in the transform to interfere with a later pass.
          clearProps: 'transform',
          scrollTrigger: { trigger: el, start: START, once: true },
        },
      );
    }, el);

    return () => ctx.revert();
  }, [text, delay]);

  const accentWords = accent ? accent.split(' ') : [];
  const words = text.split(' ');

  return (
    <Tag ref={ref} className={cn(className)} data-reveal="">
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          {/* The outer span is the mask, the inner one slides up inside it.
              The real space that follows sits outside both spans, so long
              headlines still wrap across lines. The right padding gives
              italic glyphs room for their overhang. */}
          <span className="-mr-[0.14em] -mb-[0.14em] inline-block overflow-hidden pr-[0.14em] pb-[0.14em] align-bottom">
            <span
              data-word=""
              className={cn('inline-block', accentWords.includes(word) && accentClassName)}
            >
              {word}
            </span>
          </span>
          {i < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </Tag>
  );
}

/* -------------------------------------------------------------------------- */
/*  ImageReveal — clip-path wipe plus a restrained settle on the image itself   */
/* -------------------------------------------------------------------------- */

type ImageRevealProps = {
  children: ReactNode;
  className?: string;
  /** Direction the mask opens from. */
  from?: 'bottom' | 'left';
  delay?: number;
};

export function ImageReveal({ children, className, from = 'bottom', delay = 0 }: ImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const inner = el.firstElementChild;

    if (prefersReducedMotion()) {
      settle(el);
      if (inner) settle(inner);
      return;
    }

    const closed = from === 'bottom' ? 'inset(100% 0% 0% 0%)' : 'inset(0% 100% 0% 0%)';

    const ctx = gsap.context(() => {
      gsap.set(el, { opacity: 1 });

      const tl = gsap.timeline({
        delay,
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      });

      tl.fromTo(
        el,
        { clipPath: closed },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.15, ease: 'power3.inOut' },
      );

      if (inner) {
        tl.fromTo(
          inner,
          { scale: 1.12 },
          { scale: 1, duration: 1.4, ease: 'power3.out', clearProps: 'transform' },
          0,
        );
      }
    }, el);

    return () => ctx.revert();
  }, [from, delay]);

  return (
    <div ref={ref} className={cn('overflow-hidden', className)} data-reveal="">
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Parallax — a few pixels of drift, nothing more                             */
/* -------------------------------------------------------------------------- */

type ParallaxProps = {
  children: ReactNode;
  className?: string;
  /** Total travel in pixels across the element's scroll range. */
  distance?: number;
};

export function Parallax({ children, className, distance = 60 }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    // Parallax on small screens costs more than it adds.
    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px)', () => {
      gsap.fromTo(
        el,
        { y: -distance / 2 },
        {
          y: distance / 2,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
        },
      );
    });

    return () => mm.revert();
  }, [distance]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
