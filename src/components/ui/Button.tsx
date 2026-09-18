import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/cn';

/**
 * One button surface for the whole site.
 *
 * Renders as <Link> for internal routes, <a> for external URLs (WhatsApp,
 * tel:) and <button> otherwise — so the right element is always used and
 * keyboard/screen-reader behaviour comes for free.
 */

type Variant = 'primary' | 'secondary' | 'ghost' | 'whatsapp' | 'light' | 'cream';
type Size = 'sm' | 'md' | 'lg';

const BASE =
  'group relative inline-flex items-center justify-center gap-2.5 rounded-full font-sans font-medium ' +
  'tracking-[0.01em] whitespace-nowrap transition-[background-color,color,border-color,box-shadow,transform] ' +
  'duration-300 ease-[var(--ease-brand)] will-change-transform active:translate-y-px ' +
  'disabled:pointer-events-none disabled:opacity-50';

const VARIANTS: Record<Variant, string> = {
  primary:
    'bg-forest-700 text-canvas shadow-[0_1px_2px_rgb(4_19_10/0.2)] hover:bg-forest-800 hover:shadow-[0_10px_28px_-12px_rgb(4_19_10/0.6)]',
  secondary:
    'border border-forest-700/25 bg-transparent text-forest-800 hover:border-forest-700/60 hover:bg-forest-700/5',
  light:
    'border border-canvas/25 bg-transparent text-canvas hover:border-canvas/60 hover:bg-canvas/10',
  // Solid warm button for use on the dark hero and CTA panels.
  cream:
    'bg-canvas text-forest-900 shadow-[0_1px_2px_rgb(4_19_10/0.25)] hover:bg-gold-200 hover:shadow-[0_10px_28px_-12px_rgb(238_221_187/0.5)]',
  ghost: 'text-forest-800 hover:text-gold-700',
  whatsapp:
    'bg-[#1FA855] text-white shadow-[0_1px_2px_rgb(4_19_10/0.2)] hover:bg-[#188F47] hover:shadow-[0_10px_28px_-12px_rgb(31_168_85/0.8)]',
};

const SIZES: Record<Size, string> = {
  sm: 'h-9 px-4 text-[0.8125rem]',
  md: 'h-11 px-6 text-[0.875rem]',
  lg: 'h-13 px-8 text-[0.9375rem]',
};

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  icon?: ReactNode;
};

type Props = CommonProps &
  (
    | ({ to: string; href?: never } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>)
    | ({ href: string; to?: never } & AnchorHTMLAttributes<HTMLAnchorElement>)
    | ({ to?: never; href?: never } & ButtonHTMLAttributes<HTMLButtonElement>)
  );

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  icon,
  ...rest
}: Props) {
  const classes = cn(BASE, VARIANTS[variant], SIZES[size], className);
  const content = (
    <>
      {icon}
      <span>{children}</span>
    </>
  );

  if ('to' in rest && rest.to) {
    const { to, ...anchorRest } = rest as { to: string } & AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <Link to={to} className={classes} {...anchorRest}>
        {content}
      </Link>
    );
  }

  if ('href' in rest && rest.href) {
    return (
      <a className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {content}
      </a>
    );
  }

  return (
    <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {content}
    </button>
  );
}
