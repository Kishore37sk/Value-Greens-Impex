import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Reveal, RevealText } from '@/components/ScrollAnimations/Reveal';

type Props = {
  eyebrow?: string;
  title: string;
  /** Word(s) inside `title` to set in gold italic. */
  accent?: string;
  /** Override the accent styling — use a brighter gold on dark sections. */
  accentClassName?: string;
  lead?: ReactNode;
  align?: 'left' | 'center';
  className?: string;
  /** `light` inverts the colours for use on dark sections. */
  tone?: 'dark' | 'light';
  as?: 'h1' | 'h2' | 'h3';
};

export function SectionHeading({
  eyebrow,
  title,
  accent,
  accentClassName,
  lead,
  align = 'left',
  className,
  tone = 'dark',
  as = 'h2',
}: Props) {
  const centered = align === 'center';

  return (
    <div className={cn('max-w-3xl', centered && 'mx-auto text-center', className)}>
      {eyebrow && (
        <Reveal variant="fade" duration={0.6}>
          <div className={cn('flex items-center gap-4', centered && 'justify-center')}>
            <span className={cn('vg-eyebrow', tone === 'light' && 'text-gold-400')}>{eyebrow}</span>
            <span className={cn('vg-rule w-12 shrink-0', centered && 'hidden sm:block')} />
          </div>
        </Reveal>
      )}

      <RevealText
        as={as}
        text={title}
        accent={accent}
        accentClassName={accentClassName}
        delay={eyebrow ? 0.08 : 0}
        className={cn(
          'mt-5 text-balance',
          as === 'h1'
            ? 'text-[clamp(2.4rem,6.2vw,4.6rem)]'
            : 'text-[clamp(1.9rem,4vw,3.15rem)]',
          tone === 'light' && 'text-canvas',
        )}
      />

      {lead && (
        <Reveal variant="up" delay={0.14} duration={0.8}>
          <p
            className={cn(
              'mt-6 text-[1.0625rem] leading-relaxed sm:text-[1.125rem]',
              tone === 'light' ? 'text-canvas/70' : 'text-ink-soft',
              centered && 'mx-auto max-w-2xl',
            )}
          >
            {lead}
          </p>
        </Reveal>
      )}
    </div>
  );
}
