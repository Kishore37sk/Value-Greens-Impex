import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { PROCESS_STEPS } from '@/data/site';
import { prefersReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

/**
 * The five-step workflow.
 *
 * The connector fills as the section scrolls past and each marker lights up as
 * the fill reaches it. On desktop the connector is drawn as one segment per
 * step so it lines up with the grid columns exactly; on mobile it is a single
 * vertical track. Both are scrubbed, so they track scroll position rather than
 * playing on a fixed timer.
 */
export function ExportProcess() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    const horizontals = el.querySelectorAll<HTMLElement>('[data-line-h]');
    const vertical = el.querySelector<HTMLElement>('[data-line-v]');
    const markers = el.querySelectorAll<HTMLElement>('[data-marker]');

    if (prefersReducedMotion()) {
      gsap.set(horizontals, { scaleX: 1 });
      if (vertical) gsap.set(vertical, { scaleY: 1 });
      gsap.set(markers, {
        backgroundColor: 'var(--color-gold-500)',
        borderColor: 'var(--color-gold-500)',
      });
      return;
    }

    const ctx = gsap.context(() => {
      const trigger = { trigger: el, start: 'top 72%', end: 'bottom 82%', scrub: 0.5 } as const;

      gsap
        .timeline({ scrollTrigger: trigger })
        .fromTo(horizontals, { scaleX: 0 }, { scaleX: 1, ease: 'none', stagger: 1, duration: 1 });

      if (vertical) {
        gsap.fromTo(
          vertical,
          { scaleY: 0 },
          { scaleY: 1, ease: 'none', scrollTrigger: trigger },
        );
      }

      markers.forEach((marker) => {
        gsap.to(marker, {
          backgroundColor: 'var(--color-gold-500)',
          borderColor: 'var(--color-gold-500)',
          duration: 0.45,
          ease: 'power2.out',
          scrollTrigger: { trigger: marker, start: 'top 72%', once: true },
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <Section id="process" tone="dark" className="overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[54rem] w-[54rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,var(--color-forest-700)_0%,transparent_65%)] opacity-40"
      />

      <Container size="wide" className="relative z-10">
        <SectionHeading
          tone="light"
          eyebrow="Export Process"
          title="How an order moves from enquiry to shipment"
          accent="enquiry to shipment"
          accentClassName="italic text-gold-400"
          lead="This is the workflow we follow. Timelines and commercial terms are always confirmed per order."
        />

        <div ref={root} className="relative mt-16 lg:mt-24">
          {/* Mobile: one continuous vertical track */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[0.53rem] w-px bg-canvas/12 lg:hidden"
          />
          <div
            data-line-v
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[0.53rem] w-px origin-top bg-linear-to-b from-gold-500 to-leaf-400 lg:hidden"
          />

          <ol className="grid gap-12 lg:grid-cols-5 lg:gap-7">
            {PROCESS_STEPS.map((step, i) => (
              <li key={step.number} className="relative pl-10 lg:pl-0">
                {/* Desktop: a segment reaching to the next marker. The extra
                    1.75rem covers the grid gap between columns. */}
                {i < PROCESS_STEPS.length - 1 && (
                  <>
                    <span
                      aria-hidden="true"
                      className="absolute top-[1.62rem] left-[0.53rem] hidden h-px w-[calc(100%+1.22rem)] bg-canvas/12 lg:block"
                    />
                    <span
                      data-line-h
                      aria-hidden="true"
                      className="absolute top-[1.62rem] left-[0.53rem] hidden h-px w-[calc(100%+1.22rem)] origin-left bg-linear-to-r from-gold-500 to-leaf-400 lg:block"
                    />
                  </>
                )}

                <span
                  data-marker
                  aria-hidden="true"
                  className="absolute top-[0.4rem] left-0 block h-[1.0625rem] w-[1.0625rem] rounded-full border border-canvas/30 bg-forest-950 lg:top-[1.1rem]"
                />

                <div className="lg:pt-14">
                  <span className="font-display text-[2.6rem] leading-none text-canvas/20 lg:text-[3.2rem]">
                    {step.number}
                  </span>
                  <h3 className="mt-3 font-display text-[1.3rem] text-canvas">{step.title}</h3>
                  <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-canvas/55">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
