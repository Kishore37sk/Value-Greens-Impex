import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

type Props = {
  children: ReactNode;
  id?: string;
  className?: string;
  /** Background treatment. */
  tone?: 'canvas' | 'soft' | 'dark' | 'surface';
  /** Vertical rhythm. */
  space?: 'md' | 'lg';
};

const TONES = {
  canvas: 'bg-canvas',
  soft: 'bg-canvas-soft',
  surface: 'bg-surface',
  dark: 'bg-forest-950 text-canvas/70',
};

const SPACE = {
  md: 'py-18 sm:py-22 lg:py-26',
  lg: 'py-22 sm:py-28 lg:py-36',
};

export function Section({ children, id, className, tone = 'canvas', space = 'lg' }: Props) {
  return (
    <section id={id} className={cn('relative', TONES[tone], SPACE[space], className)}>
      {children}
    </section>
  );
}
