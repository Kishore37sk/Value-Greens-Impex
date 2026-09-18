import type { ElementType, ReactNode } from 'react';
import { cn } from '@/lib/cn';

type ContainerProps = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  /** `wide` for full-bleed feature rows, `narrow` for reading columns. */
  size?: 'default' | 'wide' | 'narrow';
};

const SIZES = {
  narrow: 'max-w-3xl',
  default: 'max-w-[82rem]',
  wide: 'max-w-[92rem]',
};

export function Container({ children, className, as: Tag = 'div', size = 'default' }: ContainerProps) {
  return <Tag className={cn('mx-auto w-full px-6 sm:px-8 lg:px-12', SIZES[size], className)}>{children}</Tag>;
}
