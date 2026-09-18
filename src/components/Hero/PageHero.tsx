import { Fragment, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { HeroBackdrop } from './HeroBackdrop';

/**
 * Shared hero for every page other than home. Same dark backdrop, shorter,
 * with a breadcrumb trail so buyers always know where they are.
 */

const ease = [0.22, 1, 0.36, 1] as const;

type Crumb = { label: string; to?: string };

type Props = {
  eyebrow: string;
  title: string;
  /** Word(s) inside `title` set in gold italic. */
  accent?: string;
  lead: string;
  crumbs: Crumb[];
  children?: ReactNode;
};

export function PageHero({ eyebrow, title, accent, lead, crumbs, children }: Props) {
  const accentWords = accent ? accent.split(' ') : [];
  const words = title.split(' ');

  return (
    <section className="relative isolate overflow-hidden pt-[calc(var(--nav-h)+4.5rem)] pb-20 sm:pb-24 lg:pt-[calc(var(--nav-h)+6rem)] lg:pb-28">
      <HeroBackdrop subtle />

      <Container size="wide" className="relative z-10">
        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
        >
          <ol className="flex flex-wrap items-center gap-1.5 text-[0.75rem] text-canvas/45">
            {crumbs.map((crumb, i) => (
              <li key={crumb.label} className="flex items-center gap-1.5">
                {crumb.to ? (
                  <Link to={crumb.to} className="transition-colors duration-300 hover:text-gold-400">
                    {crumb.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-canvas/75">
                    {crumb.label}
                  </span>
                )}
                {i < crumbs.length - 1 && <ChevronRight size={12} aria-hidden="true" />}
              </li>
            ))}
          </ol>
        </motion.nav>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.08 }}
          className="mt-8 flex items-center gap-4"
        >
          <span className="h-px w-10 bg-gold-500/70" />
          <span className="vg-eyebrow text-gold-400">{eyebrow}</span>
        </motion.div>

        <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.3rem,5.6vw,4.25rem)] leading-[1.06] text-canvas">
          {words.map((word, i) => (
            <Fragment key={`${word}-${i}`}>
              <span className="-mr-[0.14em] inline-block overflow-hidden pr-[0.14em] pb-[0.1em] align-bottom">
                <motion.span
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.95, ease, delay: 0.14 + i * 0.05 }}
                  className={
                    accentWords.includes(word) ? 'inline-block text-gold-400 italic' : 'inline-block'
                  }
                >
                  {word}
                </motion.span>
              </span>
              {i < words.length - 1 ? ' ' : null}
            </Fragment>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.3 }}
          className="mt-7 max-w-2xl text-[1.0625rem] leading-relaxed text-canvas/70 sm:text-[1.125rem]"
        >
          {lead}
        </motion.p>

        {children && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.4 }}
            className="mt-10"
          >
            {children}
          </motion.div>
        )}
      </Container>
    </section>
  );
}
