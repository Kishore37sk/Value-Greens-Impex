import { cn } from '@/lib/cn';

/**
 * The dark backdrop shared by every page hero.
 *
 * Built entirely from layered radial gradients and one tiny SVG grain tile —
 * no blur filters, no canvas, no images. The two colour auras drift slowly on
 * a long CSS animation, which the browser can run on the compositor, and they
 * stop entirely under prefers-reduced-motion.
 */
export function HeroBackdrop({ className, subtle = false }: { className?: string; subtle?: boolean }) {
  return (
    <div aria-hidden="true" className={cn('vg-grain absolute inset-0 overflow-hidden', className)}>
      {/* Base wash */}
      <div className="absolute inset-0 bg-linear-160 from-forest-950 via-forest-900 to-forest-800" />

      {/* Slow-drifting colour auras */}
      <div
        className={cn(
          'absolute -top-[30%] -left-[18%] h-[75vh] w-[75vh] rounded-full',
          'bg-[radial-gradient(circle,var(--color-leaf-500)_0%,transparent_66%)]',
          subtle ? 'opacity-14' : 'opacity-22',
          'motion-safe:animate-[vg-drift-a_26s_ease-in-out_infinite]',
        )}
      />
      <div
        className={cn(
          'absolute -right-[16%] -bottom-[34%] h-[80vh] w-[80vh] rounded-full',
          'bg-[radial-gradient(circle,var(--color-gold-500)_0%,transparent_64%)]',
          subtle ? 'opacity-10' : 'opacity-16',
          'motion-safe:animate-[vg-drift-b_32s_ease-in-out_infinite]',
        )}
      />

      {/* A single hairline meridian, echoing the globe in the logo */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.16]"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <ellipse cx="1180" cy="240" rx="420" ry="420" stroke="var(--color-gold-400)" strokeWidth="1" />
        <ellipse cx="1180" cy="240" rx="420" ry="150" stroke="var(--color-gold-400)" strokeWidth="1" />
        <ellipse cx="1180" cy="240" rx="180" ry="420" stroke="var(--color-gold-400)" strokeWidth="1" />
        <path d="M-40 700 C 300 620, 520 780, 900 660 S 1380 520, 1520 590" stroke="var(--color-leaf-400)" strokeWidth="1" />
      </svg>

      {/* Fade into the page below */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-b from-transparent to-forest-950/70" />
    </div>
  );
}
